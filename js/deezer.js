// Musik-Bingo ohne Spotify: Playlists und 30-Sekunden-Ausschnitte von Deezer (ohne Konto, ohne Freischaltung).
// Die Musik spielt in diesem Browser. Eigene Bibliothek (mb_dz_tracks/_sources/_played) – dieselbe wie in der iOS-App.
// Songs haben die id „dz:<Deezer-id>“, damit sie nie mit Spotify-Songs verwechselt werden.
'use strict';

const DZ = (() => {
  let n = 0;
  // Die Deezer-API schickt keine CORS-Header, kann aber JSONP
  function jsonp(path, params = {}) {
    return new Promise((resolve, reject) => {
      const cb = `__dzb${++n}_${Date.now().toString(36)}`;
      const s = document.createElement('script');
      const timer = setTimeout(() => done(new Error(tx('Deezer antwortet nicht'))), 12000);
      function done(err, data) { clearTimeout(timer); window[cb] = () => {}; s.remove(); err ? reject(err) : resolve(data); }
      window[cb] = d => (d && d.error) ? done(new Error(d.error.message || 'Deezer')) : done(null, d);
      s.onerror = () => done(new Error(tx('Deezer nicht erreichbar')));
      s.src = `https://api.deezer.com${path}?${new URLSearchParams({ ...params, output: 'jsonp', callback: cb })}`;
      document.head.appendChild(s);
    });
  }
  const pl = p => ({ id: String(p.id), name: p.title || 'Playlist', cover: p.picture_medium || '', total: p.nb_tracks ?? null });
  const norm = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
  const base = t => String(t || '').replace(/\s*[([].*?[)\]]|\s+-\s+.*$/g, '').trim();
  const keys = t => { const b = base(t), k = new Set([norm(t), norm(b)]); const h = b.split(/[,:;([]/)[0]; if (norm(h).length >= 5) k.add(norm(h)); k.delete(''); return k; };
  const sameTitle = (a, b) => { const ka = keys(a); for (const x of keys(b)) if (ka.has(x)) return true; return false; };
  // Zusätze, die eine andere Fassung bedeuten – im Original vorhandene zählen nicht
  const TAGS = ['remix', 'acoustic', 'akustik', 'live', 'karaoke', 'instrumental', 'extended', 'cover', 'tribute', 're-record', 'rerecord',
    'sped up', 'slowed', 'medley', 'reprise', 'unplugged', 'orchestral', 'piano version', 'demo', ' mix)', 'mix)', 'club', 'dub', 'version revisited', 'interlude'];
  const tags = s => new Set(TAGS.filter(t => String(s || '').toLowerCase().includes(t)));
  const track = t => ({
    id: 'dz:' + t.id, uri: 'deezer:' + t.id, title: t.title || '?', artists: t.artist?.name || '', album: t.album?.title || '',
    duration: (t.duration || 0) * 1000, cover: t.album?.cover_xl || t.album?.cover_big || '', thumb: t.album?.cover_medium || '',
  });

  return {
    charts: async () => ((await jsonp('/chart/0/playlists', { limit: 20 }).catch(() => null))?.data || []).map(pl),
    search: async q => ((await jsonp('/search/playlist', { q, limit: 25 }))?.data || []).map(pl),
    playlistId(s) {
      s = String(s || '').trim();
      if (/^\d{4,}$/.test(s)) return s;
      return s.match(/playlist\/(\d+)/)?.[1] || null;
    },
    async tracks(id) {
      const meta = await jsonp(`/playlist/${id}`);
      const out = [];
      for (let index = 0; index < 2000; index += 100) {
        const d = await jsonp(`/playlist/${id}/tracks`, { index, limit: 100 });
        for (const t of d.data || []) if (t.readable !== false) out.push(track(t));
        if (!d.next) break;
      }
      return { name: meta.title, cover: meta.picture_medium, tracks: out };
    },
    async preview(id) {
      const t = await jsonp(`/track/${String(id).replace(/^dz:/, '')}`);
      if (!t.preview) throw new Error(tx('Keine Vorschau'));
      return { url: t.preview, date: t.release_date || '' };
    },
    // Einen Spotify-Song bei Deezer finden: Interpret und Titel müssen passen, die Fassung des Originals gewinnt
    async find(title, artist, duration) {
      const bt = base(title) || title, want = norm(artist), orig = tags(title);
      let best = null;
      const consider = list => {
        for (const x of list || []) {
          if (x.readable === false) continue;
          const a = norm(x.artist?.name);
          if (!a || !(a === want || a.includes(want) || want.includes(a))) continue;
          if (!sameTitle(x.title, title)) continue;
          let sc = [...tags(x.title)].filter(t => !orig.has(t)).length * 100 + [...tags(x.album?.title)].filter(t => !orig.has(t)).length * 30 + (a !== want ? 10 : 0);
          if (duration && x.duration) sc += Math.abs(x.duration * 1000 - duration) / 1000 * 0.5;
          if (!best || sc < best.sc) best = { sc, x };
        }
      };
      consider((await jsonp('/search', { q: `artist:"${artist.replace(/"/g, '')}" track:"${bt.replace(/"/g, '')}"`, limit: 15 }).catch(() => null))?.data);
      if (!best || best.sc >= 20) consider((await jsonp('/search', { q: `${artist} ${bt}`, limit: 25 }).catch(() => null))?.data);
      if (!best || best.sc >= 100) return null;
      return { ...track(best.x), artists: artist };
    },
  };
})();

/* ---------------- Musikquelle umschalten ---------------- */
const useDeezer = () => state.settings.music === 'deezer';
const libKey = k => (useDeezer() ? 'dz_' : '') + k;
function loadLibrary() {
  state.tracks = LS.get(libKey('tracks'), []); state.sources = LS.get(libKey('sources'), []); state.played = LS.get(libKey('played'), []);
}
async function setMusic(m) {
  if ((state.settings.music || 'spotify') === m) return;
  await Player.reset();
  round = null; stopTimer();
  state.settings.music = m; saveSettings();
  loadLibrary(); renderAll(); renderMyPlaylists(); renderSettings(); Lobby.syncRound();
  if (useDeezer()) dzRenderAdd();
}

/* ---------------- Bibliothek (Seite „Hinzufügen“ im Deezer-Modus) ---------------- */
let dzCharts = null, dzResults = null, dzBusy = new Set(), dzConv = null;
async function dzAdd(p) {
  if (dzBusy.has(p.id)) return;
  dzBusy.add(p.id); dzRenderAdd();
  try {
    const r = await DZ.tracks(p.id);
    if (!r.tracks.length) throw new Error(tx('Keine abspielbaren Songs gefunden'));
    upsertSource({ id: 'dz:' + p.id, name: r.name || p.name, cover: r.cover || p.cover || '' });
    const added = mergeTracks(r.tracks, 'dz:' + p.id);
    toast(tx('„{n}“: {a} neue Songs ({t} insgesamt)', { n: r.name || p.name, a: added, t: r.tracks.length }));
  } catch (e) { toast(tx('Playlist konnte nicht geladen werden: {e}', { e: e.message }), 7000); }
  finally { dzBusy.delete(p.id); dzRenderAdd(); renderLib(); }
}
// Spotify-Bibliothek (mb_tracks) zu Deezer übernehmen – je 5 Suchen gleichzeitig, höchstens etwa 10 Anfragen pro Sekunde
async function dzConvert() {
  if (dzConv) { dzConv.stop = true; return; }
  const src = LS.get('tracks', []);
  if (!src.length) return;
  removeSource('dz:spotify');
  dzConv = { done: 0, total: src.length, found: 0, stop: false };
  upsertSource({ id: 'dz:spotify', name: tx('Aus Spotify übernommen'), cover: '' });
  let batch = [];
  for (let i = 0; i < src.length && !dzConv.stop && useDeezer(); i += 5) {
    const t0 = Date.now();
    const res = await Promise.all(src.slice(i, i + 5).map(async t => {
      const o = await DZ.find(t.title, (t.a1 || String(t.artists || '').split(',')[0]).trim(), t.duration || 0).catch(() => null);
      if (o) { const y = state.yearFix?.[t.id] ?? (state.settings.mb && state.mb?.[t.id]) ?? t.year; if (y) o.year = y; if (t.date) o.date = t.date; }
      return o;
    }));
    batch.push(...res.filter(Boolean));
    dzConv.done = Math.min(src.length, i + 5); dzConv.found += res.filter(Boolean).length;
    if (batch.length >= 100) { mergeTracks(batch, 'dz:spotify'); batch = []; }
    dzRenderAdd();
    const wait = 1000 - (Date.now() - t0); if (wait > 0) await sleep(wait);
  }
  if (batch.length) mergeTracks(batch, 'dz:spotify');
  const n = dzConv.found; dzConv = null;
  if (!state.tracks.some(t => t.srcs?.includes('dz:spotify'))) removeSource('dz:spotify');
  dzRenderAdd(); renderLib();
  toast(tx('{n} Songs aus Spotify übernommen', { n }));
}
function dzRow(p) {
  const have = state.sources.some(s => s.id === 'dz:' + p.id);
  const trail = dzBusy.has(p.id) ? '<span class="loader"></span>' : have ? ic('check') : ic('plus');
  const sub = [p.total != null && tx('{n} Songs', { n: p.total })].filter(Boolean).join(' · ');
  return `<button class="cell tap" data-dz-pl="${esc(p.id)}" data-dz-name="${esc(p.name)}" data-dz-cover="${esc(p.cover)}">${plCover(p.cover)}
    <span class="grow">${esc(p.name)}<span class="sub">${sub}</span></span><span class="trail ${have ? 'ok' : ''}">${trail}</span></button>`;
}
function dzRenderAdd() {
  const on = useDeezer();
  $('#dzBox').classList.toggle('hidden', !on);
  // Spotify-Bausteine im Deezer-Modus ausblenden (sonst regelt sie renderAdd je nach Spotify-Anmeldung)
  if (!on) { $('#spLinkBox').classList.remove('hidden'); $('#csvBox').classList.remove('hidden'); return; }
  for (const id of ['#addNeedLogin', '#featBox', '#plSearchBox', '#myPlBox', '#spLinkBox', '#csvBox']) $(id).classList.add('hidden');
  const sp = LS.get('tracks', []).length;
  $('#dzConvBox').classList.toggle('hidden', !sp);
  if (sp) $('#dzConv').innerHTML = dzConv
    ? `<div class="cell col"><div class="row-b"><span>${tx('{a} von {b} geprüft · {n} gefunden', { a: dzConv.done, b: dzConv.total, n: dzConv.found })}</span></div>
        <div class="dz-prog"><b style="width:${(dzConv.done / dzConv.total * 100).toFixed(1)}%"></b></div></div>
       <button class="cell tap danger" data-dz-conv><span class="grow">${tx('Abbrechen')}</span></button>`
    : `<button class="cell tap" data-dz-conv><span class="cell-ic" style="background:#1ed760">${ic('refresh')}</span>
        <span class="grow">${tx('Spotify-Bibliothek übernehmen')}<span class="sub">${tx('{n} Songs', { n: sp })}</span></span></button>`;
  $('#dzConvNote').textContent = tx('Sucht jeden Song aus deinen Spotify-Playlists bei Deezer – Jahre bleiben erhalten. Dauert etwa {m} Minuten.', { m: Math.max(1, Math.round(sp / 300)) });
  $('#dzRes').classList.toggle('hidden', !dzResults);
  if (dzResults) $('#dzRes').innerHTML = dzResults.map(dzRow).join('') || `<div class="cell muted">${tx('Nichts gefunden')}</div>`;
  $('#dzCharts').innerHTML = dzCharts ? dzCharts.map(dzRow).join('') : `<div class="cell muted"><span class="loader"></span></div>`;
  if (!dzCharts) DZ.charts().then(l => { dzCharts = l; dzRenderAdd(); });
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-dz-pl]');
  if (b) { const p = { id: b.dataset.dzPl, name: b.dataset.dzName, cover: b.dataset.dzCover }; if (!state.sources.some(s => s.id === 'dz:' + p.id)) dzAdd(p); return; }
  if (e.target.closest('[data-dz-conv]')) dzConvert();
});
let dzSearchT = 0;
document.addEventListener('input', e => {
  if (e.target.id !== 'dzSearch') return;
  clearTimeout(dzSearchT);
  const q = e.target.value.trim();
  if (q.length < 2) { dzResults = null; dzRenderAdd(); return; }
  dzSearchT = setTimeout(async () => { dzResults = await DZ.search(q).catch(() => []); dzRenderAdd(); }, 350);
});
document.addEventListener('keydown', e => {
  if (e.target.id !== 'dzLink' || e.key !== 'Enter') return;
  const id = DZ.playlistId(e.target.value);
  if (id) { dzAdd({ id, name: 'Playlist', cover: '' }); e.target.value = ''; } else toast(tx('Das sieht nicht nach einem Playlist-Link aus'));
});
