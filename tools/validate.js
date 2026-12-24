// Checks one or more year files: node tools/validate.js 1901 [1902 ...]
// Loads the game's content in a sandbox and reports schema problems.
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const years = process.argv.slice(2);
const ctx = { console };
vm.createContext(ctx);
const load = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8') + '\n;this.ACTS = typeof ACTS !== "undefined" ? ACTS : this.ACTS; this.SCENES = typeof SCENES !== "undefined" ? SCENES : this.SCENES;', ctx, { filename: f });
['art.js', 'content.js', 'content-1900.js'].forEach(load);
const base = ctx.ACTS.length;
const ARTS = ['grund', 'gabrovitz', 'patrons', 'signatures', 'founding', 'recruit', 'sprint', 'documents', 'build', 'nomatch', 'dinner', 'ball', 'firstmatch', 'firstxi', 'rough', 'thompson', 'piarist', 'obuda', 'tournament', 'federation', 'derby', 'cover1899', 'cover1900'];
const PLAYS = ['steps', 'match', 'detective'];
let errors = 0, warns = 0;
const err = (w, m) => { errors++; console.log(`  ✗ ${w}: ${m}`); };
const warn = (w, m) => { warns++; console.log(`  ! ${w}: ${m}`); };
const bil = (o, w, k) => { if (!o || typeof o !== 'object' || typeof o.hu !== 'string' || typeof o.en !== 'string' || !o.hu.trim() || !o.en.trim()) err(w, `${k} must be {hu, en} non-empty strings`); };
const bilArr = (o, w, k) => { if (!o || !Array.isArray(o.hu) || !Array.isArray(o.en) || !o.hu.length || o.hu.length !== o.en.length) err(w, `${k} must be {hu:[...], en:[...]} of equal length`); };
const allIds = new Set(ctx.ACTS.flatMap(a => a.scenes.map(s => s.id)));
const img = (src, w, k) => {
  if (typeof src !== 'string' || !/^photos\/\d{4}\/[\w.-]+\.(jpg|jpeg|png)$/.test(src)) return err(w, `${k}.src must look like photos/1901/name.jpg`);
  if (!fs.existsSync(path.join(root, src))) err(w, `${k}.src file missing: ${src}`);
};
for (const y of years) {
  const f = `content-${y}.js`;
  console.log(`${f}`);
  if (!fs.existsSync(path.join(root, f))) { err(f, 'file not found'); continue; }
  const before = ctx.ACTS.length;
  try { load(f); } catch (e) { err(f, 'does not run: ' + e.message); continue; }
  const act = ctx.ACTS.slice(before).find(a => String(a.year) === String(y));
  if (!act) { err(f, `no act with year ${y} was pushed to ACTS`); continue; }
  const W = `act ${y}`;
  if (act.id !== String(y)) err(W, `id must be '${y}'`);
  bil(act.num, W, 'num'); bil(act.title, W, 'title'); bil(act.blurb, W, 'blurb');
  if (!ARTS.includes(act.cover)) err(W, `cover must be an art key (drawn fallback): ${ARTS.join(', ')}`);
  if (act.coverPhoto) { img(act.coverPhoto.src, W, 'coverPhoto'); bil(act.coverPhoto.caption, W, 'coverPhoto.caption'); }
  if (!act.start || ['members', 'funds', 'goodwill'].some(k => typeof act.start[k] !== 'number')) err(W, 'start needs members, funds, goodwill numbers');
  if (!act.end) err(W, 'end missing'); else { bil(act.end.title, W, 'end.title'); bil(act.end.lead, W, 'end.lead'); if (act.end.facts) bilArr(act.end.facts, W, 'end.facts'); else warn(W, 'end.facts (season summary) missing'); }
  const n = act.scenes.length;
  if (n < 5 || n > 8) warn(W, `${n} scenes (aim for 6)`);
  let photos = 0, clips = 0, matches = 0;
  for (const sc of act.scenes) {
    const S = `${y}/${sc.id}`;
    if (!/^y\d{4}-[a-z0-9-]+$/.test(sc.id || '')) err(S, `id must look like y${y}-short-name`);
    if (allIds.has(sc.id)) err(S, 'duplicate id'); allIds.add(sc.id);
    bil(sc.alt, S, 'alt'); bil(sc.date, S, 'date'); bil(sc.title, S, 'title'); bilArr(sc.body, S, 'body'); bil(sc.card, S, 'card');
    if (!ARTS.includes(sc.art)) err(S, `art must be one of: ${ARTS.join(', ')}`);
    if (sc.photo) { photos++; img(sc.photo.src, S, 'photo'); bil(sc.photo.caption, S, 'photo.caption'); }
    if (sc.clip) { clips++; img(sc.clip.src, S, 'clip'); bil(sc.clip.alt, S, 'clip.alt'); }
    const p = sc.play || {};
    if (!PLAYS.includes(p.type)) err(S, `play.type must be one of ${PLAYS.join(', ')}`);
    if (p.type === 'steps') {
      if (!Array.isArray(p.steps) || !p.steps.length) err(S, 'steps missing');
      (p.steps || []).forEach((st, i) => {
        if (st.prompt) bil(st.prompt, S, `steps[${i}].prompt`);
        if (st.head) { if (typeof st.head.name !== 'string') err(S, 'head.name'); bil(st.head.role, S, 'head.role'); bil(st.head.desc, S, 'head.desc'); }
        if (!Array.isArray(st.options) || st.options.length < 2) err(S, `steps[${i}] needs 2+ options`);
        (st.options || []).forEach((o, j) => { bil(o.label, S, `steps[${i}].options[${j}].label`); bil(o.reply, S, `steps[${i}].options[${j}].reply`); if (o.eff && Object.keys(o.eff).some(k => !['members', 'funds', 'goodwill'].includes(k))) err(S, 'eff keys: members, funds, goodwill'); });
        if (st.options && st.options.every(o => o.retry)) err(S, `steps[${i}]: every option is retry – nobody can continue`);
      });
    }
    if (p.type === 'match') {
      matches++;
      if (typeof p.opp !== 'string' || typeof p.short !== 'string' || p.short.length > 5) err(S, 'match needs opp and short (≤5 chars)');
      if (!/^#[0-9a-f]{6}$/i.test(p.oppColor || '')) err(S, 'oppColor must be #rrggbb');
      if (!(p.oppSpeed >= 1.3 && p.oppSpeed <= 2.0)) err(S, 'oppSpeed must be 1.3–2.0');
    }
    if (p.type === 'detective') {
      if (!Array.isArray(p.items) || !p.items.length) err(S, 'detective needs items');
      (p.items || []).forEach((it, i) => { if (typeof it.printed !== 'string' || typeof it.fixed !== 'string') err(S, `items[${i}] printed/fixed`); bil(it.clue, S, `items[${i}].clue`); if (!(it.options || []).some(o => o.ok)) err(S, `items[${i}] needs one ok option`); (it.options || []).forEach((o, j) => bil(o.label, S, `items[${i}].options[${j}].label`)); });
    }
    if (!sc.reveal) err(S, 'reveal missing'); else {
      bil(sc.reveal.text, S, 'reveal.text');
      if (!Array.isArray(sc.reveal.sources) || !sc.reveal.sources.length) err(S, 'reveal.sources missing');
      (sc.reveal.sources || []).forEach(s => { if (!s || !s.label) err(S, 'source needs a label'); if (s && s.url && !/^https?:\/\//.test(s.url)) err(S, 'bad source url'); });
    }
  }
  if (matches > 2) warn(W, `${matches} matches – keep to 1–2`);
  console.log(`  ${n} scenes, ${photos} photos, ${clips} clippings, ${matches} matches`);
}
console.log(errors ? `\n${errors} error(s), ${warns} warning(s)` : `\nOK (${warns} warning(s))`);
process.exit(errors ? 1 : 0);
