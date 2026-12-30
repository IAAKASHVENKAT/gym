const IMG = 'https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@a304abf2afcf2d2e89db658431f2a1ae52b5ebf1/exercises/';
const KEY = 'gymplan-v1', MUSCLES = ['abdominals','abductors','adductors','biceps','calves','chest','forearms','glutes','hamstrings','lats','lower back','middle back','neck','quadriceps','shoulders','traps','triceps'];
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const today = () => new Date().toLocaleDateString('en-CA');
const blank = () => ({ days: structuredClone(DEFAULT_DAYS), custom: {}, media: {}, done: {} });

let state = blank(), tab = 'push', cloud = null;
try { state = { ...state, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
try { tab = localStorage.getItem(KEY + '-tab') || tab; } catch {}
const byId = new Map(EXERCISES.map(e => [e.id, e]));
const getEx = id => byId.get(id) || state.custom[id] || { id, name: 'Unknown exercise', p: [], s: [], how: [], img: [] };
const title = it => it.name || getEx(it.ex).name;
const images = ex => state.media[ex.id] ? [state.media[ex.id]] : ex.img.map(p => IMG + p);

// Save locally first, then send only the changed part to the cloud.
function save(path) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  cloud?.push(path);
  render();
}

function render() {
  if (!state.days[tab]) tab = 'push';
  $('#tabs').innerHTML = ['push','pull','legs'].map(k => `<button data-tab="${k}" class="${k === tab ? 'on' : ''}">${esc(state.days[k].name)}</button>`).join('');
  const day = state.days[tab], items = day.sections.flatMap(s => s.items);
  // Day summary counts the training sections only, not warm-up or stretches.
  const work = day.sections.filter(s => !/mobility|warm|stretch/i.test(s.name)).flatMap(s => s.items).map(i => getEx(i.ex));
  const p = new Set(work.flatMap(e => e.p)), s = new Set(work.flatMap(e => e.s).filter(m => !p.has(m)));
  const done = items.filter(i => state.done[i.u] === today()).length;
  $('#plan').innerHTML = `<section class="summary">${muscleMap(p, s)}<div>
      <p><b>${done} of ${items.length} done today</b></p><p>Main: ${esc([...p].join(', ')) || 'none yet'}</p>
      <p>Helpers: ${esc([...s].join(', ')) || 'none'}</p></div></section>` +
    day.sections.map((sec, i) => `<h2>${esc(sec.name)}</h2><div class="grid">` + sec.items.map(it => {
      const ex = getEx(it.ex), img = images(ex)[0], isDone = state.done[it.u] === today();
      return `<div class="item ${isDone ? 'done' : ''}"><input type="checkbox" data-done="${esc(it.u)}" ${isDone ? 'checked' : ''} aria-label="Done: ${esc(title(it))}">
        <button class="open" data-open="${esc(it.u)}">${img ? `<img class="thumb" loading="lazy" src="${esc(img)}" alt="">` : '<span class="thumb none">video</span>'}
        <span><b>${esc(title(it))}</b><small>${it.reps ? `<span class="reps">${esc(it.reps)}</span> · ` : ''}${esc(ex.p.join(', '))}</small>${it.note ? `<small>${esc(it.note)}</small>` : ''}</span></button></div>`;
    }).join('') + `</div><button class="add" data-add="${i}">+ Add to ${esc(sec.name)}</button>`).join('') +
    `<div class="row"><button id="addsec">+ New section</button><button id="untick">Clear today's ticks</button><button id="reset" class="danger">Reset this day</button></div>`;
}

const dlg = $('#dlg');
const head = t => `<div class="top"><h3>${esc(t)}</h3><button data-close aria-label="Close">✕</button></div>`;
const show = html => { dlg.innerHTML = html; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; };
const find = u => { for (const sec of state.days[tab].sections) { const i = sec.items.findIndex(x => x.u === u); if (i >= 0) return { sec, i, it: sec.items[i] }; } };

function detail(it, ex, preview) {
  const img = images(ex);
  show(head(it ? title(it) : ex.name) +
    (img.length ? `<div class="anim">${img.slice(0, 2).map(u => `<img src="${esc(u)}" alt="${esc(ex.name)}">`).join('')}</div>` : '<p>No picture for this one yet. Watch the video, or paste a GIF link below.</p>') +
    `<div class="row">${img.length > 1 ? '<button data-pause>Pause / play</button>' : ''}<a class="btn primary" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent((it ? title(it) : ex.name) + ' proper form')}">Watch video</a></div>` +
    muscleMap(new Set(ex.p), new Set(ex.s)) +
    `<p class="key"><span><i style="background:var(--hot)"></i>Main: ${esc(ex.p.join(', '))}</span><span><i style="background:var(--warm)"></i>Helpers: ${esc(ex.s.join(', ') || 'none')}</span></p>
    <ol>${ex.how.map(h => `<li>${esc(h)}</li>`).join('')}</ol>` +
    (it && !preview ? `<form data-edit="${esc(it.u)}"><div class="row">
      <label>Name<input name="name" value="${esc(title(it))}"></label><label>Sets x reps<input name="reps" value="${esc(it.reps)}" placeholder="3 x 12"></label></div>
      <div class="row"><label>Notes / weight used<input name="note" value="${esc(it.note)}" placeholder="e.g. 15 kg each side"></label></div>
      <div class="row"><label>Your own GIF or image link<input name="media" type="url" pattern="https://.*" value="${esc(state.media[ex.id])}" placeholder="https://..."></label></div>
      <div class="row"><button class="primary">Save</button><button type="button" data-move="-1">Move up</button><button type="button" data-move="1">Move down</button><button type="button" class="danger" data-del>Delete</button></div></form>` : ''));
}

function search(secIndex) {
  const opts = list => list.map(v => `<option>${esc(v)}</option>`).join('');
  show(head('Add exercise to ' + state.days[tab].sections[secIndex].name) +
    `<input id="q" type="search" placeholder="Search, e.g. cable curl" style="width:100%" autocomplete="off">
    <div class="row"><label>Muscle<select id="fm"><option value="">All</option>${opts(MUSCLES)}</select></label>
    <label>Equipment<select id="fe"><option value="">All</option>${opts([...new Set(EXERCISES.map(e => e.eq))].sort())}</select></label></div>
    <button id="own" data-sec="${secIndex}">+ Create my own exercise</button><div class="results" id="res"></div>`);
  const norm = s => s.toLowerCase().replace(/flies|flyes|flys/g, 'fly').replace(/dumbbell|\bdb\b/g, 'dumbbell').replace(/\bbb\b/g, 'barbell').replace(/[-]/g, ' ');
  const run = () => {
    const words = norm($('#q').value).split(/\s+/).filter(Boolean), m = $('#fm').value, eq = $('#fe').value;
    const hits = [...Object.values(state.custom), ...EXERCISES].filter(e => { const n = norm(e.name); return words.every(w => n.includes(w)) && (!m || e.p.includes(m)) && (!eq || e.eq === eq); });
    $('#res').innerHTML = `<small>${hits.length} found${hits.length > 60 ? ', showing 60. Type more to narrow.' : ''}</small>` + hits.slice(0, 60).map(e => {
      const img = images(e)[0];
      return `<div class="item"><button class="open" data-preview="${esc(e.id)}" data-sec="${secIndex}">${img ? `<img class="thumb" loading="lazy" src="${esc(img)}" alt="">` : '<span class="thumb none">video</span>'}<span><b>${esc(e.name)}</b><small>${esc(e.p.join(', '))} · ${esc(e.eq)}</small></span></button><button class="primary" data-pick="${esc(e.id)}" data-sec="${secIndex}">Add</button></div>`;
    }).join('');
  };
  dlg.querySelectorAll('#q,#fm,#fe').forEach(el => el.oninput = run);
  run();
}

function ownForm(sec) {
  show(head('My own exercise') + `<form data-own="${sec}"><label>Name<input name="name" required></label>
    <div class="row"><label>Main muscle<select name="muscle">${MUSCLES.map(m => `<option>${m}</option>`).join('')}</select></label></div>
    <label>GIF or image link (optional)<input name="media" type="url" pattern="https://.*"></label><div class="row"><button class="primary">Create and add</button></div></form>`);
}

function addItem(sec, ex) {
  state.days[tab].sections[sec].items.push({ u: uid(), ex, name: '', reps: '', note: '' });
  dlg.close(); save('days.' + tab);
}

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.tab) { tab = d.tab; try { localStorage.setItem(KEY + '-tab', tab); } catch {} render(); scrollTo(0, 0); }
  else if (d.open) { const { it } = find(d.open); detail(it, getEx(it.ex)); }
  else if (d.add) search(+d.add);
  else if (b.id === 'own') ownForm(d.sec);
  else if (d.pick) addItem(+d.sec, d.pick);
  else if (d.preview) { const sec = d.sec; detail(null, getEx(d.preview)); dlg.insertAdjacentHTML('beforeend', `<div class="row"><button class="primary" data-pick="${esc(d.preview)}" data-sec="${sec}">Add to plan</button><button data-add="${sec}">Back to search</button></div>`); }
  else if ('close' in d) dlg.close();
  else if ('pause' in d) $('.anim', dlg).classList.toggle('paused');
  else if ('del' in d || d.move) {
    const { sec, i, it } = find(b.closest('form').dataset.edit);
    if (d.move) { const j = i + +d.move; if (j < 0 || j >= sec.items.length) return; [sec.items[i], sec.items[j]] = [sec.items[j], sec.items[i]]; }
    else { if (!confirm(`Delete "${title(it)}" from this day?`)) return; sec.items.splice(i, 1); }
    dlg.close(); save('days.' + tab);
  }
  else if (b.id === 'addsec') { const n = prompt('Section name, e.g. Cardio'); if (n?.trim()) { state.days[tab].sections.push({ name: n.trim(), items: [] }); save('days.' + tab); } }
  else if (b.id === 'untick') { state.days[tab].sections.forEach(s => s.items.forEach(i => delete state.done[i.u])); save('done'); }
  else if (b.id === 'reset') { if (confirm('Put this day back to the original list? Your changes to it will be lost.')) { state.days[tab] = blank().days[tab]; save('days.' + tab); } }
  else if (b.id === 'auth') cloud ? cloud.toggle() : alert('Sync is not set up yet. Follow step 2 in README.md, then reload.');
});
document.addEventListener('change', e => {
  const u = e.target.dataset.done; if (!u) return;
  if (e.target.checked) state.done[u] = today(); else delete state.done[u];
  save('done');
});
document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, v = Object.fromEntries(new FormData(f));
  if (f.dataset.edit) {
    const { it } = find(f.dataset.edit);
    Object.assign(it, { name: v.name.trim(), reps: v.reps.trim(), note: v.note.trim() });
    if (v.media) state.media[it.ex] = v.media; else delete state.media[it.ex];
    save('media'); save('days.' + tab); dlg.close();
  } else if (f.dataset.own !== undefined) {
    const id = 'my_' + uid();
    state.custom[id] = { id, name: v.name.trim(), eq: 'other', p: [v.muscle], s: [], how: [], img: [] };
    if (v.media) state.media[id] = v.media;
    save('custom'); save('media'); addItem(+f.dataset.own, id);
  }
});

async function startCloud() {
  if (!window.FIREBASE_CONFIG) return;
  const status = t => $('#status').textContent = t;
  $('#auth').textContent = 'Sign in';
  try {
    const base = 'https://www.gstatic.com/firebasejs/13.5.1/firebase-';
    const [A, U, F] = await Promise.all(['app', 'auth', 'firestore'].map(n => import(base + n + '.js')));
    const app = A.initializeApp(FIREBASE_CONFIG), auth = U.getAuth(app);
    const db = F.initializeFirestore(app, { localCache: F.persistentLocalCache({ tabManager: F.persistentMultipleTabManager() }) });
    let ref = null, stop = null;
    const fail = err => status('Sync problem: ' + (err.code || err.message));
    const signIn = () => U.signInWithPopup(auth, new U.GoogleAuthProvider()).catch(fail);
    cloud = {
      toggle: () => auth.currentUser ? confirm('Sign out on this device?') && U.signOut(auth) : signIn(),
      push: path => {
        if (!ref) return;
        const value = path.split('.').reduce((o, k) => o[k], state);
        F.updateDoc(ref, new F.FieldPath(...path.split('.')), value).catch(fail);
      }
    };
    U.onAuthStateChanged(auth, user => {
      stop?.(); ref = null;
      $('#auth').textContent = user ? 'Sign out' : 'Sign in';
      status(user ? 'Connecting…' : 'Sign in to sync your phone and laptop.');
      if (!user) return;
      const r = F.doc(db, 'users', user.uid);
      stop = F.onSnapshot(r, { includeMetadataChanges: true }, snap => {
        if (snap.exists()) {
          ref = r;
          state = { ...blank(), ...structuredClone(snap.data()) };
          try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
          status(snap.metadata.hasPendingWrites || snap.metadata.fromCache ? 'Saved on this device. Will sync when online.' : 'Synced as ' + user.email);
          render();
        } else if (!snap.metadata.fromCache) {
          // First ever sign-in: upload this device's plan.
          ref = r; F.setDoc(r, state).catch(fail);
        }
      }, fail);
    });
  } catch (err) { status('Offline: changes stay on this device until you reload with internet.'); }
}

render();
startCloud();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js');
