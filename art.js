// Ink-and-wash illustrations drawn as SVG. All imagery is illustration,
// not archive material: shapes are generated from small primitives.
const ART = (() => {
  const C = {
    ink: '#2a2620', paper: '#f4ecd8', wash: '#e7d9b8', sky: '#efe4c9', dusk: '#e8c9a0',
    stone: '#dccaa3', stone2: '#cfbb90', stone3: '#c4ad80', brick: '#a5583f', roof: '#6f5a48',
    green: '#1d6b3c', grass: '#a3ad74', grass2: '#8f9c62', dirt: '#c9aa77', mud: '#8d7350',
    skin: '#ecd3b0', dark: '#4a3b30', coat2: '#5d4a3c', coat3: '#3b3f5c', white: '#fbf8ef',
    glass: '#b9c4b8', wood: '#9a6b43', wood2: '#7d5433', cloth: '#f6f1e3', gold: '#c99a3e',
    red: '#9b2b22', night: '#46506a',
  };
  let seed = 1, uid = 0;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const r = (a, b) => a + rnd() * (b - a);
  const pick = a => a[Math.floor(rnd() * a.length)];

  // ── primitives ──
  const ln = (x1, y1, x2, y2, w = 2, c = C.ink) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const rect = (x, y, w, h, fill, st = C.ink, sw = 2, ex = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${st}" stroke-width="${sw}" ${ex}/>`;
  const circ = (x, y, rr, fill, st = C.ink, sw = 2) => `<circle cx="${x}" cy="${y}" r="${rr}" fill="${fill}" stroke="${st}" stroke-width="${sw}"/>`;
  const ell = (x, y, rx, ry, fill, st = 'none', sw = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${st}" stroke-width="${sw}"/>`;
  const path = (d, fill = 'none', st = C.ink, sw = 2, ex = '') => `<path d="${d}" fill="${fill}" stroke="${st}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${ex}/>`;
  const txt = (x, y, s, size = 16, ex = '') => `<text x="${x}" y="${y}" font-family="Georgia, 'Times New Roman', serif" font-size="${size}" ${/fill=/.test(ex) ? '' : `fill="${C.ink}"`} text-anchor="middle" ${ex}>${s}</text>`;

  function svg(inner, label, sky = [C.sky, C.wash]) {
    const id = `sk${++uid}`;
    return `<svg viewBox="0 0 800 300" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient>
      <pattern id="h${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="${C.ink}" stroke-width="1" opacity=".18"/></pattern></defs>
      <rect width="800" height="300" fill="url(#${id})"/>${inner.replace(/HATCH/g, `url(#h${id})`)}
      <rect x="1" y="1" width="798" height="298" fill="none" stroke="${C.ink}" stroke-width="2"/></svg>`;
  }

  function buildings(base = 220, o = {}) {
    let x = o.x0 ?? -20, out = '';
    const x1 = o.x1 ?? 820;
    while (x < x1) {
      const w = r(90, 150), h = r(o.hmin || 110, o.hmax || 170), top = base - h, fill = pick([C.stone, C.stone2, C.stone3]);
      out += rect(x, top, w, h, fill) + rect(x - 3, top - 7, w + 6, 8, C.wash);
      if (rnd() < 0.6) out += path(`M${x} ${top - 7} L${x + w * 0.12} ${top - 24} L${x + w * 0.88} ${top - 24} L${x + w} ${top - 7}Z`, C.roof);
      const cols = Math.max(2, Math.floor(w / 34)), rows = Math.max(1, Math.floor((h - 60) / 36));
      const cw = (w - 20) / cols;
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
        const wx = x + 10 + i * cw + (cw - 14) / 2, wy = top + 14 + j * 36;
        out += rect(wx, wy, 14, 22, o.lit && rnd() < 0.5 ? '#f1cf7a' : C.glass, C.ink, 1.5) + ln(wx + 7, wy, wx + 7, wy + 22, 1) + ln(wx - 2, wy + 24, wx + 16, wy + 24, 2);
      }
      out += rect(x + w / 2 - 11, base - 36, 22, 36, C.dark, C.ink, 1.5);
      x += w;
    }
    return out;
  }
  const ground = (y, fill, h = 300) => rect(-5, y, 810, h - y + 5, fill, 'none', 0);
  const cobbles = (y0, y1) => { let o = ''; for (let y = y0 + 8; y < y1; y += 12) for (let x = (y % 24 ? 0 : 10); x < 800; x += 22) o += path(`M${x} ${y} q5 -4 10 0`, 'none', C.ink, 1, 'opacity=".25"'); return o; };
  const specks = (y0, y1, n = 90, c = C.mud) => { let o = ''; for (let i = 0; i < n; i++) o += ell(r(0, 800), r(y0, y1), r(1, 3), r(0.6, 1.6), c, 'none', 0).replace('/>', ' opacity=".45"/>'); return o; };
  const lamp = (x, y) => ln(x, y, x, y - 90, 3) + path(`M${x - 8} ${y - 100} L${x + 8} ${y - 100} L${x + 5} ${y - 88} L${x - 5} ${y - 88}Z`, '#f1d891') + path(`M${x - 9} ${y - 100} L${x} ${y - 108} L${x + 9} ${y - 100}`, C.ink) + ln(x - 6, y - 76, x + 6, y - 76, 2);
  const chimney = (x, base, h) => rect(x, base - h, 26, h, C.brick) + rect(x - 3, base - h - 6, 32, 8, C.brick) + [0, 1, 2].map(i => ell(x + 18 + i * 22, base - h - 22 - i * 16, 16 + i * 6, 10 + i * 3, '#d9cfbd', C.ink, 1).replace('/>', ' opacity=".8"/>')).join('');
  const smoke = (x, y) => [0, 1, 2, 3].map(i => ell(x + i * 26, y - i * 14, 18 + i * 7, 11 + i * 3, '#e9e2d3', C.ink, 1).replace('/>', ' opacity=".85"/>')).join('');
  const sign = (x, y, w, s, size = 15, fill = C.white) => rect(x - w / 2, y - size - 6, w, size + 12, fill, C.ink, 2) + txt(x, y, s, size, 'font-weight="700" letter-spacing="1"');
  const bunting = (x1, x2, y, cols = [C.white, C.green]) => { let o = path(`M${x1} ${y} Q${(x1 + x2) / 2} ${y + 18} ${x2} ${y}`, 'none', C.ink, 1.5); const n = Math.floor((x2 - x1) / 26); for (let i = 0; i < n; i++) { const x = x1 + 13 + i * 26, sag = 18 * (1 - Math.pow((x - (x1 + x2) / 2) / ((x2 - x1) / 2), 2)) * 0.5; o += path(`M${x - 10} ${y + sag} L${x + 10} ${y + sag} L${x} ${y + sag + 18}Z`, cols[i % cols.length], C.ink, 1.2); } return o; };
  const ballAt = (x, y, rr = 6, rag) => circ(x, y, rr, rag ? '#e1dacb' : C.white, C.ink, 1.6) + (rag ? ln(x - rr + 1, y - 1, x + rr - 1, y + 2, 1.2) : path(`M${x - rr * 0.6} ${y - rr * 0.3} L${x} ${y + rr * 0.5} L${x + rr * 0.6} ${y - rr * 0.3}`, 'none', C.ink, 1.2));
  const goal = (x, base, h = 64, w = 80, net) => (net ? path(`M${x} ${base - h} L${x + 14} ${base - h + 8} L${x + 14} ${base + 4} M${x + w} ${base - h} L${x + w + 14} ${base - h + 8} L${x + w + 14} ${base + 4} M${x + 14} ${base - h + 8} L${x + w + 14} ${base - h + 8}`, 'none', C.ink, 1) : '') + rect(x - 3, base - h, 6, h, C.white, C.ink, 1.5) + rect(x + w - 3, base - h, 6, h, C.white, C.ink, 1.5) + rect(x - 3, base - h - 3, w + 6, 6, C.white, C.ink, 1.5);
  const fence = (x1, x2, base, h = 40, gaps) => { let o = ln(x1, base - h * 0.7, x2, base - h * 0.7, 3, C.wood2) + ln(x1, base - h * 0.25, x2, base - h * 0.25, 3, C.wood2); for (let x = x1; x <= x2; x += 9) { if (gaps && rnd() < gaps) continue; o += path(`M${x} ${base} L${x} ${base - h + 4} L${x + 3} ${base - h} L${x + 6} ${base - h + 4} L${x + 6} ${base}Z`, rnd() < 0.5 ? C.wood : '#a87a50', C.ink, 1); } return o; };
  const tree = (x, base, bare) => path(`M${x} ${base} L${x} ${base - 70} M${x} ${base - 40} L${x - 22} ${base - 66} M${x} ${base - 52} L${x + 20} ${base - 80} M${x} ${base - 70} L${x - 8} ${base - 92}`, 'none', C.ink, 3) + (bare ? '' : ell(x, base - 82, 42, 30, C.grass2, C.ink, 1.5).replace('/>', ' opacity=".9"/>'));
  const rain = (n = 120) => { let o = ''; for (let i = 0; i < n; i++) { const x = r(0, 820), y = r(0, 300); o += ln(x, y, x - 6, y + 16, 1.2, '#55606a'); } return `<g opacity=".45">${o}</g>`; };
  const snow = (n = 90) => { let o = ''; for (let i = 0; i < n; i++) o += circ(r(0, 800), r(0, 300), r(1.2, 2.6), C.white, 'none', 0); return `<g opacity=".9">${o}</g>`; };
  const table = (x, y, w, h = 14) => rect(x, y, w, h, C.cloth, C.ink, 2) + path(`M${x} ${y + h} L${x + 8} ${y + h + 26} L${x + w - 8} ${y + h + 26} L${x + w} ${y + h}`, C.cloth, C.ink, 2) + ln(x + 18, y + h + 26, x + 18, y + h + 56, 4, C.wood2) + ln(x + w - 18, y + h + 26, x + w - 18, y + h + 56, 4, C.wood2);
  const mug = (x, y) => rect(x, y - 16, 11, 16, '#e8b94a', C.ink, 1.3) + rect(x, y - 19, 11, 4, C.white, C.ink, 1) + path(`M${x + 11} ${y - 13} q6 0 6 5 q0 5 -6 5`, 'none', C.ink, 1.3);
  const glass = (x, y) => path(`M${x - 4} ${y - 16} L${x + 4} ${y - 16} L${x + 2} ${y - 8} L${x} ${y - 7} L${x - 2} ${y - 8}Z`, '#d8b6c0', C.ink, 1.2) + ln(x, y - 7, x, y - 1, 1.2) + ln(x - 3, y, x + 3, y, 1.2);
  const paper = (x, y, w, h, rot = 0, lines = 6, fill = C.white) => { let o = `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">` + rect(x, y, w, h, fill, C.ink, 1.5); for (let i = 0; i < lines; i++) o += ln(x + 8, y + 12 + i * ((h - 18) / lines), x + w - 8 - (i % 3) * 10, y + 12 + i * ((h - 18) / lines), 1.2, '#7b705d'); return o + '</g>'; };
  const lampHang = (x, y, len = 50) => ln(x, 0, x, y - len + 40, 1.5) + path(`M${x - 22} ${y} L${x + 22} ${y} L${x + 10} ${y - 18} L${x - 10} ${y - 18}Z`, '#e9d394', C.ink, 1.6) + ell(x, y + 10, 70, 22, '#f6e2a6', 'none', 0).replace('/>', ' opacity=".35"/>');
  const chandelier = (x, y) => ln(x, 0, x, y - 20, 2) + path(`M${x - 50} ${y} Q${x} ${y + 26} ${x + 50} ${y}`, 'none', C.gold, 3) + [-50, -25, 0, 25, 50].map(d => ln(x + d, y + (d === 0 ? 13 : Math.abs(d) === 25 ? 9 : 0), x + d, y - 14 + (d === 0 ? 13 : Math.abs(d) === 25 ? 9 : 0), 3, C.white) + circ(x + d, y - 18 + (d === 0 ? 13 : Math.abs(d) === 25 ? 9 : 0), 3, '#f3c64e', 'none', 0)).join('') + ell(x, y + 20, 110, 40, '#f6e2a6', 'none', 0).replace('/>', ' opacity=".3"/>');
  const wallWindow = (x, y, w, h, scene = 'day') => rect(x, y, w, h, scene === 'night' ? C.night : scene === 'snow' ? '#c9d0d6' : '#cfdbe0', C.ink, 3) + ln(x + w / 2, y, x + w / 2, y + h, 3) + ln(x, y + h * 0.45, x + w, y + h * 0.45, 3) + rect(x - 8, y + h, w + 16, 8, C.wood, C.ink, 2) + path(`M${x - 14} ${y - 10} L${x + w + 14} ${y - 10}`, 'none', C.red, 6) + path(`M${x - 14} ${y - 10} L${x - 4} ${y + h + 4}`, 'none', C.red, 8) + path(`M${x + w + 14} ${y - 10} L${x + w + 4} ${y + h + 4}`, 'none', C.red, 8);
  const wallpaper = (h, c1 = '#d9c49b', c2 = '#cfb889') => { let o = rect(-5, -5, 810, h + 5, c1, 'none', 0); for (let x = 0; x < 800; x += 28) o += rect(x, 0, 14, h, c2, 'none', 0); return o + ln(0, h, 800, h, 4, C.wood2); };
  const floor = (y) => { let o = rect(-5, y, 810, 310 - y, C.wood, 'none', 0); for (let i = 0; i < 16; i++) o += ln(i * 60 - 100, 300, 400 + (i - 8) * 18, y, 1.2, C.wood2); return o; };
  const crowd = (x1, x2, base, n, o = {}) => { let out = ''; for (let i = 0; i < n; i++) { const x = x1 + (x2 - x1) * (i + r(0.1, 0.9)) / n; out += person(x, base + r(-3, 3), { s: o.s || 0.55, coat: pick([C.dark, C.coat2, C.coat3, '#6b4d3a']), hat: pick(['bowler', 'bowler', 'cap', 'top', 'none']), mustache: rnd() < 0.4 }); } return out; };

  // A figure; y is the ground line under the feet.
  function person(x, y, o = {}) {
    const s = o.s || 1, coat = o.coat || C.dark;
    let g = `<g transform="translate(${x} ${y}) scale(${o.flip ? -s : s} ${s})">`;
    g += ell(0, 1, 13, 3, C.ink, 'none', 0).replace('/>', ' opacity=".15"/>');
    if (o.skirt) g += path('M-6 -44 L6 -44 L16 0 L-16 0Z', coat, C.ink, 1.8) + path('M-6 -44 L6 -44 L8 -30 L-8 -30Z', o.bodice || coat, C.ink, 1.5);
    else {
      if (o.run) g += path('M0 -24 L-12 -10 L-14 0', 'none', o.legs || C.ink, 3.4) + path('M0 -24 L10 -14 L18 -18', 'none', o.legs || C.ink, 3.4);
      else if (o.kick) g += path('M0 -24 L-4 0', 'none', o.legs || C.ink, 3.4) + path('M0 -24 L16 -14', 'none', o.legs || C.ink, 3.4);
      else if (o.dig) g += path('M-2 -24 L-8 0', 'none', C.ink, 3.4) + path('M2 -24 L8 -12 L6 0', 'none', C.ink, 3.4);
      else g += ln(-3, -24, -5, 0, 3.4, o.legs || C.ink) + ln(3, -24, 5, 0, 3.4, o.legs || C.ink);
      if (o.shirt) g += path('M-8 -46 L0 -46 L0 -26 L-7 -26Z', o.shirt[0], C.ink, 1.5) + path('M0 -46 L8 -46 L7 -26 L0 -26Z', o.shirt[1], C.ink, 1.5) + rect(-7, -27, 14, 6, o.shorts || C.white, C.ink, 1.2);
      else if (o.apron) g += path('M-8 -46 L8 -46 L10 -22 L-10 -22Z', coat, C.ink, 1.8) + path('M-5 -38 L5 -38 L7 -14 L-7 -14Z', C.white, C.ink, 1.2);
      else g += path(`M-8 -46 L8 -46 L${o.long ? 11 : 10} ${o.long ? -14 : -22} L${o.long ? -11 : -10} ${o.long ? -14 : -22}Z`, coat, C.ink, 1.8) + ln(0, -46, 0, o.long ? -16 : -24, 1, '#00000033');
    }
    if (o.arms === 'up') g += path('M-7 -43 L-14 -56 L-15 -64', 'none', C.ink, 2.6) + path('M7 -43 L14 -56 L15 -64', 'none', C.ink, 2.6);
    else if (o.arms === 'wave') g += ln(-7, -43, -11, -25, 2.6) + path('M7 -43 L16 -52 L19 -62', 'none', C.ink, 2.6);
    else if (o.arms === 'raise') g += ln(-7, -43, -11, -25, 2.6) + path('M7 -43 L15 -50 L22 -50', 'none', C.ink, 2.6);
    else if (o.arms === 'hold') g += path('M-7 -43 L-4 -32 L6 -32', 'none', C.ink, 2.6) + path('M7 -43 L10 -32 L6 -32', 'none', C.ink, 2.6);
    else if (o.run) g += path('M-7 -43 L-15 -34', 'none', C.ink, 2.6) + path('M7 -43 L14 -52', 'none', C.ink, 2.6);
    else g += ln(-7, -43, -10, -25, 2.6) + ln(7, -43, 10, -25, 2.6);
    g += rect(-2, -50, 4, 5, C.skin, 'none', 0) + circ(0, -54, 7, C.skin, C.ink, 1.6);
    if (o.skirt) g += path('M-7 -56 Q0 -66 7 -56', o.hairc || C.dark, C.ink, 1.2) + circ(4, -61, 3.6, o.hairc || C.dark, C.ink, 1);
    if (o.hat === 'bowler') g += ln(-10, -57, 10, -57, 2.6) + path('M-6.5 -57 Q-6.5 -67 0 -67 Q6.5 -67 6.5 -57Z', C.ink, C.ink, 1);
    else if (o.hat === 'top') g += ln(-10, -58, 10, -58, 2.6) + rect(-6, -73, 12, 15, C.ink, C.ink, 1);
    else if (o.hat === 'cap') g += path('M-7 -56 Q0 -65 7 -56 L12 -55 L-7 -55Z', o.capc || C.green, C.ink, 1.3);
    else if (o.hat === 'boater') g += ln(-11, -58, 11, -58, 2.8, '#d8bf7e') + rect(-6.5, -64, 13, 6, '#e6cf8f', C.ink, 1) + ln(-6.5, -60, 6.5, -60, 1.6, C.green);
    else if (!o.skirt) g += path('M-7 -55 Q0 -64 7 -55', 'none', o.hairc || C.ink, 3);
    if (o.mustache) g += path('M-4.5 -50.5 Q-1 -48.5 0 -50 Q1 -48.5 4.5 -50.5', 'none', C.ink, 1.8);
    if (o.beard) g += path('M-6 -52 Q0 -40 6 -52', C.ink, C.ink, 1);
    if (o.prop === 'suitcase') g += rect(9, -26, 16, 12, C.wood2, C.ink, 1.5) + ln(14, -26, 20, -26, 1.5);
    if (o.prop === 'spade') g += ln(10, -40, 22, -2, 2.4, C.wood2) + path('M18 -8 L28 4 L22 8 L14 -2Z', '#9aa0a3', C.ink, 1.3);
    if (o.prop === 'plank') g += rect(-30, -38, 60, 6, '#b98a5c', C.ink, 1.3);
    if (o.prop === 'paper') g += rect(4, -38, 12, 15, C.white, C.ink, 1.2);
    if (o.prop === 'whistle') g += circ(10, -32, 2.5, '#c0c4c6', C.ink, 1);
    if (o.prop === 'cane') g += ln(11, -26, 14, 0, 2, C.wood2);
    return g + '</g>';
  }

  // Bust portrait for a person card.
  function portrait(p = {}) {
    const coat = p.coat || C.dark;
    let g = `<svg viewBox="0 0 120 120" role="img" aria-label="${p.label || ''}" xmlns="http://www.w3.org/2000/svg">`;
    g += circ(60, 60, 58, p.bg || '#e6d6b0', C.ink, 2);
    g += `<clipPath id="pc${++uid}"><circle cx="60" cy="60" r="57"/></clipPath><g clip-path="url(#pc${uid})">`;
    g += path('M14 124 Q16 86 46 80 L74 80 Q104 86 106 124Z', p.apron ? C.white : coat, C.ink, 2);
    if (p.apron) g += path('M30 124 Q32 94 46 86 L74 86 Q88 94 90 124', 'none', C.ink, 1.5) + path('M38 92 L46 82 M82 92 L74 82', 'none', C.ink, 1.5);
    else g += path('M46 80 L60 104 L74 80', C.white, C.ink, 1.6) + path('M46 80 L54 112 M74 80 L66 112', 'none', C.ink, 1.6);
    if (p.tie === 'bow') g += path('M52 86 L60 90 L52 94Z M68 86 L60 90 L68 94Z', C.ink, C.ink, 1);
    else if (p.tie) g += path('M58 84 L62 84 L63 100 L60 104 L57 100Z', p.tie, C.ink, 1);
    if (p.shirt) g += path('M14 124 Q16 86 46 80 L60 80 L60 124Z', p.shirt[0], C.ink, 2) + path('M60 80 L74 80 Q104 86 106 124 L60 124Z', p.shirt[1], C.ink, 2) + path('M50 80 Q60 90 70 80', 'none', C.ink, 2);
    g += rect(53, 66, 14, 16, C.skin, 'none', 0);
    g += ell(60, 50, 21, 25, C.skin, C.ink, 2);
    g += ell(39, 52, 3.5, 6, C.skin, C.ink, 1.5) + ell(81, 52, 3.5, 6, C.skin, C.ink, 1.5);
    const hair = p.hair || C.dark;
    if (p.bald) g += path('M40 44 Q40 30 46 28 M80 44 Q80 30 74 28', 'none', hair, 4);
    else if (p.young) g += path('M39 46 Q38 22 60 22 Q84 22 81 46 Q76 32 60 32 Q50 32 39 46Z', hair, C.ink, 1.5);
    else g += path('M39 44 Q40 24 60 24 Q80 24 81 44 Q74 30 58 31 L50 38 Q44 36 39 44Z', hair, C.ink, 1.5);
    g += circ(52, 50, 2, C.ink, 'none', 0) + circ(68, 50, 2, C.ink, 'none', 0) + path('M48 44 L55 43 M65 43 L72 44', 'none', C.ink, 2);
    g += path('M60 50 L58 60 L62 60', 'none', C.ink, 1.5);
    if (p.glasses) g += circ(52, 50, 6, 'none', C.ink, 1.5) + circ(68, 50, 6, 'none', C.ink, 1.5) + ln(58, 50, 62, 50, 1.5);
    if (p.mustache) g += path('M48 66 Q54 61 60 64 Q66 61 72 66 Q66 66 60 66 Q54 66 48 66Z', hair, C.ink, 1.2);
    else g += path('M54 67 Q60 70 66 67', 'none', C.ink, 1.6);
    if (p.beard) g += path('M40 56 Q42 84 60 86 Q78 84 80 56 Q74 72 60 72 Q46 72 40 56Z', hair, C.ink, 1.2);
    if (p.hat === 'bowler') g += path('M30 32 Q60 24 90 32', 'none', C.ink, 4) + path('M40 31 Q40 6 60 6 Q80 6 80 31Z', C.ink, C.ink, 1);
    if (p.hat === 'top') g += path('M30 30 Q60 24 90 30', 'none', C.ink, 4) + rect(42, 0, 36, 28, C.ink, C.ink, 1) + rect(42, 20, 36, 4, p.band || '#5a5a5a', 'none', 0);
    if (p.hat === 'cap') g += path('M38 34 Q40 14 60 14 Q80 14 82 34Z', p.capc || C.green, C.ink, 1.5) + path('M70 32 L94 36 L80 38Z', p.capc || C.green, C.ink, 1.5);
    if (p.hat === 'baker') g += path('M38 34 Q30 10 46 12 Q50 0 62 6 Q74 0 78 12 Q92 10 82 34Z', C.white, C.ink, 1.6);
    return g + '</g></svg>';
  }

  // ── compositions ──
  const S = {};
  S.cover1899 = () => { seed = 11; return buildings(205, { hmin: 120, hmax: 175 }) + chimney(600, 205, 150) + ground(205, C.dirt) + specks(212, 300, 120) + sign(400, 190, 120, 'STURZA') + lamp(120, 250)
    + rect(660, 250, 18, 12, C.coat3) + rect(728, 250, 18, 12, C.coat2)
    + person(250, 268, { run: 1, coat: C.white, hat: 'cap' }) + person(330, 272, { kick: 1, coat: '#e6e0cf', hat: 'cap', capc: C.dark }) + ballAt(372, 252, 7, 1) + person(470, 266, { run: 1, flip: 1, coat: C.coat2 }) + person(700, 262, { arms: 'up', coat: C.dark, hat: 'cap', capc: C.wood2 }) + person(160, 262, { arms: 'wave', coat: '#6b4d3a', s: 0.9 }); };
  S.grund = () => { seed = 3; return rect(-5, -5, 810, 130, C.brick, 'none', 0) + (() => { let o = ''; for (let y = 0; y < 125; y += 12) { o += ln(0, y, 800, y, 1, '#5e2f22'); for (let x = (y / 12) % 2 ? 0 : 18; x < 800; x += 36) o += ln(x, y, x, y + 12, 1, '#5e2f22'); } return `<g opacity=".5">${o}</g>`; })() + sign(400, 60, 170, 'STURZA', 22, C.cloth)
    + rect(40, 28, 70, 50, C.glass) + rect(690, 28, 70, 50, C.glass) + ground(125, C.dirt) + specks(130, 300, 150)
    + rect(690, 210, 22, 14, C.coat3) + rect(690, 272, 22, 14, C.coat2) + person(740, 262, { arms: 'up', hat: 'cap', capc: C.wood2 })
    + person(200, 250, { run: 1, coat: C.white, hat: 'cap' }) + person(330, 262, { kick: 1, coat: '#e6e0cf', hat: 'cap', capc: C.dark }) + ballAt(372, 240, 7, 1)
    + person(500, 240, { run: 1, flip: 1, coat: C.coat2 }) + person(560, 280, { run: 1, coat: '#6b4d3a', hat: 'cap', capc: C.ink }) + person(110, 288, { arms: 'wave', coat: C.dark, s: 1.05 }) + person(620, 215, { s: 0.85, coat: C.coat3, arms: 'raise' }); };
  S.gabrovitz = () => { seed = 5; return rect(-5, -5, 810, 60, C.roof, 'none', 0) + [100, 300, 500, 700].map(x => ln(x, 0, x, 200, 6, C.dark)).join('') + path('M0 60 L800 60', 'none', C.ink, 3)
    + rect(-5, 200, 810, 100, '#b8a888', 'none', 0) + ln(0, 200, 800, 200, 3)
    + rect(20, 120, 330, 70, C.dark) + rect(250, 90, 100, 100, C.coat2) + rect(268, 104, 30, 26, C.glass) + rect(40, 100, 30, 22, C.dark) + smoke(30, 80) + [70, 140, 210, 300].map(x => circ(x, 192, 22, C.dark, C.ink, 2) + circ(x, 192, 6, C.gold, C.ink, 1)).join('') + rect(0, 140, 20, 30, C.red) + rect(360, 125, 200, 65, '#6a7a5a') + [380, 420, 460, 500].map(x => rect(x, 135, 26, 22, C.glass, C.ink, 1.5)).join('') + circ(400, 192, 16, C.dark) + circ(530, 192, 16, C.dark)
    + sign(660, 40, 220, 'BUDAPEST', 18, C.cloth)
    + person(600, 268, { hat: 'bowler', coat: C.coat3, prop: 'suitcase', mustache: 1, s: 1.3, long: 1 }) + person(700, 270, { arms: 'wave', coat: '#6b4d3a', s: 1.25, flip: 1 }) + crowd(420, 560, 262, 5, { s: 0.8 }); };
  S.patrons = () => { seed = 8; return buildings(215, { hmin: 140, hmax: 190 }) + rect(80, 125, 260, 90, '#c98d5a') + sign(210, 112, 200, 'PÉKSÉG', 18, C.cloth) + rect(100, 145, 90, 60, C.glass) + rect(230, 145, 50, 70, C.dark) + path('M300 128 q20 -20 30 0 q-6 14 -15 6 q-9 8 -15 -6', '#d9a35b', C.ink, 2)
    + ground(215, '#b8a888') + cobbles(215, 300) + lamp(420, 260) + person(170, 270, { apron: 1, coat: C.white, mustache: 1, s: 1.35, arms: 'hold' }) + person(560, 272, { hat: 'top', coat: C.ink, long: 1, mustache: 1, s: 1.35, prop: 'cane' }) + person(660, 270, { hat: 'cap', coat: C.coat2, s: 1.15, arms: 'raise', flip: 1 }); };
  S.signatures = () => { seed = 9; return wallpaper(190) + wallWindow(80, 40, 120, 110, 'day') + rect(560, 40, 160, 100, '#cbb487') + txt(640, 80, 'GUTGESELL', 15, 'font-weight="700"') + txt(640, 104, 'VENDÉGLŐ', 13) + lampHang(400, 70) + floor(190)
    + person(250, 250, { coat: C.coat3, hat: 'none', mustache: 1, s: 1.3 }) + person(330, 252, { coat: C.dark, s: 1.3, mustache: 1, hairc: '#8a8a8a' }) + person(480, 252, { coat: C.coat2, s: 1.3, flip: 1 }) + person(555, 250, { coat: '#6b4d3a', s: 1.3, flip: 1, hat: 'bowler' })
    + table(220, 205, 380) + paper(355, 186, 70, 26, -4, 4) + ln(398, 196, 420, 172, 2.2) + mug(250, 205) + mug(560, 205) + glass(300, 205); };
  S.founding = () => { seed = 12; return wallpaper(170, '#d6c69e', '#cdbb90') + bunting(60, 740, 30) + rect(300, 50, 200, 90, C.cloth) + txt(400, 90, 'FERENCVÁROSI', 17, 'font-weight="700"') + txt(400, 116, 'TORNA CLUB', 17, 'font-weight="700"') + rect(372, 124, 28, 10, C.white, C.ink, 1) + rect(400, 124, 28, 10, C.green, C.ink, 1) + floor(170)
    + rect(350, 175, 100, 50, C.wood) + person(400, 180, { coat: C.ink, mustache: 1, arms: 'raise', s: 1.2 })
    + crowd(40, 340, 300, 7, { s: 1.0 }) + crowd(460, 780, 300, 7, { s: 1.0 }); };
  S.recruit = () => { seed = 14; return buildings(210, { hmin: 130, hmax: 180 }) + rect(300, 110, 150, 90, C.white) + txt(375, 140, 'TAGTOBORZÁS', 16, 'font-weight="700"') + txt(375, 165, 'F. T. C.', 18) + rect(347, 176, 28, 10, C.white, C.ink, 1) + rect(375, 176, 28, 10, C.green, C.ink, 1)
    + ground(210, '#b8a888') + cobbles(210, 300) + lamp(560, 250) + person(330, 262, { hat: 'cap', coat: C.white, arms: 'raise', prop: 'paper', s: 1.2 }) + crowd(400, 780, 280, 9, { s: 0.95 }) + crowd(20, 260, 290, 5, { s: 1.0 }); };
  S.sprint = () => { seed = 15; return rect(-5, -5, 810, 150, '#dfe5df', 'none', 0) + crowd(0, 800, 120, 22, { s: 0.6 }) + fence(0, 800, 140, 26) + ground(140, '#b9744f') + [175, 210, 245, 280].map(y => ln(0, y, 800, y, 2, C.white)).join('')
    + ln(640, 140, 640, 300, 4, C.white) + ln(620, 150, 620, 300, 1.5) + ln(660, 150, 660, 300, 1.5) + ln(620, 172, 660, 172, 2, C.red)
    + person(560, 172, { run: 1, coat: C.white, shirt: [C.white, C.white], s: 0.95 }) + person(520, 207, { run: 1, shirt: [C.green, C.white], s: 0.95 }) + person(480, 242, { run: 1, shirt: [C.coat3, C.coat3], s: 1.0 }) + person(500, 278, { run: 1, shirt: [C.red, C.white], s: 1.0 }) + person(700, 250, { hat: 'bowler', coat: C.ink, arms: 'raise', prop: 'whistle' }); };
  S.documents = () => { seed = 16; return wallpaper(150, '#cbd2c5', '#c0c9ba') + wallWindow(520, 20, 200, 110, 'day') + path('M560 118 L560 92 Q620 50 680 92 L680 118Z', '#d4c49a', C.ink, 1.5) + ell(620, 62, 14, 10, '#9aa6a2', C.ink, 1.5) + rect(-5, 150, 810, 160, C.wood2, 'none', 0)
    + paper(80, 170, 220, 120, -4, 8) + paper(330, 160, 200, 130, 3, 8, '#fffdf3') + txt(430, 190, 'ALAPSZABÁLY', 15, 'font-weight="700"') + circ(470, 262, 20, 'none', C.red, 3) + txt(470, 267, 'FTC', 11, `fill="${C.red}"`)
    + rect(600, 200, 40, 34, C.ink) + path('M610 200 L606 170 L612 170 Z', '#eee', C.ink, 1.2) + rect(680, 220, 50, 20, C.wood) + rect(696, 190, 18, 30, C.dark); };
  S.build = () => { seed = 17; return rect(-5, -5, 810, 140, '#e7dcc0', 'none', 0) + buildings(140, { hmin: 50, hmax: 90 }) + chimney(90, 140, 90) + ground(140, C.dirt) + specks(145, 300, 160)
    + fence(420, 800, 170, 40, 0.15) + path('M60 300 Q160 220 300 230 Q380 236 420 300Z', '#a88b5c', C.ink, 2) + sign(110, 200, 170, 'SOROKSÁRI ÚT', 13)
    + person(170, 280, { dig: 1, coat: C.white, hat: 'cap', prop: 'spade' }) + person(260, 288, { dig: 1, coat: C.coat2, prop: 'spade', flip: 1 }) + person(340, 270, { dig: 1, coat: '#6b4d3a', hat: 'cap', capc: C.ink, prop: 'spade' })
    + person(520, 250, { coat: C.coat3, prop: 'plank', mustache: 1, s: 1.1 }) + rect(600, 200, 120, 60, '#b9a27a') + txt(660, 236, 'ÖLTÖZŐ', 13, 'font-weight="700"') + person(640, 278, { hat: 'bowler', coat: C.ink, long: 1, prop: 'paper', s: 1.1 })
    + path('M380 290 L420 270 L450 270 L440 292Z', C.wood, C.ink, 1.5) + circ(388, 292, 8, C.dark); };
  S.nomatch = () => { seed = 18; return ground(0, '#b9bfc2', 160) + ground(160, '#8f9c62') + specks(165, 300, 60, '#5b6a3c') + fence(0, 800, 170, 40) + rect(40, 176, 160, 26, C.wood) + rect(600, 176, 160, 26, C.wood)
    + goal(330, 250, 70, 140, 1) + tree(90, 170, 1) + tree(720, 170, 1) + ballAt(420, 270, 7) + rain(150); };
  S.dinner = () => { seed = 19; return wallpaper(170, '#c6a879', '#bb9c6c') + wallWindow(620, 34, 120, 110, 'snow') + snow(0) + lampHang(240, 64) + lampHang(480, 64) + floor(170)
    + crowd(120, 600, 222, 7, { s: 1.15 }) + table(100, 210, 520) + [140, 210, 290, 360, 440, 520, 590].map((x, i) => i % 2 ? glass(x, 210) : mug(x, 210)).join('') + ell(360, 202, 38, 7, C.white, C.ink, 1.2) + path('M330 200 Q360 186 390 200', '#c48850', C.ink, 1.2)
    + rect(660, 230, 90, 26, '#cfd7dc') + path('M670 250 q8 -10 16 0 M700 250 q8 -10 16 0', 'none', C.ink, 2) + txt(705, 280, 'korcsolya', 12, 'font-style="italic"'); };

  // Act II
  S.cover1900 = () => S.derby();
  S.ball = () => { seed = 21; return wallpaper(170, '#d8c29a', '#ceb68a') + chandelier(400, 60) + chandelier(150, 50) + chandelier(650, 50) + floor(170)
    + [[180, 270, '#b56b7a'], [330, 262, '#5f7f9e'], [500, 268, '#c8a24c'], [640, 262, C.green]].map(([x, y, c], i) => person(x - 14, y, { skirt: 1, coat: c, s: 1.2, arms: 'raise', flip: i % 2 }) + person(x + 14, y, { coat: C.ink, s: 1.25, long: 1, mustache: i % 2, arms: 'raise', flip: !(i % 2) })).join('')
    + paper(700, 190, 70, 96, 8, 7, '#fffaf0') + txt(735, 212, 'TÁNCREND', 10, 'font-weight="700" transform="rotate(8 735 212)"') + rect(30, 130, 90, 50, C.wood2) + [40, 60, 80, 100].map(x => ln(x, 132, x - 4, 178, 1.5, C.gold)).join(''); };
  S.firstmatch = () => { seed = 22; return rect(-5, -5, 810, 120, '#dfe3d8', 'none', 0) + buildings(110, { hmin: 30, hmax: 70 }) + crowd(0, 800, 128, 26, { s: 0.55 }) + fence(0, 800, 132, 24) + ground(132, C.grass) + specks(140, 300, 80, '#6d7a45') + goal(20, 230, 60, 90) + goal(690, 230, 60, 90)
    + person(220, 270, { run: 1, shirt: [C.white, C.green] }) + person(320, 250, { kick: 1, shirt: [C.white, C.green] }) + ballAt(352, 226, 7) + person(410, 262, { run: 1, flip: 1, shirt: [C.coat3, C.coat3] }) + person(500, 230, { run: 1, flip: 1, shirt: [C.coat3, C.coat3] }) + person(600, 280, { run: 1, shirt: [C.white, C.green] }) + person(740, 226, { arms: 'up', shirt: [C.dark, C.dark] }); };
  S.firstxi = () => { seed = 23; return rect(-5, -5, 810, 310, '#8a6a4b', 'none', 0) + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => ln(0, i * 40, 800, i * 40 + 20, 1.2, '#74563b')).join('')
    + paper(60, 40, 260, 220, -5, 11, '#f3ead2') + paper(360, 30, 200, 240, 4, 13, '#efe3c6') + paper(590, 70, 170, 160, -2, 8, '#f6eedc') + txt(460, 70, '1913. V. 19.', 15, 'font-weight="700" transform="rotate(4 460 70)"')
    + circ(470, 180, 52, 'rgba(220,235,240,.35)', C.ink, 6) + ln(508, 216, 580, 280, 12, C.wood2) + rect(110, 200, 140, 18, 'rgba(240,200,80,.45)', 'none', 0); };
  S.rough = () => { seed = 24; return rect(-5, -5, 810, 310, '#6f8a7b', 'none', 0) + paper(70, 30, 300, 240, -3, 12) + paper(430, 30, 300, 240, 3, 12, '#fffaf0') + txt(220, 70, '„DURVA JÁTÉK!”', 20, 'font-weight="700" transform="rotate(-3 220 70)"') + txt(580, 70, '„SZÉP MÉRKŐZÉS”', 20, 'font-weight="700" transform="rotate(3 580 70)"') + txt(400, 170, '?', 80, `font-weight="700" fill="${C.white}" stroke="${C.ink}" stroke-width="3"`); };
  S.thompson = () => { seed = 25; return rect(-5, -5, 810, 140, '#e3e6da', 'none', 0) + crowd(0, 800, 128, 24, { s: 0.55 }) + fence(0, 800, 132, 24) + ground(132, C.grass) + specks(140, 300, 70, '#6d7a45') + goal(680, 230, 60, 90)
    + person(330, 278, { shirt: [C.white, C.green], s: 1.4, arms: 'raise' }) + person(410, 278, { hat: 'bowler', coat: C.coat3, mustache: 1, s: 1.4, arms: 'raise', flip: 1 }) + person(200, 270, { shirt: [C.white, C.green], s: 1.2 }) + paper(520, 170, 110, 80, 6, 5, '#fffaf0') + txt(575, 196, 'MEGHÍVÓ', 12, 'font-weight="700" transform="rotate(6 575 196)"')
    + [[60, 230], [120, 250], [740, 280]].map(([x, y]) => ell(x, y, 8, 11, pick(['#e6b84c', '#b56b7a', '#7fa3c2'])).replace('/>', ` stroke="${C.ink}" stroke-width="1.3"/>`)).join(''); };
  S.piarist = () => { seed = 26; return rect(-5, -5, 810, 140, '#e1e6df', 'none', 0) + buildings(132, { hmin: 50, hmax: 90 }) + fence(0, 800, 150, 28) + ground(150, C.grass) + specks(155, 300, 60, '#6d7a45') + goal(40, 240, 56, 80)
    + person(250, 262, { run: 1, shirt: [C.white, C.white], hat: 'cap', capc: C.coat3, s: 0.95 }) + person(320, 246, { kick: 1, shirt: [C.white, C.white], hat: 'cap', capc: C.coat3, s: 0.95 }) + ballAt(350, 226, 6) + person(420, 270, { run: 1, flip: 1, shirt: [C.red, C.red], s: 0.95 }) + person(170, 240, { run: 1, flip: 1, shirt: [C.red, C.red], s: 0.95 })
    + person(520, 280, { coat: C.ink, hat: 'cap', prop: 'whistle', arms: 'raise', s: 1.2 }) + person(680, 284, { hat: 'bowler', coat: C.coat2, mustache: 1, prop: 'paper', s: 1.3, flip: 1 }) + person(740, 286, { hat: 'top', coat: C.ink, s: 1.3, flip: 1 }); };
  S.obuda = () => { seed = 27; return rect(-5, -5, 810, 130, '#cfd3d4', 'none', 0) + crowd(0, 800, 120, 26, { s: 0.55 }) + fence(0, 800, 126, 24, 0.1) + ground(126, C.mud) + specks(130, 300, 140, '#5a4733') + goal(700, 220, 56, 80)
    + person(400, 270, { coat: C.ink, hat: 'cap', arms: 'up', prop: 'whistle', s: 1.25 }) + person(320, 266, { shirt: [C.white, C.green], arms: 'raise', s: 1.15 }) + person(260, 280, { shirt: [C.white, C.green], arms: 'up', s: 1.15 }) + person(480, 264, { shirt: [C.coat3, C.coat3], arms: 'raise', flip: 1, s: 1.15 }) + person(550, 282, { shirt: [C.coat3, C.coat3], arms: 'up', flip: 1, s: 1.15 })
    + crowd(80, 200, 220, 3, { s: 0.9 }) + crowd(600, 760, 230, 4, { s: 0.9 }) + rect(40, 30, 90, 40, C.cloth) + txt(85, 58, '2 : 1', 22, 'font-weight="700"'); };
  S.tournament = () => { seed = 28; return rect(-5, -5, 810, 130, '#e0dccb', 'none', 0) + [80, 170, 260, 350, 440, 530, 620, 710].map((x, i) => ln(x, 120, x, 50, 2) + path(`M${x} 50 L${x + 34} 58 L${x} 66Z`, [C.green, C.red, C.coat3, C.gold, C.white, C.dark, '#7fa3c2', C.wood][i], C.ink, 1.2)).join('') + ground(120, C.grass) + specks(125, 300, 60, '#6d7a45') + fence(0, 800, 140, 20)
    + goal(160, 250, 44, 60) + goal(500, 250, 44, 60) + person(260, 280, { run: 1, shirt: [C.green, C.white] }) + person(330, 266, { run: 1, flip: 1, shirt: [C.white, C.white], hat: 'cap', capc: C.ink }) + ballAt(296, 250, 6)
    + rect(620, 190, 140, 70, C.white) + path('M620 190 Q690 160 760 190', C.white, C.ink, 2) + path('M676 206 h28 v-12 h12 v12 h28', 'none', C.red, 0) + rect(682, 206, 24, 24, 'none', C.white, 0) + path('M690 212 h8 v-8 h8 v8 h8 v8 h-8 v8 h-8 v-8 h-8z', C.red, 'none', 0) + circ(640, 266, 14, C.dark) + circ(740, 266, 14, C.dark) + path('M600 230 L560 236 L540 270', 'none', C.ink, 3) + ell(520, 250, 30, 18, '#7d5a3c', C.ink, 1.5) + path('M540 238 l14 -24 l8 4 l-10 22', '#7d5a3c', C.ink, 1.5); };
  S.federation = () => { seed = 29; return wallpaper(170, '#c9b991', '#bdac83') + wallWindow(80, 34, 110, 100, 'snow') + snow(0) + lampHang(420, 66) + floor(170)
    + crowd(220, 640, 214, 6, { s: 1.2 }) + table(200, 200, 460) + paper(260, 178, 120, 30, -3, 3) + txt(320, 196, 'SZÖVETSÉG', 11, 'font-weight="700" transform="rotate(-3 320 196)"') + ballAt(470, 192, 10) + paper(520, 182, 90, 26, 4, 3) + mug(620, 200); };
  S.derby = () => { seed = 30; return rect(-5, -5, 810, 130, '#d9dee2', 'none', 0) + buildings(118, { hmin: 40, hmax: 80 }) + crowd(0, 800, 132, 28, { s: 0.55 }) + fence(0, 800, 138, 24) + ground(138, '#c2c7b2') + specks(140, 300, 100, C.white) + goal(20, 236, 60, 90, 1) + goal(690, 236, 60, 90, 1)
    + person(230, 276, { run: 1, shirt: [C.white, C.green] }) + person(560, 250, { kick: 1, shirt: [C.white, C.green] }) + ballAt(620, 222, 7) + person(470, 270, { run: 1, flip: 1, shirt: ['#8a8f96', C.white] }) + person(380, 240, { run: 1, shirt: ['#8a8f96', C.white], flip: 1 }) + person(740, 232, { arms: 'up', shirt: [C.dark, C.dark] }) + snow(70)
    + rect(330, 20, 140, 54, C.ink) + txt(400, 56, 'FTC – UFC', 24, `font-weight="700" fill="${C.white}"`); };


  // ── F.T.C. seal: a period-style round club stamp drawn for the game (not the club's crest) ──
  function emblem(label = 'F.T.C.') {
    const id = `em${++uid}`;
    return `<svg viewBox="0 0 120 120" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">
      <defs><path id="${id}r" d="M60 104 A44 44 0 1 1 60.01 104"/></defs>
      <circle cx="60" cy="60" r="57" fill="${C.paper}" stroke="${C.green}" stroke-width="3"/>
      <circle cx="60" cy="60" r="33" fill="none" stroke="${C.green}" stroke-width="1.6"/>
      <text font-family="Georgia, serif" font-size="10" font-weight="700" letter-spacing="0.6" fill="${C.green}"><textPath href="#${id}r" startOffset="50%" text-anchor="middle" textLength="262" lengthAdjust="spacing">· FERENCVÁROSI TORNA CLUB · BUDAPEST ·</textPath></text>
      <text x="60" y="58" font-family="Georgia, serif" font-size="19" font-weight="700" fill="${C.ink}" text-anchor="middle">F·T·C</text>
      <rect x="44" y="64" width="16" height="6" fill="${C.white}" stroke="${C.ink}" stroke-width="1"/><rect x="60" y="64" width="16" height="6" fill="${C.green}" stroke="${C.ink}" stroke-width="1"/>
      <text x="60" y="84" font-family="Georgia, serif" font-size="11" font-weight="700" fill="${C.green}" text-anchor="middle" letter-spacing="1">1899</text>
</svg>`;
  }
  const seal = (x, y, s = 1) => `<g transform="translate(${x - 60 * s} ${y - 60 * s}) scale(${s})">${emblem().replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>`;

  // ── keepsakes: small drawn objects shown with "what really happened" ──
  function card(inner, label, bg = '#8a6a4b') {
    return `<svg viewBox="0 0 400 240" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="240" fill="${bg}"/>${inner}<rect x="1" y="1" width="398" height="238" fill="none" stroke="${C.ink}" stroke-width="2"/></svg>`;
  }
  const lines = (x, y, w, n, gap = 14, c = '#8a7d66') => Array.from({ length: n }, (_, i) => ln(x, y + i * gap, x + w - (i % 3) * 18, y + i * gap, 1.2, c)).join('');
  const dots = (x, y, w) => ln(x, y, x + w, y, 1.4, '#8a7d66').replace('/>', ' stroke-dasharray="2 4"/>');
  const K = {};
  K.grund = () => ell(200, 214, 80, 12, 'rgba(0,0,0,.2)') + circ(200, 130, 74, '#e4dccb', C.ink, 3)
    + path('M140 92 Q200 140 262 104 M132 150 Q200 120 268 160 M170 64 Q190 130 168 198 M232 66 Q214 130 236 198', 'none', '#6b5f4b', 2.5)
    + path('M196 56 q-6 -18 8 -26 q10 -6 14 6', 'none', C.ink, 2.5) + txt(330, 40, 'rongylabda', 16, `font-style="italic" fill="${C.paper}"`);
  K.founding = () => rect(70, 26, 260, 190, C.white, C.ink, 1.5) + seal(200, 100, 1.05) + txt(200, 186, 'megalakult', 13, 'font-style="italic"') + txt(200, 204, '1899. május 3.', 15, 'font-weight="700"');
  K.recruit = () => rect(110, 16, 180, 210, '#fbf6e6', C.ink, 1.5) + txt(200, 50, 'TAGTOBORZÁS', 18, 'font-weight="700"') + txt(200, 72, 'F. T. C.', 15) + ln(130, 84, 270, 84, 2)
    + ['Mester utca', 'Soroksári út', 'Ráday utca', 'Bakáts tér', 'Lónyay utca'].map((s, i) => txt(200, 108 + i * 22, s, 13, 'font-style="italic"')).join('')
    + rect(176, 208, 24, 9, C.white, C.ink, 1) + rect(200, 208, 24, 9, C.green, C.ink, 1) + circ(122, 28, 4, C.red) + circ(278, 28, 4, C.red);
  K.build = () => rect(30, 20, 340, 200, '#e9e2cf', C.ink, 1.5) + rect(70, 50, 230, 140, '#c9d0a8', C.ink, 2) + ln(185, 50, 185, 190, 1.5, C.white) + circ(185, 120, 20, 'none', C.white, 1.5)
    + rect(66, 100, 6, 40, C.white, C.ink, 1) + rect(298, 100, 6, 40, C.white, C.ink, 1) + rect(60, 40, 250, 160, 'none', C.wood2, 3).replace('/>', ' stroke-dasharray="6 4"/>')
    + rect(318, 60, 40, 34, '#d9c49b', C.ink, 1.5) + txt(338, 108, 'öltöző', 11, 'font-style="italic"') + rect(318, 130, 40, 28, '#cfd7dc', C.ink, 1.5) + txt(338, 172, 'zuhany', 11, 'font-style="italic"')
    + txt(185, 214, 'SOROKSÁRI ÚT', 12, 'font-weight="700" letter-spacing="2"') + txt(46, 120, 'kerítés', 10, 'font-style="italic" transform="rotate(-90 46 120)"');
  K.documents = () => paper(60, 26, 170, 196, -4, 0, '#fffdf3') + txt(144, 70, 'A', 12, 'transform="rotate(-4 144 70)"') + txt(144, 96, 'FERENCVÁROSI', 13, 'font-weight="700" transform="rotate(-4 144 96)"') + txt(144, 114, 'TORNA CLUB', 13, 'font-weight="700" transform="rotate(-4 144 114)"') + txt(144, 140, 'ALAPSZABÁLYAI', 12, 'transform="rotate(-4 144 140)"')
    + `<g opacity=".85" transform="rotate(8 300 130)">${seal(300, 130, 0.95).replace(/#1d6b3c/g, '#9b2b22')}</g>`;
  K.ball = () => `<g transform="rotate(-4 200 120)">` + rect(120, 14, 160, 212, '#fffaf0', C.ink, 1.5) + rect(128, 22, 144, 196, 'none', C.gold, 1.5) + txt(200, 52, 'F. T. C.', 14, 'font-weight="700"') + txt(200, 74, 'TÁNCREND', 17, 'font-weight="700" letter-spacing="2"') + txt(200, 92, '1900. január 27.', 11, 'font-style="italic"')
    + ['keringő', 'csárdás', 'polka', 'négyes', 'keringő'].map((s, i) => txt(160, 118 + i * 19, s, 11, 'text-anchor="start" font-style="italic"').replace('text-anchor="middle"', '') + dots(208, 115 + i * 19, 52)).join('') + '</g>'
    + path('M280 40 q30 6 40 40', 'none', C.green, 3) + circ(322, 84, 5, C.green);
  K.thompson = () => rect(70, 20, 260, 200, '#fffaf0', C.ink, 1.5) + rect(80, 30, 240, 180, 'none', C.green, 3) + rect(86, 36, 228, 168, 'none', C.gold, 1)
    + path('M90 40 q20 0 20 20 M310 40 q-20 0 -20 20 M90 200 q20 0 20 -20 M310 200 q-20 0 -20 -20', 'none', C.green, 2)
    + txt(200, 82, 'MEGHÍVÓ', 24, 'font-weight="700" letter-spacing="3"') + txt(200, 108, 'labdarúgó-mérkőzésre', 13, 'font-style="italic"') + txt(200, 142, '1900. április 15.', 14, 'font-weight="700"') + txt(200, 162, 'húsvétvasárnap', 12, 'font-style="italic"') + txt(200, 188, 'F. T. C.', 13);
  K.tournament = () => rect(90, 10, 220, 220, '#f3ead2', C.ink, 1.5) + txt(200, 36, 'SPORT-VILÁG', 15, 'font-weight="700" letter-spacing="1"') + ln(104, 44, 296, 44, 2)
    + [0, 1, 2, 3].map(i => dots(110, 64 + i * 16, 180)).join('') + rect(104, 128, 192, 22, 'rgba(240,200,80,.45)', 'none', 0) + txt(200, 144, 'F. T. C. ...... zöld-fehér', 13, 'font-weight="700"')
    + [0, 1, 2, 3].map(i => dots(110, 168 + i * 16, 180)).join('');
  K.federation = () => rect(60, 14, 280, 212, '#fffdf6', C.ink, 1.5) + seal(110, 62, 0.62) + txt(240, 52, 'FERENCVÁROSI', 15, 'font-weight="700" letter-spacing="1"') + txt(240, 72, 'TORNA CLUB', 15, 'font-weight="700" letter-spacing="1"') + txt(240, 90, 'Budapest, IX.', 11, 'font-style="italic"')
    + ln(74, 112, 326, 112, 1.5, C.green) + lines(84, 136, 232, 6, 14);
  K.derby = () => rect(80, 30, 240, 150, '#2f3a33', C.wood2, 8) + txt(200, 78, 'FTC – UFC', 24, `font-weight="700" fill="${C.white}"`) + txt(200, 128, '2 : 1', 40, `font-weight="700" fill="${C.white}"`) + txt(200, 162, '1900. XII. 23.', 13, `fill="${C.white}"`)
    + ln(120, 180, 100, 228, 6, C.wood2) + ln(280, 180, 300, 228, 6, C.wood2);
  K.firstmatch = () => rect(110, 20, 180, 200, '#f3ead2', C.ink, 1.5) + txt(200, 46, 'Football.', 15, 'font-weight="700" font-style="italic"') + lines(126, 66, 148, 9, 14) + path('M120 60 h-14 v130 h14', 'none', C.red, 2) + txt(84, 128, '9 sor', 13, `font-style="italic" fill="${C.paper}"`);

  return {
    scene: (id, label) => (S[id] ? svg(S[id](), label, id === 'nomatch' ? ['#aab2b8', '#c4c9cb'] : id === 'derby' || id === 'cover1900' ? ['#cfd6db', '#e6e9e8'] : undefined) : ''),
    portrait,
    emblem,
    has: id => !!K[id],
    keepsake: (id, label) => (K[id] ? card(K[id](), label, id === 'grund' ? '#8a6a4b' : id === 'derby' ? '#c2c7b2' : '#8a6a4b') : ''),
  };
})();
