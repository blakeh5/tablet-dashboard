// The Music page: what's playing, where it plays, and the library.
// Two sides play separately. Music Assistant plays on any mix of its speakers, joined together.
// The Echos play through Spotify, on one Echo or one group saved in the Alexa app.
// The side that plays grows and the other fades. Picking a speaker on the faded side asks first,
// then starts the same music there.

const MU_ICONS = {
  shuffle: 'M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3',
  repeat: 'M4 11V9a2 2 0 0 1 2-2h13M16 4l3 3-3 3M20 13v2a2 2 0 0 1-2 2H5M8 20l-3-3 3-3',
  grow: 'M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7',
  shrink: 'M4 14h6v6M10 14l-7 7M20 10h-6V4M14 10l7-7',
  up: 'M6 15l6-6 6 6',
  down: 'M6 9l6 6 6-6',
  tick: 'M5 12.5l4.5 4.5L19 7.5',
  browse: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5',
  x: 'M6 6l12 12M18 6 6 18',
};
const MU_PREV = 'M19 5v14L9 12zM5 5h3v14H5z';
const MU_LIVE = ['playing', 'paused', 'buffering'];
const MU_PLAY_MEDIA = 512; // Spotify only takes music once it is awake on a device
const MU_REPEAT = ['off', 'all', 'one'];
const muSleep = (ms) => new Promise((done) => { setTimeout(done, ms); });

// Spotify's own ID, from a Music Assistant link ("spotify--x://track/ID") or as it is.
function muSpotifyId(uri) {
  if (/^spotify:\w+:\w+$/.test(uri || '')) return uri;
  const m = /^spotify(?:--[\w-]+)?:\/\/(\w+)\/(\w+)$/.exec(uri || '');
  return m ? `spotify:${m[1]}:${m[2]}` : null;
}

// Music Assistant names songs "Artist - Title".
function muSong(text) {
  const at = (text || '').indexOf(' - ');
  return at > 0 ? { name: text.slice(at + 3), artist: text.slice(0, at) } : { name: text || '', artist: '' };
}

function muClock(seconds) {
  if (!(seconds >= 0)) return '';
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

// A cover: the name on a colour made from it, with the picture over it when there is one.
function muArt(cls = '') {
  const label = h('span');
  const img = h('img', { alt: '', hidden: '' });
  img.addEventListener('error', () => { img.hidden = true; });
  const el = h('span', { class: `mu-art ${cls}` }, label, img);
  return {
    el,
    set(app, name, image) {
      const hue = [...String(name || '')].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);
      setStyle(el, 'background', `linear-gradient(135deg,hsl(${hue} 62% 46%),hsl(${(hue + 50) % 360} 58% 30%))`);
      setText(label, name || '');
      const url = image ? (image.startsWith('/') ? app.hass.hassUrl(image) : image) : '';
      if (img.dataset.url !== url) {
        img.dataset.url = url;
        img.hidden = !url;
        if (url) img.src = url; else img.removeAttribute('src');
      }
    },
  };
}

// Music Assistant's answer for a song, album, artist or playlist.
function muItem(x) {
  if (!x?.uri) return null;
  const by = asList(x.artists).map((a) => a?.name).filter(Boolean).join(', ');
  return { name: x.name || '', uri: x.uri, type: x.media_type || 'playlist', image: x.image || null, by };
}

function musicPage(app, page, settings) {
  const speakers = asList(settings.assistant?.speakers).filter((s) => s?.entity);
  const echoSettings = settings.echos || {};
  const spotify = echoSettings.spotify || null;
  const groups = asList(echoSettings.groups).map((g) => ({ ...g, echos: asList(g?.echos).filter((e) => e?.entity) })).filter((g) => g.echos.length);
  const echos = groups.flatMap((g) => g.echos);
  const hasMa = speakers.length > 0;
  const hasSp = Boolean(spotify && echos.length);
  if (!hasMa && !hasSp) return basicPage(app, page, settings);
  const known = new Set(speakers.map((s) => s.entity));

  // Everywhere Spotify can play, by the name Alexa gives it: everywhere, each group, each Echo.
  const targets = [];
  if (hasSp && echoSettings.all) targets.push({ kind: 'all', name: echoSettings.all.name || 'Everywhere', source: echoSettings.all.source || echoSettings.all.name || 'Everywhere', members: echos });
  for (const g of groups) targets.push({ kind: 'group', name: g.name, source: g.source || g.name, members: g.echos, group: g });
  for (const g of groups) for (const e of g.echos) targets.push({ kind: 'echo', name: e.name, source: e.source || e.name, members: [e], group: g });

  const st = (id) => app.hass?.states[id];
  const live = (id) => MU_LIVE.includes(st(id)?.state);
  const ownedByMa = (id) => { const a = st(id)?.attributes || {}; return !a.app_id || a.app_id === 'music_assistant'; };
  const maGroups = () => Object.keys(app.hass?.states || {}).filter((id) => id.startsWith('media_player.') && st(id).attributes.mass_player_type === 'group' && asList(st(id).attributes.group_members).length);

  // ---- What is playing now, worked out from Home Assistant on every update.
  let now = { side: null, ma: null, sp: null };
  function readNow() {
    let ma = null;
    if (hasMa) {
      const group = maGroups().find((id) => live(id) && ownedByMa(id) && asList(st(id).attributes.group_members).some((m) => known.has(m)));
      if (group) ma = { ctl: group, set: new Set(asList(st(group).attributes.group_members).filter((m) => known.has(m))) };
      else {
        const on = speakers.map((s) => s.entity).filter((id) => live(id) && ownedByMa(id));
        if (on.length) {
          const ctl = on.find((id) => asList(st(id).attributes.group_members)[0] === id) || on[0];
          ma = { ctl, set: new Set([ctl, ...asList(st(ctl).attributes.group_members).filter((m) => known.has(m))]) };
        }
      }
    }
    let sp = null;
    if (hasSp && live(spotify)) {
      const target = targets.find((t) => t.source === st(spotify).attributes.source);
      if (target) sp = { target };
    }
    let side = ma ? 'ma' : sp ? 'sp' : null;
    if (ma && sp && st(spotify).state === 'playing' && st(ma.ctl).state !== 'playing') side = 'sp';
    now = { side, ma, sp };
  }

  // ---- Choices kept on this device for when nothing plays.
  const saved = (key, fallback) => { try { return JSON.parse(store.get(`music.${key}`, '')) ?? fallback; } catch { return fallback; } };
  const save = (key, value) => store.set(`music.${key}`, JSON.stringify(value));
  const maChoice = () => (now.ma ? now.ma.set : new Set(asList(saved('ma', [])).filter((id) => known.has(id))));
  const echoChoice = () => (now.sp ? now.sp.target : targets.find((t) => t.source === saved('echo', null)) || null);
  const targetSide = () => now.side || (!hasMa ? 'sp' : !hasSp ? 'ma' : saved('side', 'ma') === 'sp' ? 'sp' : 'ma');
  const shuffleWanted = () => saved('shuffle', true) !== false;
  const lastItem = (side) => { const item = saved('last', null); return item && (!side || item.side === side) ? item : null; };

  // ---- Sending to Home Assistant.
  let busy = false;
  async function work(job) {
    if (busy || !app.connected) return;
    busy = true;
    update();
    try { await job(); } catch (err) { console.error('Tablet Dashboard: music', err); app.toast("Music didn't respond"); }
    busy = false;
    update();
  }
  const send = (action, entity, data = {}) => { const [d, s] = action.split('.'); return app.hass.callService(d, s, data, entity ? { entity_id: entity } : undefined, false); };
  const answer = async (action, entity, data = {}) => {
    const [d, s] = action.split('.');
    return (await app.hass.callService(d, s, data, entity ? { entity_id: entity } : undefined, false, true))?.response;
  };
  const browse = (entity, id, type) => app.hass.callWS({ type: 'media_player/browse_media', entity_id: entity, ...(id ? { media_content_id: id, media_content_type: type } : {}) });

  let entry = settings.assistant?.config_entry || null;
  async function maEntry() {
    if (entry) return entry;
    const found = await app.hass.callWS({ type: 'config_entries/get', domain: 'music_assistant' });
    entry = asList(found).find((e) => e.state === 'loaded')?.entry_id || asList(found)[0]?.entry_id || null;
    return entry;
  }

  // ---- Music Assistant speakers: joined to one leader, or a Music Assistant group that has exactly them.
  const groupFor = (set) => (set.size > 1 ? maGroups().find((id) => { const m = asList(st(id).attributes.group_members); return m.length === set.size && m.every((x) => set.has(x)); }) : null);
  async function maJoin(lead, set) {
    const joined = asList(st(lead)?.attributes.group_members).filter((m) => m !== lead);
    for (const m of joined) if (!set.has(m)) await send('media_player.unjoin', m);
    const add = [...set].filter((m) => m !== lead && !joined.includes(m));
    if (add.length) await send('media_player.join', lead, { group_members: add });
  }
  async function maMove(set) {
    const { ctl } = now.ma;
    const group = groupFor(set);
    const lead = group || (set.has(ctl) ? ctl : [...set][0]);
    if (lead !== ctl) {
      for (const m of asList(st(ctl).attributes.group_members)) if (m !== ctl && known.has(m) && !groupFor(new Set([ctl, m]))) await send('media_player.unjoin', m).catch(() => {});
      await send('music_assistant.transfer_queue', lead, { source_player: ctl, auto_play: true });
    }
    if (!group) await maJoin(lead, set);
  }
  async function maStart(item, set) {
    const group = groupFor(set);
    const lead = group || [...set][0];
    if (!group) await maJoin(lead, set);
    await send('media_player.shuffle_set', lead, { shuffle: shuffleWanted() }).catch(() => {});
    await send('music_assistant.play_media', lead, { media_id: item.uri, media_type: item.type, enqueue: 'replace' });
    return true;
  }

  // ---- Spotify on the Echos: wake it on the Echo first, then hand it the music by Spotify's ID.
  async function spotifyReady(target) {
    const ready = () => (st(spotify)?.attributes.supported_features & MU_PLAY_MEDIA) && st(spotify).attributes.source === target.source;
    if (ready()) return true;
    await send('media_player.select_source', spotify, { source: target.source });
    for (let i = 1; i <= 24 && !ready(); i++) {
      await muSleep(500);
      if (i % 4 === 0) await send('homeassistant.update_entity', spotify).catch(() => {});
    }
    return Boolean(st(spotify)?.attributes.supported_features & MU_PLAY_MEDIA);
  }
  let spotifyLists = null; // your Spotify playlists by name, as Spotify knows them
  async function spotifyByName(item) {
    if (!spotifyLists) {
      const root = await browse(spotify);
      const kids = asList(root?.children);
      const lists = kids.find((c) => c.title === 'Playlists') || kids.find((c) => /current_user_playlists/.test(c.media_content_id));
      const found = lists ? await browse(spotify, lists.media_content_id, lists.media_content_type) : null;
      spotifyLists = asList(found?.children).map((c) => ({ name: c.title, id: /spotify:\w+:\w+/.exec(c.media_content_id || '')?.[0] })).filter((c) => c.id);
    }
    const name = item.name.toLowerCase();
    return spotifyLists.find((c) => c.name.toLowerCase() === name)?.id || null;
  }
  // Whether something in the library can play on the Echos: it has to be on Spotify too, by its link or
  // as one of your Spotify playlists of the same name. True, false, or null while that's still being found out.
  let listsAsked = false;
  function askSpotifyLists() {
    if (listsAsked || !hasSp) return;
    listsAsked = true;
    spotifyByName({ name: '' }).catch(() => {}).then(() => drawLibrary());
  }
  function onEchos(item) {
    if (!hasSp || !item?.uri || muSpotifyId(item.uri)) return true;
    if (!spotifyLists) return null;
    const name = item.name.toLowerCase();
    return spotifyLists.some((c) => c.name.toLowerCase() === name);
  }

  async function spStart(item, target) {
    if (!await spotifyReady(target)) { app.toast(`Spotify didn't wake on ${target.name}`); return false; }
    let id = muSpotifyId(item.uri);
    if (!id) id = await spotifyByName(item).catch(() => null);
    if (!id) { app.toast(`${item.name} is only in Music Assistant, so it can't play on the Echos`); return false; }
    await send('media_player.play_media', spotify, { media_content_type: id.split(':')[1], media_content_id: id });
    await send('media_player.shuffle_set', spotify, { shuffle: shuffleWanted() }).catch(() => {});
    return true;
  }

  // A pinned playlist that isn't in the library list yet is found by its name.
  async function findByName(name) {
    const found = await answer('music_assistant.search', null, { config_entry_id: await maEntry(), name, media_type: ['playlist'], limit: 10 });
    const lists = asList(found?.playlists).map(muItem).filter(Boolean);
    return lists.find((x) => x.name.toLowerCase() === name.toLowerCase()) || null;
  }

  // Starts something on a side: the side that plays, or else the one last picked.
  async function startOn(side, item, choice) { // choice: the speakers just picked, when known
    if (!item.uri) item = (await findByName(item.name)) || item;
    if (!item.uri) { app.toast(`Couldn't find ${item.name}`); return false; }
    let ok = false;
    if (side === 'ma') {
      const set = new Set([...(choice || maChoice())].filter((id) => !problem(app.hass, id)));
      if (!set.size) { app.toast('Tick a speaker first'); return false; }
      ok = await maStart(item, set);
    } else {
      const target = choice || echoChoice();
      if (!target) { app.toast('Pick an Echo or a group first'); return false; }
      ok = await spStart(item, target);
    }
    if (ok) {
      save('last', { ...item, side, at: Date.now() });
      save('side', side);
      app.toast(`Starting ${item.name}${item.type === 'playlist' && shuffleWanted() ? ', shuffled' : ''}`);
    }
    return ok;
  }
  const play = (item) => work(async () => {
    if (await startOn(targetSide(), item)) { libOpen = false; clearSearch(); drawLibrary(); }
  });

  // ---- Picking where to play.
  let asking = null; // { to, set } or { to, target }: a move to the other side, waiting for a yes
  function tickSpeaker(id) {
    if (now.side === 'sp') { asking = { to: 'ma', set: new Set([id]), name: speakers.find((s) => s.entity === id).name }; update(); return; }
    asking = null;
    const set = new Set(maChoice());
    if (set.has(id)) set.delete(id); else set.add(id);
    if (now.side === 'ma') {
      if (!set.size) { app.toast("That's the last speaker playing. Pause instead."); return; }
      work(() => maMove(set));
    } else {
      save('ma', [...set]);
      save('side', 'ma');
      update();
    }
  }
  function pickEchos(target) {
    if (now.side === 'ma') { asking = { to: 'sp', target, name: target.name }; update(); return; }
    asking = null;
    if (now.side === 'sp') {
      if (now.sp.target === target) return;
      work(async () => { await send('media_player.select_source', spotify, { source: target.source }); app.toast(`Moving to ${target.name}`); });
      return;
    }
    save('echo', target.source);
    save('side', 'sp');
    update();
  }
  function move() {
    const ask = asking;
    asking = null;
    work(async () => {
      const item = lastItem(now.side);
      if (now.side === 'ma') await send('media_player.media_stop', now.ma.ctl).catch(() => {});
      else if (now.side === 'sp') await send('media_player.media_pause', spotify).catch(() => {});
      if (ask.to === 'ma') save('ma', [...ask.set]); else save('echo', ask.target.source);
      save('side', ask.to);
      if (item) await startOn(ask.to, item, ask.to === 'ma' ? ask.set : ask.target); // the speakers just picked, not the ones still playing
      else app.toast(`Pick a playlist to start it on ${ask.name}`);
    });
  }

  // ---- Volumes: each speaker keeps its own waiting volume, so quick taps go as one change.
  const volumes = new Map();
  const volumeOf = (id) => {
    if (!volumes.has(id)) {
      volumes.set(id, createStepper({
        read: () => { const v = st(id)?.attributes.volume_level; return v == null ? null : Math.round(v * 100); },
        limits: () => [0, 100],
        send: (value) => runFor(app, 'Volume', [{ action: 'media_player.volume_set', target: { entity_id: id }, data: { volume_level: value / 100 } }]),
        changed: () => update(),
        wait: 500,
      }));
    }
    return volumes.get(id);
  };
  function volumeControl(id, withBar) {
    const level = h('b');
    const fill = h('i');
    const bar = withBar ? h('i', { class: 'mu-vb' }, fill) : null;
    const quieter = pushButton({ class: 'mu-sm', 'aria-label': 'Quieter' }, () => volumeOf(id).press(-5), '−');
    const louder = pushButton({ class: 'mu-sm', 'aria-label': 'Louder' }, () => volumeOf(id).press(5), '+');
    const el = h('span', { class: 'mu-sv' }, quieter, bar, level, louder);
    return {
      el,
      update(showBar) {
        const v = volumeOf(id).value();
        setText(level, v == null ? '–' : `${v}%`);
        if (bar) { bar.hidden = !showBar; setStyle(fill, 'width', `${v ?? 0}%`); }
        for (const b of [quieter, louder]) setAttr(b, 'aria-disabled', !app.connected || v == null);
      },
    };
  }
  const playingOn = () => (now.side === 'ma' ? [...now.ma.set] : now.side === 'sp' ? now.sp.target.members.map((e) => e.entity) : []);

  // ---- Now playing: shared by the card and full screen.
  function nowInfo() {
    if (!now.side) return null;
    const id = now.side === 'ma' ? now.ma.ctl : spotify;
    const a = st(id).attributes;
    const last = lastItem(now.side);
    const recent = last && Date.now() - last.at < 12 * 3600000;
    const from = now.side === 'sp' ? a.media_playlist || (recent ? last.name : '') : recent ? last.name : a.media_album_name || '';
    const at = Date.parse(a.media_position_updated_at || '');
    const playing = st(id).state === 'playing';
    const position = a.media_position == null ? null : a.media_position + (playing && at ? (Date.now() - at) / 1000 : 0);
    return {
      id, playing, from, title: a.media_title || '', artist: a.media_artist || '', image: a.entity_picture || null,
      duration: a.media_duration ?? null, position: position == null ? null : Math.min(position, a.media_duration ?? position),
      shuffle: a.shuffle === true, repeat: a.repeat || 'off',
    };
  }
  const whereText = (side) => {
    if (side === 'sp') { const t = echoChoice(); return `${t ? t.name : 'Echos'}, Spotify`; }
    const names = [...maChoice()].map((id) => speakers.find((s) => s.entity === id)?.name).filter(Boolean);
    return `${names.length > 2 ? `${names.length} speakers` : names.join(' + ') || 'No speakers'}, Music Assistant`;
  };
  function sideTag() {
    const text = h('span');
    const eq = h('span', { class: 'mu-eq' }, h('i'), h('i'), h('i'));
    const el = h('span', { class: 'mu-tag' }, eq, text);
    return {
      el,
      update(side, playing) {
        setAttr(el, 'data-side', side || '');
        eq.hidden = !playing;
        setText(text, whereText(side));
      },
    };
  }

  function nowParts(big) {
    const art = muArt(big ? 'big' : '');
    const title = h('span', { class: 'mu-title' });
    const artist = h('span', { class: 'mu-artist' });
    const from = h('span', { class: 'mu-from mute' });
    const tag = sideTag();
    const fill = h('i');
    const pos = h('span');
    const len = h('span');
    const control = (label, path, run, solid) => pushButton({ class: 'round', 'aria-label': label }, () => work(run), solid ? solidIcon(path) : icon(path, 26));
    const shuffle = control('Shuffle', MU_ICONS.shuffle, async () => {
      const info = nowInfo();
      save('shuffle', !info.shuffle);
      await send('media_player.shuffle_set', info.id, { shuffle: !info.shuffle });
    });
    const prev = control('Previous', MU_PREV, () => send('media_player.media_previous_track', nowInfo().id), true);
    const playIcon = solidIcon(PLAY);
    const toggle = pushButton({ class: 'play', 'aria-label': 'Play' }, () => work(() => send('media_player.media_play_pause', nowInfo().id)), playIcon);
    const next = control('Next', NEXT, () => send('media_player.media_next_track', nowInfo().id), true);
    const one = h('b', { class: 'mu-one', hidden: '' }, '1');
    const repeat = control('Repeat', MU_ICONS.repeat, async () => {
      const info = nowInfo();
      await send('media_player.repeat_set', info.id, { repeat: MU_REPEAT[(MU_REPEAT.indexOf(info.repeat) + 1) % MU_REPEAT.length] });
    });
    repeat.append(one);
    const level = h('b');
    const volFill = h('i');
    const all = (by) => () => { for (const id of playingOn()) volumeOf(id).press(by); };
    const quieter = pushButton({ class: 'mu-sm', 'aria-label': 'Quieter everywhere' }, all(-5), '−');
    const louder = pushButton({ class: 'mu-sm', 'aria-label': 'Louder everywhere' }, all(5), '+');
    const text = h('div', { class: 'mu-text' }, title, artist, from, tag.el);
    const progress = h('div', {}, h('div', { class: 'mu-bar' }, fill), h('div', { class: 'mu-times mute' }, pos, len));
    const buttons = h('div', { class: 'mu-ctl' }, shuffle, prev, toggle, next, repeat);
    const volume = h('div', { class: 'mu-vol' }, quieter, h('div', { class: 'mu-bar' }, volFill), louder, level);
    function tick(info) {
      const has = info.duration > 0 && info.position != null;
      setStyle(fill, 'width', has ? `${Math.min(100, (info.position / info.duration) * 100)}%` : '0%');
      setText(pos, has ? muClock(info.position) : '');
      setText(len, has ? muClock(info.duration) : '');
    }
    return {
      art, text, progress, buttons, volume, tick,
      update(info) {
        art.set(app, info.from || info.title, info.image);
        setText(title, info.title || (info.playing ? 'Playing' : 'Paused'));
        setText(artist, info.artist);
        setText(from, info.from ? `From ${info.from}` : '');
        tag.update(now.side, info.playing);
        tick(info);
        setAttr(shuffle, 'aria-pressed', info.shuffle);
        setAttr(repeat, 'aria-pressed', info.repeat !== 'off');
        one.hidden = info.repeat !== 'one';
        setAttr(toggle, 'aria-label', info.playing ? 'Pause' : 'Play');
        setAttr(playIcon.firstChild, 'd', info.playing ? PAUSE : PLAY);
        for (const b of [shuffle, prev, toggle, next, repeat]) setAttr(b, 'aria-disabled', busy || !app.connected);
        const levels = playingOn().map((id) => volumeOf(id).value()).filter((v) => v != null);
        const v = levels.length ? Math.round(levels.reduce((a, b) => a + b, 0) / levels.length) : null;
        setText(level, v == null ? '–' : `${v}%`);
        setStyle(volFill, 'width', `${v ?? 0}%`);
        for (const b of [quieter, louder]) setAttr(b, 'aria-disabled', !app.connected || v == null);
      },
    };
  }

  let full = false;
  const card = nowParts(false);
  const fullButton = pushButton({ class: 'mu-ib', 'aria-label': 'Full screen' }, () => { full = true; update(); }, icon(MU_ICONS.grow, 24));
  const idleBox = h('div', { class: 'mu-idle' }, h('span', { class: 'mute' }, icon(PAGES.find((p) => p.id === 'music').icon, 44)), h('b', {}, 'Nothing playing'), h('span', { class: 'mute' }, 'Pick where to play, then a playlist.'));
  const playBox = h('div', { class: 'mu-np-box' }, h('div', { class: 'mu-np-top' }, card.art.el, card.text, fullButton), card.progress, card.buttons, card.volume);
  const nowCard = h('section', { class: 'mu-card mu-np', 'aria-label': 'Now playing' }, idleBox, playBox);

  // ---- Up next: Music Assistant's next song, then the playlist's songs in order.
  let nextOpen = false;
  let queueNext = null;
  let tracks = { key: '', list: [] };
  let lastTitle = '';
  const queuePoll = poller(app, async () => {
    if (now.side !== 'ma') { queueNext = null; return true; }
    const found = await answer('music_assistant.get_queue', now.ma.ctl);
    const q = found?.[now.ma.ctl];
    const n = q?.next_item;
    queueNext = n ? { ...muSong(n.name), image: n.media_item?.image || null, uri: n.media_item?.uri || null } : null;
    if (n?.media_item?.name) queueNext.name = n.media_item.name;
    drawNext();
    return true;
  }, 30000);
  async function loadTracks(item) {
    const key = item && ['playlist', 'album'].includes(item.type) ? item.uri : '';
    if (tracks.key === key) return;
    tracks = { key, list: [] };
    const via = speakers.find((s) => st(s.entity))?.entity;
    if (!key || !via) return;
    try {
      const found = await browse(via, item.uri, item.type);
      if (tracks.key !== key) return;
      tracks.list = asList(found?.children).map((c) => ({ ...muSong(c.title), image: c.thumbnail || null, uri: c.media_content_id }));
    } catch { /* no list for this one */ }
    drawNext();
  }
  function upNextSongs(info) {
    let rest = tracks.list;
    const at = info?.title ? rest.findIndex((t) => t.name === info.title) : -1;
    if (at >= 0) rest = rest.slice(at + 1);
    else if (info?.title) rest = []; // the song playing isn't in this list, so the list is old
    if (now.side === 'ma' && queueNext) return [queueNext, ...rest.filter((t) => t.name !== queueNext.name)];
    return rest;
  }
  function songRow(song, tap) {
    const art = muArt();
    art.set(app, song.name, song.image);
    const words = h('span', {}, song.name, song.artist ? h('small', {}, song.artist) : null);
    return tap ? pushButton({ class: 'mu-song' }, tap, art.el, words) : h('div', { class: 'mu-song' }, art.el, words);
  }
  function upNext(always) {
    const count = h('span', { class: 'mute' });
    const fold = always ? null : pushButton({ class: 'mu-ib', 'aria-label': 'Open' }, () => { nextOpen = !nextOpen; drawNext(); }, icon(MU_ICONS.up, 24));
    const title = h('h2');
    const note = h('div', { class: 'mu-note' });
    const list = h('div', { class: 'mu-list' });
    const el = h('section', { class: always ? 'mu-un open' : 'mu-card mu-un', 'aria-label': 'Up next' }, h('div', { class: 'mu-head' }, title, count, fold), note, list);
    return {
      el,
      draw() {
        const info = nowInfo();
        el.hidden = !info;
        if (!info) return;
        const open = always || nextOpen;
        el.classList.toggle('open', open);
        const songs = upNextSongs(info);
        setText(title, now.side === 'sp' ? 'In this playlist' : 'Up next');
        setText(count, songs.length ? `${songs.length} song${songs.length === 1 ? '' : 's'}` : '');
        if (fold) {
          setAttr(fold, 'aria-label', open ? 'Fold' : 'Open');
          setAttr(fold.firstChild.firstChild, 'd', open ? MU_ICONS.down : MU_ICONS.up);
          fold.hidden = songs.length < 2;
        }
        const words = !open ? '' : now.side === 'sp' ? "Spotify doesn't share its queue, so this is the playlist in order."
          : tracks.list.length && queueNext ? 'Music Assistant shares only the next song, so after it this is the playlist in order.' : '';
        setText(note, words);
        note.hidden = !words;
        const tap = (song) => (now.side === 'ma' && song.uri ? () => work(() => send('music_assistant.play_media', now.ma.ctl, { media_id: song.uri, media_type: 'track', enqueue: 'play' })) : null);
        const shown = (open ? songs : songs.slice(0, 1));
        const key = `${now.side}|${open}|${shown.map((s) => s.uri || s.name).join('|')}`;
        if (list.dataset.key !== key) {
          list.dataset.key = key;
          list.replaceChildren(...(shown.length ? shown.map((s) => songRow(s, tap(s))) : [h('div', { class: 'mu-note' }, 'Nothing to show yet')]));
        }
      },
    };
  }
  const nextCard = upNext(false);
  const fullNext = upNext(true);
  function drawNext() { nextCard.draw(); if (full) fullNext.draw(); }

  // ---- Full screen.
  const big = nowParts(true);
  const shrink = pushButton({ class: 'mu-ib', 'aria-label': 'Leave full screen' }, () => { full = false; update(); }, icon(MU_ICONS.shrink, 24));
  const fullEl = h('section', { class: 'mu-card mu-full', hidden: '' }, big.art.el,
    h('div', { class: 'mu-full-r' }, h('div', { class: 'mu-head top' }, big.text, shrink), big.progress, big.buttons, big.volume, fullNext.el));

  // ---- Play on: Music Assistant or the Echos.
  const maRows = speakers.map((s) => {
    const tick = h('span', { class: 'mu-tick' }, icon(MU_ICONS.tick, 18));
    const name = pushButton({}, () => tickSpeaker(s.entity), tick, h('span', {}, s.name, s.note ? h('small', {}, s.note) : null));
    const vol = volumeControl(s.entity, true);
    const off = h('span', { class: 'mu-off' });
    return { s, el: h('div', { class: 'mu-spk' }, name, vol.el, off), name, vol, off };
  });
  const sideHead = (cls, name) => { const note = h('span'); return { note, el: h('div', { class: 'mu-side-h' }, h('i', { class: 'mu-dot' }), name, note) }; };
  const maHead = sideHead('ma', 'Music Assistant');
  const maSide = h('div', { class: 'mu-side', 'data-side': 'ma' }, maHead.el, maRows.map((r) => r.el));

  const bars = [];
  const echoButtons = [];
  const bar = (target, cls) => {
    const el = pushButton({ class: `mu-gbar ${cls}`, 'aria-pressed': 'false' }, () => pickEchos(target), target.name, h('b', {}, String(target.members.length)));
    bars.push({ target, el });
    return el;
  };
  const groupBoxes = groups.map((g) => {
    const t = targets.find((x) => x.kind === 'group' && x.group === g);
    const buttons = g.echos.map((e) => {
      const target = targets.find((x) => x.kind === 'echo' && x.members[0] === e);
      const el = pushButton({ class: 'mu-ebtn', 'aria-pressed': 'false' }, () => pickEchos(target), e.name);
      const vol = volumeControl(e.entity, false);
      const cell = h('span', { class: 'mu-cell' }, vol.el);
      echoButtons.push({ e, target, el, vol, cell });
      return { el, cell };
    });
    const style = `grid-template-columns:repeat(${g.echos.length},minmax(0,1fr))`;
    const volRow = h('div', { class: 'mu-evol', style }, buttons.map((b) => b.cell));
    const box = h('div', { class: 'mu-egrp' }, bar(t, ''), h('div', { class: 'mu-ebtns', style }, buttons.map((b) => b.el)), volRow);
    return { g, t, box, volRow };
  });
  const allTarget = targets.find((t) => t.kind === 'all');
  const allBox = h('div', { class: 'mu-eall' }, allTarget ? bar(allTarget, 'top') : null, h('div', { class: 'mu-egrps' }, groupBoxes.map((b) => b.box)));
  const spHead = sideHead('sp', 'Echos');
  const spSide = h('div', { class: 'mu-side', 'data-side': 'sp' }, spHead.el, allBox);
  const askText = h('span');
  const ask = h('div', { class: 'mu-ask', hidden: '' }, askText,
    pushButton({ class: 'no' }, () => { asking = null; update(); }, 'Not now'),
    pushButton({}, () => move(), 'Move'));
  const sides = h('div', { class: 'mu-sides' }, hasMa ? maSide : null, hasMa && hasSp ? h('div', { class: 'mu-or' }, h('b', {}, 'or')) : null, hasSp ? spSide : null);
  if (!(hasMa && hasSp)) sides.classList.add('one');
  const playOn = h('section', { class: 'mu-card mu-po', 'aria-label': 'Play on' },
    h('div', { class: 'mu-head' }, h('h2', {}, 'Play on'), h('span', { class: 'mute' }, hasMa && hasSp ? 'One side at a time' : '')), sides, ask);

  function drawPlayOn() {
    const side = now.side;
    sides.dataset.big = side || '';
    const mine = (s) => (side === s ? 'live' : side ? 'rest' : '');
    for (const [el, s] of [[maSide, 'ma'], [spSide, 'sp']]) { el.classList.toggle('live', mine(s) === 'live'); el.classList.toggle('rest', mine(s) === 'rest'); }
    const maRest = side === 'sp';
    setText(maHead.note, side === 'ma' ? 'Playing' : 'Any mix');
    setText(spHead.note, side === 'sp' ? 'Playing' : 'One at a time');
    const chosen = maChoice();
    for (const r of maRows) {
      const why = problem(app.hass, r.s.entity);
      const on = !maRest && !why && chosen.has(r.s.entity);
      r.el.classList.toggle('on', on);
      setAttr(r.name, 'aria-pressed', on);
      setAttr(r.name, 'aria-disabled', busy || !app.connected || Boolean(why));
      r.vol.el.hidden = !on;
      r.vol.update(side === 'ma');
      r.off.hidden = on;
      setText(r.off, why || 'Off');
    }
    const lit = side === 'ma' ? null : echoChoice();
    const litGroup = lit && lit.kind !== 'echo' ? lit : null;
    allBox.classList.toggle('sel', lit?.kind === 'all');
    for (const b of bars) {
      setAttr(b.el, 'aria-pressed', lit === b.target);
      setAttr(b.el, 'aria-disabled', busy || !app.connected);
    }
    for (const b of groupBoxes) b.box.classList.toggle('sel', lit === b.t);
    for (const b of echoButtons) {
      const on = Boolean(lit?.members.includes(b.e));
      b.el.classList.toggle('ing', on && Boolean(litGroup));
      b.el.classList.toggle('pick', on && !litGroup);
      setAttr(b.el, 'aria-pressed', on && !litGroup);
      setAttr(b.el, 'aria-disabled', busy || !app.connected);
      b.vol.el.hidden = !on;
      b.vol.update(false);
    }
    for (const b of groupBoxes) b.volRow.hidden = !lit || !b.g.echos.some((e) => lit.members.includes(e));
    ask.hidden = !asking;
    if (asking) {
      const what = lastItem(now.side)?.name || 'the music';
      setText(askText, `Move ${what} to ${asking.name}? It stops here and starts again there.`);
    }
  }

  // ---- Library: folded to search and pinned playlists, or open over the right side.
  let libOpen = false;
  let searching = '';
  let results = null;
  let library = { all: [], recent: [] };
  const libraryPoll = poller(app, async () => {
    const config = await maEntry();
    if (!config) return false;
    const get = (order, limit) => answer('music_assistant.get_library', null, { config_entry_id: config, media_type: 'playlist', order_by: order, limit });
    const [all, recent] = await Promise.all([get('name', 500), get('last_played_desc', 12)]);
    library = { all: asList(all?.items).map(muItem).filter(Boolean), recent: asList(recent?.items).map(muItem).filter(Boolean) };
    drawLibrary();
    return true;
  }, 30 * 60000, 60000);
  const pinned = () => asList(settings.pinned).map((name) => library.all.find((x) => x.name.toLowerCase() === String(name).toLowerCase()) || { name: String(name), uri: null, type: 'playlist', image: null });

  const input = h('input', { type: 'search', placeholder: 'Search songs, artists, playlists', enterkeyhint: 'search', autocomplete: 'off' });
  let searchTimer = 0;
  input.addEventListener('focus', () => { libOpen = true; drawLibrary(); });
  input.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(runSearch, 450);
  });
  async function runSearch() {
    const words = input.value.trim();
    searching = words;
    if (!words) { results = null; drawLibrary(); return; }
    try {
      const found = await answer('music_assistant.search', null, { config_entry_id: await maEntry(), name: words, media_type: ['track', 'artist', 'album', 'playlist'], limit: 8 });
      if (searching !== words) return;
      results = { tracks: asList(found?.tracks).map(muItem).filter(Boolean), more: ['artists', 'albums', 'playlists'].flatMap((k) => asList(found?.[k]).map(muItem).filter(Boolean)) };
    } catch (err) { console.warn('Tablet Dashboard: music search', err); results = { tracks: [], more: [], failed: true }; }
    drawLibrary();
  }
  function clearSearch() { clearTimeout(searchTimer); input.value = ''; searching = ''; results = null; input.blur(); }

  const clear = pushButton({ class: 'mu-pill', 'aria-label': 'Clear' }, () => { clearSearch(); drawLibrary(); }, icon(MU_ICONS.x, 22), h('span', {}, 'Clear'));
  const shufflePill = pushButton({ class: 'mu-pill', 'aria-pressed': 'true' }, () => { save('shuffle', !shuffleWanted()); drawLibrary(); }, icon(MU_ICONS.shuffle, 22), h('span', {}, 'Shuffle'));
  const foldPill = pushButton({ class: 'mu-pill' }, () => { libOpen = false; clearSearch(); drawLibrary(); }, icon(MU_ICONS.down, 22), h('span', {}, 'Fold away'));
  const browsePill = pushButton({ class: 'mu-pill strong' }, () => { libOpen = true; drawLibrary(); }, icon(MU_ICONS.browse, 22), h('span', {}, 'Browse'));
  const whereTag = sideTag();
  const where = h('div', { class: 'mu-where' }, h('span', { class: 'mute' }, 'Plays on'), whereTag.el);
  const pins = h('div', { class: 'mu-pins' });
  const body = h('div', { class: 'mu-lib-body' });
  const libCard = h('section', { class: 'mu-card mu-lib', 'aria-label': 'Library' },
    h('div', { class: 'mu-lib-top' }, h('label', { class: 'mu-search' }, icon(MU_ICONS.search, 24), input), clear, shufflePill, foldPill, browsePill), where, pins, body);

  // Anything that can't play on the Echos says so on its cover, and fades while the Echos are picked.
  const noEcho = (item) => hasMa && hasSp && onEchos(item) === false;
  const echoTag = (item) => (noEcho(item) ? h('span', { class: 'mu-only' }, 'Not on Echos') : null);
  const tile = (item, small) => {
    const art = muArt();
    art.set(app, item.name, item.image);
    const tag = echoTag(item);
    if (tag) art.el.append(tag);
    return pushButton({ class: 'mu-tile', 'data-echo': tag ? 'no' : null }, () => play(item), art.el, item.name, small ? h('small', {}, small) : null);
  };
  const pin = (item) => {
    const art = muArt();
    art.set(app, item.name, item.image);
    const tag = echoTag(item);
    if (tag) art.el.append(tag);
    return pushButton({ class: 'mu-pin', 'data-echo': tag ? 'no' : null }, () => play(item), art.el, h('span', {}, item.name));
  };
  const section = (title, note, ...content) => h('div', {}, h('div', { class: 'mu-sec-h' }, h('h2', {}, title), note ? h('span', { class: 'mute' }, note) : null), ...content);
  const KIND = { artist: 'Artist', album: 'Album', playlist: 'Playlist', track: 'Song' };

  function drawLibrary() {
    const open = libOpen || Boolean(searching);
    libCard.classList.toggle('open', open);
    playOn.hidden = open;
    clear.hidden = !searching;
    shufflePill.hidden = !open || Boolean(searching);
    foldPill.hidden = !open || Boolean(searching);
    browsePill.hidden = open;
    setAttr(shufflePill, 'aria-pressed', shuffleWanted());
    where.hidden = !open;
    whereTag.update(targetSide(), false);
    libCard.dataset.side = targetSide();
    if (open) askSpotifyLists();
    const pinList = pinned();
    if (pinList.length) askSpotifyLists();
    const pinKey = `${pinList.map((p) => `${p.name}|${p.image}`).join('|')}|${spotifyLists ? spotifyLists.length : '-'}`;
    if (pins.dataset.key !== pinKey) { pins.dataset.key = pinKey; pins.replaceChildren(...pinList.map(pin)); }
    pins.hidden = open || !pinList.length;
    body.hidden = !open;
    if (!open) return;
    const key = searching ? `s|${searching}|${results ? results.tracks.length + results.more.length : 'wait'}` : `l|${library.all.length}|${library.recent.map((x) => x.uri).join()}|${pinKey}`;
    if (body.dataset.key === key) return;
    body.dataset.key = key;
    if (searching) {
      if (!results) { body.replaceChildren(h('div', { class: 'mu-note' }, 'Searching')); return; }
      if (!results.tracks.length && !results.more.length) { body.replaceChildren(h('div', { class: 'mu-note' }, results.failed ? "Search didn't respond" : `Nothing found for ${searching}`)); return; }
      body.replaceChildren(
        results.tracks.length ? section('Songs', '', h('div', { class: 'mu-res' }, results.tracks.map((t) => songRow({ name: t.name, artist: t.by, image: t.image }, () => play(t))))) : '',
        results.more.length ? section('Artists, albums and playlists', '', h('div', { class: 'mu-row' }, results.more.map((x) => tile(x, KIND[x.type] || '')))) : '',
      );
      return;
    }
    body.replaceChildren(
      pinList.length ? section('Pinned', '', h('div', { class: 'mu-pins' }, pinList.map(pin))) : '',
      library.recent.length ? section('Recently played', '', h('div', { class: 'mu-row' }, library.recent.map((x) => tile(x)))) : '',
      section('Your playlists', library.all.length ? String(library.all.length) : 'Loading', h('div', { class: 'mu-grid' }, library.all.map((x) => tile(x)))),
    );
  }

  // ---- The page.
  const el = h('section', { class: 'page mu', 'aria-label': page.name },
    h('div', { class: 'mu-col' }, nowCard, nextCard.el),
    h('div', { class: 'mu-col' }, playOn, libCard),
    fullEl);

  let ticker = 0;
  let shown = false;
  function update() {
    if (!app.hass) return;
    readNow();
    if (asking && now.side !== (asking.to === 'ma' ? 'sp' : 'ma')) asking = null;
    const info = nowInfo();
    if (!info) full = false;
    idleBox.hidden = Boolean(info);
    playBox.hidden = !info;
    nowCard.classList.toggle('idle', !info);
    if (info) card.update(info);
    setAttr(fullButton, 'aria-disabled', !info);
    fullEl.hidden = !full;
    if (full && info) big.update(info);
    drawPlayOn();
    whereTag.update(targetSide(), false);
    // A new song: ask Music Assistant what comes next, and load the playlist's songs.
    const title = `${now.side}|${info?.title || ''}`;
    if (title !== lastTitle) { lastTitle = title; if (now.side === 'ma') queuePoll.now(); }
    if (shown) loadTracks(now.side ? lastItem(now.side) : null);
    drawNext();
    clearInterval(ticker);
    ticker = info?.playing && shown ? setInterval(() => { const i = nowInfo(); if (!i) return; card.tick(i); if (full) big.tick(i); }, 1000) : 0;
  }

  return {
    el,
    update,
    show() { shown = true; libraryPoll.start(); if (hasMa) queuePoll.start(); drawLibrary(); update(); },
    hide() { shown = false; libraryPoll.stop(); queuePoll.stop(); clearInterval(ticker); ticker = 0; clearTimeout(searchTimer); },
    idle() { full = false; nextOpen = false; libOpen = false; asking = null; clearSearch(); drawLibrary(); update(); },
  };
}
