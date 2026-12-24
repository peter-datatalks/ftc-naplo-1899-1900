#!/usr/bin/env node
// Merges quiz-parts/<YEAR>.json into quiz.js and checks every question.
// Usage: node tools/build-quiz.js        (from the game folder)
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const partsDir = path.join(root, 'quiz-parts');

// Load the acts the way the page does, to know which scene ids exist.
const ctx = { window: {}, console };
vm.createContext(ctx);
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/src="(content[^"?]*\.js)/g)].map(m => m[1]);
for (const f of scripts) {
  const src = fs.readFileSync(path.join(root, f), 'utf8').replace(/^const (ACTS|UI|SLIDES|RANKS)\b/gm, 'var $1');
  vm.runInContext(src, ctx, { filename: f });
}
const ACTS = ctx.ACTS;
const sceneIds = new Map(ACTS.map(a => [a.year, new Set(a.scenes.map(s => s.id))]));

const errors = [], warnings = [];
const bi = (o, where, max) => {
  for (const l of ['hu', 'en']) {
    const v = o && o[l];
    if (typeof v !== 'string' || !v.trim()) errors.push(`${where}.${l} missing`);
    else if (max && v.length > max) warnings.push(`${where}.${l} is ${v.length} chars (limit ${max})`);
  }
};

const all = [];
const files = fs.readdirSync(partsDir).filter(f => /^\d{4}\.json$/.test(f)).sort();
for (const f of files) {
  const year = +f.slice(0, 4);
  let list;
  try { list = JSON.parse(fs.readFileSync(path.join(partsDir, f), 'utf8')); } catch (e) { errors.push(`${f}: ${e.message}`); continue; }
  if (!Array.isArray(list)) { errors.push(`${f}: not an array`); continue; }
  if (!sceneIds.has(year)) errors.push(`${f}: no act for ${year}`);
  list.forEach((q, i) => {
    const w = `${year}#${i + 1}`;
    if (q.year !== year) errors.push(`${w}: year ${q.year} in ${f}`);
    if (!sceneIds.get(year)?.has(q.scene)) errors.push(`${w}: unknown scene "${q.scene}"`);
    bi(q.q, `${w}.q`, 140); bi(q.a, `${w}.a`, 60); bi(q.why, `${w}.why`, 200);
    if (!Array.isArray(q.wrong) || q.wrong.length !== 3) errors.push(`${w}: needs 3 wrong answers`);
    else q.wrong.forEach((o, k) => bi(o, `${w}.wrong${k + 1}`, 60));
    for (const l of ['hu', 'en']) {
      const opts = [q.a, ...(q.wrong || [])].map(o => (o && o[l] || '').trim().toLowerCase());
      if (new Set(opts).size !== opts.length) errors.push(`${w}: duplicate ${l} answers`);
    }
    all.push({ year: q.year, scene: q.scene, q: q.q, a: q.a, wrong: q.wrong, why: q.why });
  });
}
const covered = new Set(all.map(q => q.year));
for (const a of ACTS) if (!covered.has(a.year)) warnings.push(`no questions for ${a.year}`);

warnings.forEach(w => console.log('warn ', w));
if (errors.length) { errors.forEach(e => console.log('ERROR', e)); process.exit(1); }

const out = `// Final-exam question pool, built by tools/build-quiz.js from quiz-parts/*.json.
// Every question restates a fact from that year's act (scene: the scene that states it).
// The right answer is \`a\`; the game shuffles it among \`wrong\`.
const QUIZ = ${JSON.stringify(all, null, 1)};
`;
fs.writeFileSync(path.join(root, 'quiz.js'), out);
console.log(`OK: ${all.length} questions from ${files.length} years written to quiz.js`);
