// Bingo – Lobby (Cloudflare-Server der Jukebox): Mitspieler, Runden-Sync, Partien & Siege
'use strict';

/* ---------------- Lobby-Server ---------------- */
// Jede Lobby ist ein Raum auf dem Jukebox-Server (Spiele-Hub/worker/bingo-room.js), verbunden per WebSocket.
// Aufbau: lobbies/{CODE} = { host, created, act, bingo: { g, s, k }, round: { n, q, e, c, ph, a, s } | null,
//   match, players: { {uid}: { name, num, g, marks: [Feldnummern], on, bingo: Zeit | null, ok } } }
// Der Spielleiter schreibt Karten und Runde, jeder Mitspieler nur seinen eigenen Eintrag – das prüft der Server.
// lobbyServer() liefert die Aufrufe at, get, set, update, remove, onValue, onDisconnect und serverTimestamp.
// Wer wer ist: geheimer Schlüssel nur auf diesem Gerät (mb_key), uid = Prüfsumme davon (rechnet auch der Server so).
// Wer eine Lobby anlegt, ist ihr Spielleiter – ein Passwort gibt es nicht mehr.
const MB_API = (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && LS.get('api', null)) || 'https://jukebox-sync.ku3rb1s.workers.dev';
let clockOffset = 0;   // Server-Uhr − eigene Uhr: Countdown-Enden laufen über Server-Zeit (falsch gehende Handy-Uhren)
const serverNow = () => Date.now() + clockOffset;
// Alte Einladungs-Links mit #pw=… : Passwort wird nicht mehr gebraucht – aus der Adresszeile nehmen
if (/[#&]pw=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
LS.del('pw'); LS.del('pwOk');

let srvP = null;
function lobbyServer() {
  srvP ??= (async () => {
    let key = LS.get('key', '');
    if (!/^[0-9a-f]{32}$/.test(key)) { key = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join(''); LS.set('key', key); }
    const h = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('mb-uid|' + key)));
    return mbClient(key, [...h].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 28));
  })();
  srvP.catch(() => { srvP = null; });
  return srvP;
}
// Fehler, deren Text man so zeigen kann (Lobby voll, zu viele falsche Codes …)
const userErr = m => Object.assign(new Error(m), { user: true });
const MB_RATE = 30;   // Nachrichten je 10 s und Verbindung (Server-Bremse: 40, bingo-room.js RATE_N)
const MB_ERR = {
  full: () => tx('Die Lobby ist voll.'),
  codes: () => tx('Zu viele falsche Codes – versuch es in einer Stunde wieder.'),
  many: () => tx('Gerade kommen sehr viele aus diesem Netz dazu – versuch es in einer Minute nochmal.'),
  locked: () => tx('Diese Lobby ist geschlossen – der Spielleiter lässt gerade keine neuen Mitspieler zu.'),
};
function mbClient(key, uid) {
  const conns = new Map(), info = { connected: new Set() };
  let connected = false;
  const segs = p => String(p).split('/').filter(Boolean);
  const clone = v => v == null ? null : JSON.parse(JSON.stringify(v));
  const getAt = (o, s) => s.reduce((x, k) => x == null ? null : x[k] ?? null, o);
  // wie der Server: null/leere Zweige entfernen, Server-Zeit einsetzen (lokal geschätzt, bis der Server antwortet)
  const clean = v => {
    if (v == null) return null;
    if (Array.isArray(v)) { const a = v.map(clean); return a.some(x => x != null) ? a : null; }
    if (typeof v === 'object') {
      if (v['.sv'] === 'timestamp') return serverNow();
      const o = {}; for (const [k, x] of Object.entries(v)) { const c = clean(x); if (c != null) o[k] = c; }
      return Object.keys(o).length ? o : null;
    }
    return v;
  };
  const setAt = (root, s, val) => {
    if (!s.length) return clean(val);
    const top = root && typeof root === 'object' ? root : {};
    let o = top;
    for (const k of s.slice(0, -1)) { if (!o[k] || typeof o[k] !== 'object') o[k] = {}; o = o[k]; }
    if (val == null) { if (Array.isArray(o)) o[s.at(-1)] = null; else delete o[s.at(-1)]; } else o[s.at(-1)] = clean(val);
    return clean(top);
  };
  const snap = v => ({ val: () => clone(v), exists: () => v != null, child: k => snap(getAt(v, segs(k))) });
  const setConnected = on => {
    if (on === connected) return; connected = on;
    for (const cb of info.connected) try { cb(snap(on)); } catch (e) { console.error(e); }
  };
  const anyReady = () => [...conns.values()].some(c => c.ready);

  // Eine Verbindung je Lobby. server = Stand laut Server, pend = eigene, noch nicht bestätigte Änderungen;
  // was die App sieht (view) = server + pend – so wirken eigene Änderungen sofort 
  class Conn {
    constructor(code) { Object.assign(this, { sent: new Map(), code, ws: null, ready: false, server: undefined, view: undefined, pend: [], subs: new Set(), od: new Map(), n: 0, waits: new Map(), retry: 0, gone: false, out: [] }); this.open(); }
    open() {
      clearTimeout(this.retryT); clearTimeout(this.idleT);
      const ws = this.ws = new WebSocket(MB_API.replace(/^http/, 'ws') + '/mb/ws/' + this.code);
      ws.onopen = () => { if (ws === this.ws) ws.send(JSON.stringify({ t: 'hello', key, t0: Date.now() })); };
      ws.onmessage = e => { if (ws !== this.ws || e.data === 'pong') return; let m; try { m = JSON.parse(e.data); } catch { return; } this.msg(m); };
      ws.onclose = ev => {
        if (ws !== this.ws) return;
        const why = this.why; this.why = null;
        clearInterval(this.pingT); this.ready = false; this.ws = null;
        setConnected(anyReady());
        if (ev.code === 4404) {   // Lobby gibt es nicht (mehr) – wer noch zuschaut (Fernseher), fragt nach (Spielleiter kann sie neu öffnen):
          // erst nach 1 Minute, dann immer seltener (2, 4, 8 … höchstens 15 Minuten) – offene Handys sollen den Server nicht dauernd fragen
          this.gone = true; this.server = null; this.pend = []; this.fail('gone'); this.refresh();
          const waitGone = Math.min(15 * 60000, 60000 * 2 ** (this.goneN = (this.goneN || 0) + 1) / 2);
          clearTimeout(this.goneT); this.goneT = setTimeout(() => { if (this.gone && !this.ws && this.subs.size) this.reopen(); }, waitGone);
          return;
        }   // Lobby gibt es nicht (mehr)
        if (MB_ERR[why]) { this.closed = true; this.fail(MB_ERR[why]()); return; }   // Lobby voll / zu viele falsche Codes: erst beim nächsten Versuch wieder
        if (this.closed) return;
        // zu viele Nachrichten (slow) oder kurz gesperrt (blocked): still neu verbinden, ohne Meldung
        const wait = why === 'blocked' ? 20000 + Math.random() * 10000 : why === 'slow' ? 1500 + Math.random() * 1500 : Math.min(10000, 300 * 2 ** ++this.retry);
        this.retryT = setTimeout(() => this.open(), wait);   // Funkloch, Standby: neu verbinden
      };
    }
    msg(m) {
      if (m.t === 'hi') {
        const t1 = Date.now(); if (m.t0) clockOffset = m.now - (m.t0 + t1) / 2;
        this.ready = true; this.retry = 0; this.gone = false; this.goneN = 0; setConnected(true);
        clearInterval(this.pingT); this.pingT = setInterval(() => { if (this.ws?.readyState === 1) this.ws.send('ping'); }, 25000);
        for (const [p, v] of this.od) this.raw({ t: 'od', p, v });   // „beim Trennen“ gilt je Verbindung – nach dem Neuverbinden nochmal
        // Unbestätigtes (Verbindung brach ab, bevor der Server antwortete) und in der Zwischenzeit Geschriebenes nachschicken
        const again = [...this.sent.values(), ...this.out]; this.sent.clear(); this.out = [];
        for (const o of again) this.queue(o);
        this.drain();
        return;
      }
      if (m.t === 'err') { this.why = m.e; return; }   // Grund fürs gleich folgende Schließen
      if (m.t === 'doc') { this.server = m.v; return this.refresh(); }
      // Änderungen erst nach dem ganzen Stand (doc) – sonst hielte ein Bruchstück die Lobby für „gibt es nicht“
      if (m.t === 'w') { if (this.server === undefined) return; for (const [p, v] of m.u) this.server = setAt(clone(this.server), segs(p), v); return this.refresh(); }
      if (m.t === 'ok' || m.t === 'no') {
        const w = this.waits.get(m.id); this.waits.delete(m.id); this.sent.delete(m.id);
        this.pend = this.pend.filter(x => x.id !== m.id);
        if (m.t === 'no') this.refresh();   // abgelehnt → eigene Änderung zurücknehmen
        if (w) m.t === 'ok' ? w.res() : w.rej(MB_ERR[m.e] ? userErr(MB_ERR[m.e]()) : new Error(m.e === 'gone' ? 'Lobby nicht verfügbar' : 'Keine Berechtigung'));
        this.idle();
      }
    }
    // Höchstens MB_RATE Nachrichten in 10 s (der Server schließt sonst die Verbindung) – Überzähliges wartet kurz in der Schlange
    raw(o) {
      if (!o.id) { if (this.ready && this.ws?.readyState === 1) this.ws.send(JSON.stringify(o)); return; }
      this.queue(o); this.drain();
    }
    queue(o) {
      if (!o.id) return;
      // Ein älterer, noch nicht gesendeter Wert für dieselbe Stelle wird ersetzt (z. B. viele Runden-Stände während eines Funklochs) –
      // so kommt beim Neuverbinden keine Nachrichten-Flut; das alte Versprechen erfüllt der neue Wert mit
      if (o.t === 'set') {
        const i = this.out.findIndex(x => x.t === 'set' && x.p === o.p);
        if (i >= 0) {
          const old = this.out.splice(i, 1)[0], w = this.waits.get(old.id), nw = this.waits.get(o.id);
          this.waits.delete(old.id); this.pend = this.pend.filter(x => x.id !== old.id);
          if (w && nw) this.waits.set(o.id, { res: () => { w.res(); nw.res(); }, rej: e => { w.rej(e); nw.rej(e); } });
        }
      }
      this.out.push(o);
    }
    drain() {
      clearTimeout(this.drainT);
      if (!this.ready || this.ws?.readyState !== 1) return;
      const now = Date.now();
      this.stamps = (this.stamps || []).filter(t => now - t < 10000);
      while (this.out.length && this.stamps.length < MB_RATE) {
        const o = this.out.shift();
        this.sent.set(o.id, o); this.stamps.push(now);
        this.ws.send(JSON.stringify(o));
      }
      if (this.out.length) this.drainT = setTimeout(() => this.drain(), 10000 - (now - this.stamps[0]) + 20);
    }
    send(t, p, v, list) {
      if (this.gone && !this.ws) this.reopen();
      const id = ++this.n;
      if (list) this.pend.push({ id, list }), this.refresh();
      return new Promise((res, rej) => { this.waits.set(id, { res, rej }); this.raw({ t, id, p, v }); });
    }
    fail(e) {
      this.sent.clear();
      const err = typeof e === 'string' && e !== 'gone' && !MB_ERR[e] ? userErr(e) : new Error(e === 'gone' ? 'Lobby nicht verfügbar' : e);
      for (const [, w] of this.waits) w.rej(err); this.waits.clear(); this.out = []; this.pend = [];
      if (e !== 'gone') { for (const r of this.syncWaits || []) r.rej(err); this.syncWaits = []; }   // „gibt es nicht“ ist eine Antwort (refresh)
    }
    reopen() { this.gone = false; this.closed = false; this.server = undefined; this.why = null; if (!this.ws) this.open(); }
    refresh() {
      if (this.server === undefined) return;
      let v = clone(this.server);
      for (const x of this.pend) for (const [p, val] of x.list) v = setAt(v, segs(p), val);
      this.view = v;
      for (const s of this.subs) {
        const cur = getAt(v, s.segs), j = JSON.stringify(cur);
        if (j === s.last) continue;
        s.last = j;
        try { s.cb(snap(cur)); } catch (e) { console.error(e); }
      }
      for (const r of this.syncWaits || []) r.res(); this.syncWaits = [];
      this.idle();
    }
    synced() { return this.server !== undefined ? Promise.resolve() : new Promise((res, rej) => { (this.syncWaits ||= []).push({ res, rej }); setTimeout(() => rej(new Error('Keine Verbindung zum Server')), 12000); }); }
    // Nicht mehr gebraucht (keine Beobachter, nichts offen) → nach einer Weile schließen
    idle() {
      clearTimeout(this.idleT);
      if (this.subs.size || this.waits.size || this.od.size) return;
      this.idleT = setTimeout(() => { if (!this.subs.size && !this.waits.size && !this.od.size) { this.closed = true; this.ws?.close(); conns.delete(this.code); } }, 15000);
    }
  }
  const at = p => ({ path: segs(p).join('/') });
  const where = ref => {   // 'lobbies/CODE/a/b' → [Verbindung, 'a/b']
    const s = segs(ref.path);
    if (s[0] !== 'lobbies' || !s[1]) throw new Error('Unbekannter Pfad: ' + ref.path);
    let c = conns.get(s[1]); if (!c) conns.set(s[1], c = new Conn(s[1]));
    if (c.closed) c.reopen();
    return [c, s.slice(2).join('/')];
  };
  const api = {
    uid, db: null,
    at,
    serverTimestamp: () => ({ '.sv': 'timestamp' }),
    async get(ref) { const [c, p] = where(ref); await c.synced(); return snap(getAt(c.view, segs(p))); },
    set(ref, v) { const [c, p] = where(ref); return c.send('set', p, v, [[p, v]]); },
    update(ref, obj) { const [c, p] = where(ref); return c.send('upd', p, obj, Object.entries(obj).map(([k, v]) => [[p, k].filter(Boolean).join('/'), v])); },
    remove(ref) { return api.set(ref, null); },
    onValue(ref, cb) {
      if (ref.path === '.info/connected') { info.connected.add(cb); cb(snap(connected)); return () => info.connected.delete(cb); }
      const [c, p] = where(ref), s = { segs: segs(p), cb, last: undefined };
      c.subs.add(s); clearTimeout(c.idleT);
      if (c.view !== undefined) { s.last = JSON.stringify(getAt(c.view, s.segs)); cb(snap(getAt(c.view, s.segs))); }
      return () => { c.subs.delete(s); c.idle(); };
    },
    onDisconnect(ref) {
      const [c, p] = where(ref);
      return {
        set: v => { c.od.set(p, v); return c.send('od', p, v); },
        cancel: () => { for (const k of [...c.od.keys()]) if (k === p || k.startsWith(p + '/')) c.od.delete(k); const r = c.send('odc', p); c.idle(); return r; },
      };
    },
    /** Neue Lobby anlegen (code: abgelaufene Lobby unter demselben Code neu anlegen) → Code */
    async create(code = null) {
      const r = await fetch(MB_API + '/mb/room', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key, ...(code ? { code } : {}) }) });
      const j = await r.json().catch(() => ({}));
      if (r.status === 409) throw new Error('Diese Lobby gehört zu einem anderen Gerät');
      if (r.status === 429) throw new Error('Heute wurden von hier schon sehr viele Lobbys erstellt – bitte morgen wieder.');
      if (!r.ok || !j.code) throw new Error('Keine Verbindung zum Server');
      const c = conns.get(j.code); if (c) { c.closed = true; c.ws?.close(); conns.delete(j.code); }   // alte „gibt es nicht“-Verbindung verwerfen
      return j.code;
    },
    // Nach Standby/Hintergrund: Verbindungen frisch aufbauen (iOS lässt sie sonst manchmal hängen)
    goOffline() { for (const c of conns.values()) { const w = c.ws; c.ws = null; c.ready = false; clearInterval(c.pingT); try { w?.close(); } catch {} } setConnected(false); },
    goOnline() { for (const c of conns.values()) if (!c.ws && !c.closed && !c.gone) c.open(); },
  };
  return api;
}
const nameList = names => names.length < 2 ? names.join('') : names.slice(0, -1).join(', ') + tx(' und ') + names.at(-1);
const LOBBY_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const plainText = html => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent; };

const Lobby = {
  code: null, players: {}, unsub: null,
  // Neue Lobby für die aktuellen Karten anlegen
  async open(b) {
    const f = await lobbyServer();
    const code = await f.create();   // Server vergibt den Code; wer anlegt, ist Spielleiter
    newMatch();
    await f.update(f.at('lobbies/' + code), { bingo: b, match: state.match });
    // Frühere, nicht beendete Lobbys dieses Geräts aufräumen
    for (const old of LS.get('myLobbies', [])) if (old !== code) f.remove(f.at('lobbies/' + old)).catch(() => {});
    LS.set('myLobbies', [code]);
    state.lobby = code; LS.set('lobby', code);
    this.watch();
    return code;
  },
  // Mitspieler beobachten: Markierungen, online/offline und Bingo-Rufe
  async watch() {
    this.stop();
    if (!state.lobby || !state.bingo) return;
    const code = this.code = state.lobby;
    try {
      const f = await lobbyServer();
      if (this.code !== code) return;
      this.uid = f.uid;   // spielt der Spielleiter mit, steht er unter dieser ID in players
      const snap = await f.get(f.at(`lobbies/${code}/host`));
      if (snap.exists() && snap.val() !== f.uid) throw new Error('Diese Lobby gehört zu einem anderen Gerät');
      if (!state.match) newMatch();
      // Lobby gibt es nicht mehr (24 h ohne Änderung) → mit demselben Code neu anlegen
      if (!snap.exists()) { await f.create(code); await f.update(f.at('lobbies/' + code), { bingo: state.bingo, match: state.match }); }
      else if (state.match) await f.set(f.at(`lobbies/${code}/match`), state.match);
      let first = true;
      if (this.code !== code) return;   // inzwischen eine andere Lobby oder geschlossen – keinen zweiten Beobachter anmelden
      this.unsub?.();
      this.unsub = f.onValue(f.at(`lobbies/${code}/players`), s => {
        const prev = this.players;
        this.players = s.val() || {};
        // Neu beigetreten → Hinweis mit „Entfernen“ (Fremde, die den Code kennen, fallen so sofort auf)
        // Mehrere auf einmal → ein Hinweis mit allen Namen; nie über einen offenen BINGO-Ruf („Prüfen“ bleibt stehen) –
        // dann gemerkt und nachgeholt, sobald kein Ruf mehr offen ist
        if (!first) for (const [id, p] of Object.entries(this.players)) if (!prev[id] && p?.name && id !== this.uid) (this.joinQ ||= new Set()).add(id);
        if (!first && Object.entries(this.players).some(([id, p]) => p.bingo && !prev[id]?.bingo && id !== this.uid)) this.onBingo();
        else if (!first && !pendingCallers().length && this.joinQ?.size) {
          const fresh = [...this.joinQ].filter(id => this.players[id]?.name).map(id => [id, this.players[id]]);
          this.joinQ.clear();
          if (fresh.length === 1) { const [id, p] = fresh[0]; toast(tx('„{n}“ ist beigetreten (Karte Nr. {k})', { n: p.name, k: p.num }), 6000, { label: tx('Entfernen'), fn: () => this.kick(id) }); }
          else if (fresh.length > 1) toast(tx('Neu in der Lobby: {n}', { n: fresh.map(([, p]) => p.name).join(', ') }), 6000);
        }
        first = false;
        renderLobby();
        if ($('#sheetGame').open && $('#sheetGame').dataset.page === 'check') renderCheckWho();
        if (round?.phase === 'revealed') renderGuessList();   // Tipps der Mitspieler
        checkBuzz(); checkHintReq();
        if ($('#sheetGame').open && $('#sheetGame').dataset.page === 'mycard') syncMyCard();
      }, e => toast('Lobby: ' + tx(e.message), 6000));
      const offLock = f.onValue(f.at(`lobbies/${code}/lock`), s => { this.locked = !!s.val(); const c = $('#setLock'); if (c) c.checked = this.locked; });
      const offP = this.unsub; this.unsub = () => { offP?.(); offLock?.(); };
      this.syncRound();
      // Spielleiter ist da, solange die App offen ist (ein früher geschlossener Mitspieler-Tab kann ihn auf „offline“ gesetzt haben)
      if ((await f.get(f.at(`lobbies/${code}/players/${f.uid}/name`))).exists()) this.write(`players/${f.uid}/on`, true);
    } catch (e) {
      toast(tx('Lobby nicht verfügbar: {e}', { e: tx(e.message) }), 8000);
      if (/anderen Gerät/.test(e.message)) { state.lobby = null; LS.del('lobby'); this.code = null; }
    }
    renderLobby();
  },
  async revive() {
    const code = this.code; if (!code) return;
    try {
      const f = await lobbyServer();
      const alive = (await f.get(f.at(`lobbies/${code}/host`))).exists();
      if (this.code !== code) return;
      if (alive) this.touch(); else this.watch();
    } catch {}
  },
  stop() { this.unsub?.(); this.unsub = null; this.players = {}; this.code = null; this.locked = false; this.joinQ?.clear(); },
  /** Lobby schließen: keine neuen Mitspieler (der Server lässt nur noch die rein, die schon drin sind) */
  setLocked(on) {
    if (!this.code) return;
    this.locked = on;
    // erst nach der Bestätigung des Servers melden (bei Fehler stellt der Lock-Beobachter den Schalter zurück)
    this.write('lock', on ? true : null).then(ok => { if (ok) toast(on ? tx('Lobby geschlossen – es kommen keine neuen Mitspieler mehr dazu.') : tx('Lobby wieder offen – neue Mitspieler können beitreten.')); });
  },
  // Lebenszeichen: Lobbys ohne Änderung seit 24 h löscht der Server
  touch() {
    const code = this.code; if (!code) return;
    if (Date.now() - (this.touchedAt || 0) < 600000) return;   // der Server merkt sich jede Änderung selbst – „act“ nur selten (spart Nachrichten)
    this.touchedAt = Date.now();
    lobbyServer().then(f => f.set(f.at(`lobbies/${code}/act`), f.serverTimestamp())).catch(() => {});
  },
  write(path, val) {
    const code = this.code; if (!code) return;
    return lobbyServer().then(f => f.set(f.at(`lobbies/${code}/${path}`), val)).then(() => true).catch(e => { toast(tx('Sync-Fehler: {e}', { e: tx(e.message) })); return false; });
  },
  // Alle Markierungen und Bingo-Rufe zurücksetzen (neues Spiel oder neue Karten)
  clearMarks() {
    const code = this.code; if (!code) return;
    const upd = {};
    for (const id of Object.keys(this.players)) Object.assign(upd, { [`${id}/marks`]: null, [`${id}/bingo`]: null, [`${id}/ok`]: null, [`${id}/lm`]: null });
    if (Object.keys(upd).length) lobbyServer().then(f => f.update(f.at(`lobbies/${code}/players`), upd)).catch(() => {});
  },
  setBingo(b) { this.write('bingo', b); this.clearMarks(); if (this.me()) this.write(`players/${this.uid}/g`, b.g); },
  // Aktuelle Runde an die Handys: Kategorie während des Songs, nach der Auflösung auch die Lösung
  syncRound() {
    if (!this.code) return;
    // Neue Runde → Tipp des Spielleiters leeren; bei „Rückgängig“ den Tipp dieser Runde zurückholen
    if (round && this.me() && round.id !== this.lastId) {
      const mine = this.me().guess;
      if (this.lastId && round.id > this.lastId) { $('#myGuessText').value = ''; LS.set('guess', ''); }
      else if (mine?.t && mine.n === round.id) { $('#myGuessText').value = mine.t; LS.set('guess', mine.t); }
      fitGuess($('#myGuessText'));
      this.lastId = round.id;
    }
    if (!round) return this.write('round', null);
    const [e, c] = catStyle(round.cat), rev = round.phase === 'revealed', t = round.track;
    // ph: p = läuft, c = Countdown (end = Zeitpunkt in ms), r = aufgelöst
    const cd = round.phase === 'countdown' && round.end;
    const pv = !rev && lastRevFor(round);   // vorige Runde – solange die laufende nicht aufgelöst ist, darf man sie nachtragen
    // Tipps: hm = wie viele es in dieser Runde gibt, h = die schon aufgedeckten (mit Namen, wer ihn geholt hat)
    const all = rev ? [] : hintsFor(round.cat, t), hm = all.length;
    const h = all.slice(0, round.hints || 0).map((x, i) => JSON.parse(JSON.stringify({ ...x, ...(round.hintBy?.[i] ? { by: round.hintBy[i] } : {}) })));
    this.write('round', { n: round.n, id: round.id, i: round.cat.id, q: round.cat.name, e, c, ph: rev ? 'r' : cd ? 'c' : 'p', ...(cd ? { end: round.end + clockOffset, dur: round.dur } : {}),
      ...(round.bz ? { bz: round.bz } : {}),   // wer gebuzzert hat (Name)
      ...(pv ? { pv } : {}),
      ...(hm ? { hm, ...(h.length ? { h } : {}), ...(+state.settings.hintPP ? { hp: +state.settings.hintPP } : {}) } : {}),
      ...(round.n <= (state.partieFrom || 0) ? { old: 1 } : {}),   // Runde gehört zur vorigen Partie → nicht markierbar
      // Lösung sprachneutral: immer auf Deutsch (jedes Handy übersetzt mit locAnswer), Antworttyp at, Land als Code cc
      ...(rev ? { a: withLang('de', () => plainText(answerFor(round.cat, t))), at: round.cat.answer, s: `${t.artists} – ${t.title}`, ti: t.title, ar: t.artists,
        ...(round.cat.answer === 'country' && artistCountry(t) ? { cc: artistCountry(t) } : {}),
        ...(yearOf(t) ? { y: yearOf(t) } : {}), ...(round.cat.answer !== 'film' && filmsOf(t).length ? { fm: filmsOf(t).join(' · ') } : {}), ...(t.cover ? { cv: t.thumb || t.cover, cvb: t.cover } : {}) } : {}) });
    this.touch();
  },
  close() {
    const code = this.code || state.lobby; this.stop();   // auch wenn die Verbindung beim Start fehlschlug
    state.lobby = null; LS.del('lobby'); state.match = null; LS.del('match');
    if (code) lobbyServer().then(f => f.remove(f.at('lobbies/' + code))).catch(() => {});
  },
  // Bingo bestätigen: Spieler bekommt die Bestätigung aufs Handy, der Sieg wird für die Lobby gezählt
  confirm(id) {
    const p = whoById(id);
    if (!p) return toast(tx('Dieser Spieler ist nicht mehr in der Lobby'));
    if (id !== HOST_ID) this.write(`players/${id}/ok`, true);
    // Auch nach dem Ende zählen: haben mehrere gleichzeitig in der letzten Partie Bingo, bekommt jeder seinen Sieg
    const m = state.match; if (!m) return;
    if (!m.won.includes(id)) {
      m.won.push(id); m.wins[id] = (m.wins[id] || 0) + 1; m.names[id] = p.name;
      const r = state.history.filter(h => h.n > (state.partieFrom || 0)).length;   // Runden bis zu diesem Bingo
      if (r && (!m.fast || r < m.fast.r)) m.fast = { id, name: p.name, r };
    }
    if (m.total && m.game >= m.total) m.over = true;
    saveMatch();
    if (m.over && !pendingCallers(id).length) showEndHost();
  },
  kick(id) { this.write(`players/${id}`, null); },
  // Spielleiter spielt mit: tritt mit eigener Karte der Lobby bei („⭐ Name“)
  joinHost(num) {
    const name = ('⭐ ' + (state.me?.name || tx('Spielleiter'))).slice(0, 24);
    this.write(`players/${this.uid}`, { name, num, on: true, g: state.bingo.g });
  },
  leaveHost() { if (this.uid && this.players[this.uid]) this.kick(this.uid); },
  me() { return this.code && this.uid ? this.players[this.uid] || null : null; },
  onBingo() {
    confetti(); beep(1046, .3);
    const callers = pendingCallers();
    if (!callers.length) return;
    toast(tx('🎉 BINGO von {n}', { n: nameList(callers.map(c => c.name)) }), 12000, { label: tx('Prüfen'), fn: checkCallers });
  },
};
/* ---------------- Partien & Siege (nur mit Lobby) ---------------- */
// state.match = { total: Anzahl Partien (0 = endlos), game: aktuelle Partie, wins: { id: Siege }, names: { id: Name },
//                 won: [ids, die die aktuelle Partie gewonnen haben], over: Spiel vorbei }
// total: Anzahl Partien – „Nochmal spielen“ und „Neues Spiel“ übernehmen die des laufenden Spiels
function newMatch(total = state.settings.games ?? 0) {
  endShown = false;
  state.match = { total, game: 1, wins: {}, names: {}, won: [], over: false, rounds: 0, tips: {}, hu: {} };   // hu = geholte Tipps je Spieler (Partie)
  state.partieFrom = state.history[0]?.n || 0; LS.set('partieFrom', state.partieFrom);
  LS.set('match', state.match);
}
function saveMatch() {
  LS.set('match', state.match);
  if (Lobby.code) Lobby.write('match', state.match);
  renderMatch(); renderLobby();
}
// Nächste Partie: gleiche Karten, Markierungen weg (jeder darf seine Karte behalten oder neu wählen), Prüfung zählt nur neue Runden
function nextGame() {
  const m = state.match; if (!m || m.over || !state.bingo) return;
  m.game++; m.won = []; m.hu = {};   // neue Partie → jeder hat wieder alle Tipps
  state.partieFrom = state.history[0]?.n || 0; LS.set('partieFrom', state.partieFrom);
  Lobby.clearMarks();
  myRepick = !!Lobby.me();   // auch der Spielleiter darf seine Karte behalten oder neu wählen
  Lobby.syncRound();
  saveMatch(); renderBingo(); renderMyCardBtn();
  $('#checkBox').innerHTML = '';
  toast(tx('{p} – alle können ihre Karte behalten oder neu wählen 🎲', { p: partieName(m) }), 6000);
}
// Siegertabelle als Chips; lead = wer vorne liegt
function winsHtml(m) {
  const rows = Object.entries(m.wins || {}).sort((a, b) => b[1] - a[1]);
  if (!rows.length) return `<div class="group-f" style="text-align:center;margin:4px 0">${tx('Noch keine Siege')}</div>`;
  const top = rows[0][1];
  return `<div class="match-tbl">${rows.map(([id, n]) => `<span class="${n === top ? 'lead' : ''}">🏆 ${esc(m.names?.[id] || '?')} ${n}</span>`).join('')}</div>`;
}
// „Partie 2 von 3“ / „Partie 2“ (endlos)
const partieName = m => m.total ? tx('Partie {g} von {t}', { g: m.game, t: m.total }) : tx('Partie {g}', { g: m.game });
const matchTitle = m => m.over ? tx('🏁 Spiel vorbei') : m.total ? partieName(m) : tx('Partie {g} · endlos', { g: m.game });
function matchWinner(m) {
  const rows = Object.entries(m.wins || {}).sort((a, b) => b[1] - a[1]);
  if (!rows.length) return '';
  const best = rows.filter(r => r[1] === rows[0][1]).map(r => m.names?.[r[0]] || '?');
  return best.length > 1 ? tx('Unentschieden: {n}', { n: best.join(', ') }) : tx('🏆 {n} gewinnt!', { n: best[0] });
}
function renderMatch() {
  const m = state.match, on = !!(Lobby.code && m && state.bingo);
  $('#matchMain').classList.toggle('hidden', !on);
  if (!on) return;
  const action = m.over
    ? `<div class="mc-h" style="margin-top:6px">${esc(matchWinner(m))}</div><button class="ghost" data-new-match style="margin-top:10px">${tx('Nochmal spielen (Siege auf 0)')}</button>`
    : m.won.length
      ? `<div class="small" style="margin:4px 0 8px">${tx('Gewonnen: {n}', { n: m.won.map(id => esc(m.names[id] || '?')).join(', ') })}</div><button class="big" data-next-game>${tx('Nächste Partie starten')}</button>`
      : `<div class="group-f" style="margin:4px 0 0;text-align:center">${tx('Ruft jemand Bingo, prüfst du es unter „Bingo prüfen“ – nach dem Bestätigen geht es mit der nächsten Partie weiter.')}</div>`;
  const html = `<div class="match-card"><div class="mc-h">${matchTitle(m)}</div>${winsHtml(m)}${action}</div>`, el = $('#matchMain');
  if (el._html !== html) { el._html = html; el.innerHTML = html; }   // nur bei Änderung (Knöpfe bleiben antippbar)
}

function checkLobbyPlayer(id) {
  const p = Lobby.players[id]; if (!p) return;
  openSheet('sheetGame', 'check');
  checkPlayer = id; $('#checkNo').value = p.num;
  renderCheckWho(); checkCard();
}
const lobbyList = () => Object.entries(Lobby.players).filter(([, p]) => p?.name).map(([id, p]) => ({ id, ...p }))
  .sort((a, b) => (!!b.bingo - !!a.bingo) || marksOf(b) - marksOf(a) || String(a.name).localeCompare(b.name));
const marksOf = p => p.g === state.bingo?.g ? (p.marks || []).length : 0;
function renderLobby() {
  const list = lobbyList(), b = state.bingo, code = Lobby.code;
  $('#lobbyHeroK').textContent = code ? tx('Lobby-Code') : tx('Bingo ohne Lobby');
  $('#lobbyCode').classList.toggle('hidden', !code);
  $('#lobbyCode').textContent = code || '';
  $('#playerHead').textContent = code ? tx('Mitspieler ({n})', { n: list.length }) : tx('Mitspieler');
  $('#playerHead').classList.toggle('hidden', !code);
  $('#playerList').classList.toggle('hidden', !code);
  $('#lockRow').classList.toggle('hidden', !code); $('#setLock').checked = !!Lobby.locked;
  const pl = list.map(p => `
    <button class="cell tap pl-row ${p.bingo ? 'won' : ''}" data-lobby-check="${esc(p.id)}" style="${p.on === false && p.id !== Lobby.uid ? 'opacity:.5' : ''}">
      <span class="rank">${p.bingo ? (p.ok ? '✅' : '🎉') : p.on === false && p.id !== Lobby.uid ? '💤' : `<i class="on-dot" title="${tx('online')}"></i>`}</span>
      <span class="grow">${esc(p.name)}${state.match?.wins?.[p.id] ? ` · 🏆 ${state.match?.wins?.[p.id]}` : ''}<span class="sub">${tx('Karte Nr. {n}', { n: esc(p.num) })}${p.bingo ? (p.ok ? tx(' · Bingo bestätigt') : tx(' · ruft BINGO!')) : ''}</span></span>
      <span class="marks">${marksOf(p)} / ${b ? fieldCount(b) : '–'}</span>
      ${p.id === Lobby.uid ? '<span class="icon-btn del-ph" aria-hidden="true"></span>'
        : `<span class="icon-btn del" data-player-del="${esc(p.id)}" role="button" aria-label="${tx('Aus der Lobby entfernen')}" title="${tx('Aus der Lobby entfernen')}">${ic('kick')}</span>`}
    </button>`).join('')
    || `<div class="cell muted">${code ? tx('Noch niemand beigetreten.') : tx('Noch keine Lobby.')}</div>`;
  if ($('#playerList')._html !== pl) { $('#playerList')._html = pl; $('#playerList').innerHTML = pl; }   // nur bei Änderung neu zeichnen
  $('#playerNote').textContent = code ? tx('Antippen, um die Karte eines Mitspielers zu prüfen. Markierungen und „Bingo!“ kommen hier live an.')
    : b ? tx('Diese Bingo-Runde läuft ohne Lobby – die Karten kommen über den QR-Code, ohne Live-Sync.')
    : tx('Erstelle Bingo-Karten – mit Lobby treten alle per QR-Code oder Code bei und alles läuft live.');
  $('#bingoSub').textContent = b ? tx('{s} × {s} Karten', { s: b.s }) + (hasJoker(b) ? tx(' mit Joker') : '') + (hasBuzz(b) && code ? ' · ' + tx('🔔 Buzzer') : '') + tx(' · {n} Kategorien', { n: b.k.length }) + (code ? tx(' · antippen zum Einladen') : '') : '';
  renderScorebar(); renderMatch(); renderQrBtn(); renderMetaRight();
}
// Kleiner Knopf oben auf dem Hauptbildschirm: QR-Symbol + Lobby-Code → Einladen (für alle, die später dazukommen)
function renderQrBtn() {
  $('#qrBtn').classList.toggle('hidden', !Lobby.code);
  $('#qrCode').textContent = Lobby.code || '';
}
// Leiste auf dem Hauptbildschirm: Mitspieler mit Siegen und ✓, wer für diese Runde fertig getippt hat
function renderScorebar() {
  if ($('#sheetGame').open && $('#sheetGame').dataset.page === 'mycard') renderMyLive();   // Tipps/Partie auf „Meine Karte“ mitziehen
  const list = lobbyList(), code = Lobby.code, bar = $('#scorebar');
  bar.classList.toggle('hidden', !code || !list.length);
  const done = p => round && p.guess?.n === round.id && p.guess.t;
  const html = code ? list.map(p => {
    const wins = state.match?.wins?.[p.id];
    return `<span class="sc ${p.bingo ? 'won' : ''} ${p.on === false && p.id !== Lobby.uid ? 'off' : ''}" data-lobby-check="${esc(p.id)}" role="button" title="${tx('Karte von {n} ansehen', { n: esc(p.name) })}">${p.bingo ? '🎉' : ''}<span class="nm">${esc(p.name)}</span>${wins ? ` 🏆${wins}` : ''}${done(p) ? ' <b>✓</b>' : ''}</span>`;
  }).join('') : '';
  if (bar._html !== html) { bar._html = html; bar.innerHTML = html; }   // nur bei Änderung (Scroll-Position und Ziehen bleiben ungestört)
}
