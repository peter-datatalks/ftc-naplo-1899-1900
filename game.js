(() => {
  'use strict';

  const SAVE_KEY = 'ftc1899-save-v1';
  const LANG_KEY = 'ftc1899-lang';
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage unavailable */ } },
  };
  let lang = store.get(LANG_KEY) === 'en' ? 'en' : 'hu';
  let S = load() || fresh();
  let view = 'title';
  let cleanup = null;
  let Q = null; // the final quiz in progress

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const t = o => (o == null ? '' : typeof o === 'string' ? o : (o[lang] ?? o.hu));
  const T = o => esc(t(o));
  const u = k => UI[lang][k] ?? UI.hu[k] ?? k;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const bi = (hu, en) => ({ hu, en });
  // Bends a shot from the attacking half toward the goal centre, so a touch near goal is usually on target.
  const assist = (nx, ny, bx, by, gx, gy, from, share = 0.6) => {
    if (bx < from) return [nx, ny];
    const dx = gx - bx, dy = gy - by, d = Math.hypot(dx, dy) || 1;
    let ax = nx * (1 - share) + dx / d * share, ay = ny * (1 - share) + dy / d * share;
    const m = Math.hypot(ax, ay) || 1; return [ax / m, ay / m];
  };
  const TOTAL = ACTS.reduce((n, a) => n + a.scenes.length, 0);
  // Title strings follow whichever years are loaded.
  for (const L of Object.values(UI)) for (const k of ['gameTitle', 'intro']) if (L[k]) L[k] = L[k].replace('{from}', ACTS[0].year).replace('{to}', ACTS[ACTS.length - 1].year).replace('{n}', ACTS.length);
  document.title = `${UI.hu.gameTitle} – ${UI.hu.subtitle}`;
  const act = () => ACTS[S.act] || ACTS[0];
  const scenes = () => act().scenes;

  function fresh(cards = []) { return { act: 0, scene: 0, members: 0, funds: 0, goodwill: 0, cards, done: null }; }
  function save() { store.set(SAVE_KEY, JSON.stringify(S)); }
  function load() {
    try {
      const s = JSON.parse(store.get(SAVE_KEY));
      if (!s || typeof s.scene !== 'number') return null;
      if (typeof s.act !== 'number') s.act = 0; // saves from the one-act version
      if (!Array.isArray(s.cards)) s.cards = [];
      return s;
    } catch { return null; }
  }
  const inProgress = i => S.act === i && (S.scene > 0 || S.done) && S.scene < ACTS[i].scenes.length;
  const finished = i => S.act === i && S.scene >= ACTS[i].scenes.length;

  function startAct(i) {
    const cards = S.cards || [];
    if (i === 0) S = fresh(cards);
    else {
      const carry = finished(i - 1);
      const base = carry ? { members: S.members, funds: S.funds, goodwill: S.goodwill } : ACTS[i].start;
      S = { ...fresh(cards), act: i, ...base };
    }
    save(); go('scene');
  }

  // ── Header ────────────────────────────────────────────────
  function renderHeader() {
    $('#brand').innerHTML = `<span class="brand-seal" aria-hidden="true">${ART.emblem('')}</span> ${esc(u('gameTitle'))}`;
    $('#langBtn').textContent = u('lang');
    const ab = $('#archiveBtn');
    ab.textContent = `${u('archive')} · ${S.cards.length}/${TOTAL}`;
    ab.hidden = view === 'title';
    renderStats();
  }

  function renderStats(changed) {
    const el = $('#stats');
    if (view === 'title' || view === 'quiz') { el.innerHTML = ''; return; }
    const rows = [['members', S.members, ''], ['funds', S.funds, ` ${u('korona')}`], ['goodwill', S.goodwill, '']];
    el.innerHTML = rows.map(([k, v, suf]) => {
      const d = changed && changed[k];
      return `<div class="stat ${d ? 'bump' : ''}"><span class="k">${esc(u(k))}</span><span class="v">${v}${esc(suf)}</span>${d ? `<span class="delta ${d > 0 ? 'pos' : 'neg'}">${d > 0 ? '+' : ''}${d}</span>` : ''}</div>`;
    }).join('');
  }

  function apply(eff) {
    const ch = {};
    for (const k of ['members', 'funds', 'goodwill']) {
      const d = (eff && eff[k]) || 0;
      if (d) { const before = S[k]; S[k] = Math.max(0, S[k] + d); ch[k] = S[k] - before; }
    }
    renderStats(ch);
  }

  // ── Views ─────────────────────────────────────────────────
  function go(v) { view = v; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); }

  function render() {
    if (cleanup) { cleanup(); cleanup = null; }
    document.documentElement.lang = lang;
    document.title = `${u('gameTitle')} – ${u('subtitle')}`;
    renderHeader();
    if (view === 'title') renderTitle();
    else if (view === 'end') renderEnd();
    else if (view === 'quiz' && Q) renderQuiz();
    else if (view === 'quiz') { view = 'title'; renderTitle(); }
    else renderScene();
  }

  const plate = (id, alt, cls = '') => `<figure class="plate ${cls}">${ART.scene(id, esc(t(alt)))}<figcaption>${esc(u('illustration'))}</figcaption></figure>`;
  // A photo from the diary PDFs, with its caption and credit; drawn art is the fallback.
  const photo = (p, cls = '') => `<figure class="plate photo ${cls}"><img src="${esc(p.src)}" alt="${T(p.alt || p.caption)}" loading="lazy" decoding="async"><figcaption>${T(p.caption)} <span class="credit">${esc(u('photoCredit'))}</span></figcaption></figure>`;
  const scenePlate = (sc, cls = '') => sc.photo ? photo(sc.photo, cls) : plate(sc.art || sc.id, sc.alt, cls);
  const actPlate = (a, cls = '') => a.coverPhoto ? photo(a.coverPhoto, cls) : plate(a.cover, a.title, cls);
  const gapNote = (a, b) => {
    if (!b || b.year <= a.year + 1) return '';
    const from = a.year + 1, to = b.year - 1, yrs = from === to ? `${from}` : `${from}–${to}`;
    return `<p class="gap-note">${esc(u('gapNote').replace('{years}', yrs))}</p>`;
  };
  const nextLabel = (e, n) => e.next ? T(e.next) : `${esc(u('onTo'))} ${T(n.num)} – ${n.year} →`;

  // ── Title-page slideshow of the diary's best-known photos ──
  const slideAct = sl => ACTS.findIndex(a => a.year === sl.year);
  function slideshowHTML() {
    if (typeof SLIDES === 'undefined' || !SLIDES.length) return '';
    return `
      <section class="slides" aria-roledescription="carousel" aria-label="${esc(u('slidesLabel'))}" tabindex="0">
        <h2 class="slides-h">${esc(u('slidesH'))}</h2>
        <div class="slides-frame">
          ${SLIDES.map((sl, i) => `
          <figure class="slide${i === 0 ? ' on' : ''}" role="group" aria-roledescription="slide" aria-label="${i + 1} / ${SLIDES.length}"${i === 0 ? '' : ' aria-hidden="true"'}>
            <div class="slide-img"><img src="${esc(sl.src)}" alt="${T(sl.alt)}" ${i < 2 ? '' : 'loading="lazy" '}decoding="async"></div>
            <figcaption>
              <span class="slide-year">${sl.year}</span>
              <span class="slide-text">${T(sl.caption)}</span>
              <span class="slide-foot"><span class="credit">${esc(u('photoCredit'))}</span>${slideAct(sl) >= 0 ? `<button class="linkish" type="button" data-slide-act="${slideAct(sl)}" tabindex="${i === 0 ? 0 : -1}">${esc(u('slidePlayYear'))}</button>` : ''}</span>
            </figcaption>
          </figure>`).join('')}
          <button class="slide-nav prev" type="button" aria-label="${esc(u('slidePrev'))}">‹</button>
          <button class="slide-nav next" type="button" aria-label="${esc(u('slideNext'))}">›</button>
        </div>
        <div class="slide-ctrl">
          <button class="slide-pause" type="button" aria-label="${esc(u('slidePause'))}">❚❚</button>
          <div class="slide-dots">${SLIDES.map((sl, i) => `<button type="button" class="dot${i === 0 ? ' on' : ''}" data-dot="${i}" aria-label="${esc(u('slideGo').replace('{n}', i + 1))} · ${sl.year}"${i === 0 ? ' aria-current="true"' : ''}></button>`).join('')}</div>
        </div>
      </section>`;
  }

  // Wires the slideshow: autoplay (off when reduced motion is set), pause on hover/focus, arrow keys, swipe.
  function initSlideshow() {
    const root = $('.slides');
    if (!root) return () => {};
    const slides = $$('.slide', root), dots = $$('.dot', root), pauseBtn = $('.slide-pause', root);
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let i = 0, timer = null, paused = reduce, hold = false;
    const show = n => {
      i = (n + slides.length) % slides.length;
      slides.forEach((el, k) => {
        el.classList.toggle('on', k === i);
        if (k === i) el.removeAttribute('aria-hidden'); else el.setAttribute('aria-hidden', 'true');
        $$('button', el).forEach(b => { b.tabIndex = k === i ? 0 : -1; });
      });
      dots.forEach((d, k) => { d.classList.toggle('on', k === i); if (k === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
      const nxt = slides[(i + 1) % slides.length].querySelector('img');
      if (nxt) nxt.loading = 'eager';
    };
    const tick = () => { clearInterval(timer); timer = null; if (!paused && !hold) timer = setInterval(() => show(i + 1), 6000); };
    const setPaused = p => {
      paused = p;
      pauseBtn.textContent = p ? '▶' : '❚❚';
      pauseBtn.setAttribute('aria-label', u(p ? 'slidePlay' : 'slidePause'));
      root.setAttribute('aria-live', p ? 'polite' : 'off');
      tick();
    };
    $('.prev', root).onclick = () => { show(i - 1); tick(); };
    $('.next', root).onclick = () => { show(i + 1); tick(); };
    dots.forEach(d => { d.onclick = () => { show(+d.dataset.dot); tick(); }; });
    pauseBtn.onclick = () => setPaused(!paused);
    $$('[data-slide-act]', root).forEach(b => { b.onclick = () => startAct(+b.dataset.slideAct); });
    root.onkeydown = e => {
      if (e.key === 'ArrowLeft') { show(i - 1); tick(); e.preventDefault(); }
      else if (e.key === 'ArrowRight') { show(i + 1); tick(); e.preventDefault(); }
    };
    const holdOn = () => { hold = true; tick(); }, holdOff = () => { hold = false; tick(); };
    root.addEventListener('mouseenter', holdOn);
    root.addEventListener('mouseleave', holdOff);
    root.addEventListener('focusin', holdOn);
    root.addEventListener('focusout', e => { if (!root.contains(e.relatedTarget)) holdOff(); });
    let x0 = null;
    const frame = $('.slides-frame', root);
    frame.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    frame.addEventListener('touchend', e => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { show(i + (dx < 0 ? 1 : -1)); tick(); }
    });
    setPaused(paused);
    return () => clearInterval(timer);
  }

  function renderTitle() {
    $('#page').innerHTML = `
      <section class="cover">
        <div class="cover-seal">${ART.emblem(esc(u('sealAlt')))}</div>
        <div class="cover-kicker">${esc(u('kicker'))}</div>
        <h1>${esc(u('gameTitle'))}</h1>
        <div class="cover-sub">${esc(u('subtitle'))}</div>
        <div class="ribbon" aria-hidden="true"><i></i><i></i></div>
        <p class="cover-intro">${esc(u('intro'))}</p>
        ${slideshowHTML()}
        <h2 class="acts-h">${esc(u('chooseAct'))}</h2>
        <div class="acts">${ACTS.map((a, i) => `${i > 0 && a.year > ACTS[i - 1].year + 1 ? `<div class="act-gap">${gapNote(ACTS[i - 1], a)}</div>` : ''}
          <article class="act-card">
            ${actPlate(a, 'small')}
            <div class="act-body">
              <div class="act-num">${T(a.num)} · ${a.year}</div>
              <h3>${T(a.title)}</h3>
              <p>${T(a.blurb)}</p>
              <div class="row">
                ${inProgress(i)
                  ? `<button class="btn" data-cont="${i}" type="button">${esc(u('continue'))} · ${S.scene + 1}/${a.scenes.length}</button><button class="btn ghost small" data-start="${i}" type="button">${esc(u('restartAct'))}</button>`
                  : `<button class="btn" data-start="${i}" type="button">${esc(u('play'))}</button>`}
              </div>
            </div>
          </article>`).join('')}
        </div>
        ${quizCardHTML()}
        <p class="fine">${esc(u('disclaimer'))}</p>
      </section>`;
    $$('[data-start]').forEach(b => b.onclick = () => startAct(+b.dataset.start));
    const qs = $('#quizStart'); if (qs) qs.onclick = startQuiz;
    $$('[data-cont]').forEach(b => b.onclick = () => go('scene'));
    cleanup = initSlideshow();
  }

  function renderScene() {
    const sc = scenes()[S.scene];
    $('#page').innerHTML = `
      <article class="entry">
        <div class="pageno">${T(act().num)} · ${S.scene + 1} / ${scenes().length}</div>
        ${scenePlate(sc)}
        <div class="date">${T(sc.date)}</div>
        <h2>${T(sc.title)}</h2>
        <div class="body">${t(sc.body).map(p => `<p>${esc(p)}</p>`).join('')}</div>
        <div id="play" class="play"></div>
        <div id="after"></div>
      </article>`;
    if (S.done) { $('#play').remove(); showAfter(false); return; }
    cleanup = PLAY[sc.play.type](sc.play, $('#play'), (reply, eff) => {
      if (S.done) return;
      S.done = { reply, revealed: false };
      apply(eff);
      save();
      showAfter(true);
    }) || null;
  }

  function showAfter(scroll) {
    const sc = scenes()[S.scene];
    const a = $('#after');
    const last = S.scene === scenes().length - 1;
    a.innerHTML = `
      <p class="reply">${T(S.done.reply)}</p>
      ${S.done.revealed ? `
        <aside class="reveal">
          <div class="reveal-kicker">${esc(u('reveal'))}</div>
          <div class="clip">
            ${sc.clip ? `<figure class="keepsake facsimile"><img src="${esc(sc.clip.src)}" alt="${T(sc.clip.alt)}" loading="lazy"><figcaption>${esc(u('clipping'))}</figcaption></figure>` : ART.has(sc.id) ? `<figure class="keepsake">${ART.keepsake(sc.id, esc(`${u('illustration')}: ${t(sc.card)}`))}<figcaption>${esc(u('illustration'))}</figcaption></figure>` : ''}
            <h3>${T(sc.card)}</h3>
            <p>${T(sc.reveal.text)}</p>
            ${sourcesHTML(sc.reveal.sources)}
          </div>
          <div class="stamp-note">✦ ${esc(u('cardAdded'))}: <b>${T(sc.card)}</b></div>
        </aside>
        <div class="row"><button class="btn" id="nextBtn" type="button">${esc(last ? u('finishAct') : u('next'))}</button></div>`
      : `<div class="row"><button class="btn" id="revBtn" type="button">${esc(u('reveal'))}</button></div>`}`;
    if (!S.done.revealed) {
      $('#revBtn').onclick = () => {
        S.done.revealed = true;
        if (!S.cards.includes(sc.id)) S.cards.push(sc.id);
        save(); renderHeader(); showAfter(false);
        $('.reveal').scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      if (scroll) a.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
      $('#nextBtn').onclick = () => {
        S.scene++; S.done = null; save();
        go(S.scene >= scenes().length ? 'end' : 'scene');
      };
    }
  }

  function sourcesHTML(srcs) {
    return `<div class="sources"><span class="sources-k">${esc(u('sources'))}:</span> ${srcs.map(s => s.url
      ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${T(s.label)}</a>`
      : `<span>${T(s.label)}</span>`).join(' · ')}</div>`;
  }

  function renderEnd() {
    const a = act(), e = a.end, nextAct = ACTS[S.act + 1];
    const found = a.scenes.filter(sc => S.cards.includes(sc.id)).length;
    $('#page').innerHTML = `
      <section class="cover end">
        <div class="cover-seal small">${ART.emblem(esc(u('sealAlt')))}</div>
        <div class="cover-kicker">${T(a.num)} · ${a.year}</div>
        <h1 class="smaller">${T(e.title)}</h1>
        <div class="ribbon" aria-hidden="true"><i></i><i></i></div>
        <p class="cover-intro">${T(e.lead)}</p>
        <div class="summary">
          <div><span>${esc(u('members'))}</span><b>${S.members}</b></div>
          <div><span>${esc(u('funds'))}</span><b>${S.funds} <small>${esc(u('korona'))}</small></b></div>
          <div><span>${esc(u('goodwill'))}</span><b>${S.goodwill}</b></div>
          <div><span>${esc(u('cardsFound'))}</span><b>${found}/${a.scenes.length}</b></div>
        </div>
        ${e.facts ? `<div class="facts"><h3>${esc(u('seasonFacts'))}</h3><ul>${t(e.facts).map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>` : ''}
        ${nextAct
          ? `${gapNote(a, nextAct)}${actPlate(nextAct, 'teaser-plate')}<div class="teaser"><h3>${T(nextAct.num)} – ${nextAct.year}: ${T(nextAct.title)}</h3><p>${T(nextAct.blurb)}</p></div>
             <div class="row center"><button class="btn ghost" id="endArch" type="button">${esc(u('archive'))}</button><button class="btn" id="nextAct" type="button">${nextLabel(e, nextAct)}</button></div>`
          : `<div class="teaser"><h3>${e.teaser ? T(e.teaser) : esc(u('moreSoonH'))}</h3><p>${e.teaserText ? T(e.teaserText) : esc(u('moreSoon'))}</p></div>
             <div class="row center"><button class="btn ghost" id="endArch" type="button">${esc(u('archive'))}</button><button class="btn" id="toCover" type="button">${esc(u('backToCover'))}</button></div>`}
        <p class="fine">${esc(u('disclaimer'))}</p>
      </section>`;
    $('#endArch').onclick = () => openArchive();
    const n = $('#nextAct'); if (n) n.onclick = () => startAct(S.act + 1);
    const c = $('#toCover'); if (c) c.onclick = () => go('title');
  }

  // ── Final quiz ────────────────────────────────────────────
  // Unlocks once every card is collected (or with ?unlock in the address, for testing).
  const QUIZ_N = 21;
  const QUIZ_BEST = 'ftc1899-quiz-best';
  const pool = () => (typeof QUIZ === 'undefined' ? [] : QUIZ.filter(q => ACTS.some(a => a.year === q.year && a.scenes.some(sc => sc.id === q.scene))));
  const missingActs = () => ACTS.filter(a => a.scenes.some(sc => !S.cards.includes(sc.id)));
  const cardsHave = () => ACTS.reduce((n, a) => n + a.scenes.filter(sc => S.cards.includes(sc.id)).length, 0);
  const testUnlock = /[?&]unlock\b/.test(location.search);
  const quizOpen = () => pool().length > 0 && (testUnlock || missingActs().length === 0);
  const fill = (str, o) => Object.entries(o).reduce((r, [k, v]) => r.split(`{${k}}`).join(String(v)), str);
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function rankFor(score, n) {
    const scaled = n ? score * 21 / n : 0;
    let r = RANKS[0];
    for (const k of RANKS) if (scaled >= k.min) r = k;
    return r;
  }
  function loadBest() { try { const b = JSON.parse(store.get(QUIZ_BEST)); return b && typeof b.score === 'number' ? b : null; } catch { return null; } }

  function quizCardHTML() {
    const P = pool();
    if (!P.length) return '';
    const best = loadBest();
    if (quizOpen()) {
      return `<section class="quiz-card open">
        <div class="quiz-seal" aria-hidden="true">${ART.emblem('')}</div>
        <div><h2>${esc(u('quizH'))}</h2>
        <p>${esc(fill(u('quizIntro'), { n: Math.min(QUIZ_N, P.length) }))}</p>
        ${best ? `<p class="quiz-best">${esc(fill(u('quizBest'), { score: best.score, n: best.n, rank: t(rankFor(best.score, best.n).title) }))}</p>` : ''}
        <div class="row"><button class="btn" id="quizStart" type="button">${esc(u('quizStart'))}</button></div></div>
      </section>`;
    }
    const have = cardsHave(), miss = missingActs();
    return `<section class="quiz-card locked">
      <div class="quiz-seal" aria-hidden="true">${ART.emblem('')}</div>
      <div><h2>${esc(u('quizH'))} <span class="lock" aria-hidden="true">🔒</span></h2>
      <p>${esc(fill(u('quizIntro'), { n: Math.min(QUIZ_N, P.length) }))}</p>
      <p>${esc(fill(u('quizLocked'), { total: TOTAL, n: have }))}</p>
      <div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="${TOTAL}" aria-valuenow="${have}" aria-label="${esc(u('quizH'))}"><i style="width:${Math.round(have / TOTAL * 100)}%"></i></div>
      <p class="quiz-miss">${miss.length > 6 ? esc(fill(u('quizMissingN'), { k: miss.length })) : `${esc(u('quizMissing'))} ${miss.map(a => `${T(a.num)} (${a.year})`).join(', ')}`}</p></div>
    </section>`;
  }

  // One question per act, then extras (at most two per act), in year order.
  function pickQuestions() {
    const P = pool(), byYear = {};
    P.forEach((q, i) => (byYear[q.year] = byYear[q.year] || []).push(i));
    const chosen = [], used = new Set(), perYear = {};
    for (const a of ACTS) {
      const list = byYear[a.year];
      if (!list) continue;
      const i = list[Math.floor(Math.random() * list.length)];
      chosen.push(i); used.add(i); perYear[a.year] = 1;
    }
    const n = Math.min(QUIZ_N, P.length);
    for (const i of shuffle(P.map((_, k) => k))) {
      if (chosen.length >= n) break;
      if (used.has(i) || (perYear[P[i].year] || 0) >= 2) continue;
      chosen.push(i); used.add(i); perYear[P[i].year] = (perYear[P[i].year] || 0) + 1;
    }
    for (const i of shuffle(P.map((_, k) => k))) { if (chosen.length >= n) break; if (!used.has(i)) { chosen.push(i); used.add(i); } }
    const keep = shuffle(chosen.slice(0, n)).sort((x, y) => P[x].year - P[y].year);
    return keep.map(i => {
      const q = P[i];
      return { q, order: shuffle([0, 1, 2, 3]), picked: null }; // 0 is the right answer
    });
  }
  function startQuiz() { Q = { items: pickQuestions(), i: 0, done: false, newBest: false }; go('quiz'); }
  const qOpt = (q, k) => (k === 0 ? q.a : q.wrong[k - 1]);

  function renderQuiz() {
    if (Q.done) return renderQuizResult();
    const it = Q.items[Q.i], q = it.q, n = Q.items.length, a = ACTS.find(x => x.year === q.year);
    const answered = it.picked !== null;
    $('#page').innerHTML = `
      <section class="quiz">
        <div class="quiz-top">
          <span class="quiz-kicker">${esc(u('quizH'))} · ${esc(fill(u('quizQ'), { i: Q.i + 1, n }))}</span>
          <button class="btn ghost small" id="quizQuit" type="button">${esc(u('quizQuit'))}</button>
        </div>
        <div class="meter" aria-hidden="true"><i style="width:${Math.round((Q.i + (answered ? 1 : 0)) / n * 100)}%"></i></div>
        <div class="quiz-year">${a ? `${T(a.num)} · ` : ''}${q.year}</div>
        <h2 class="quiz-q" id="quizQ" tabindex="-1">${T(q.q)}</h2>
        <div class="quiz-opts" role="group" aria-labelledby="quizQ">
          ${it.order.map(k => {
            const cls = !answered ? '' : k === 0 ? ' right' : k === it.picked ? ' wrong' : ' dim';
            return `<button class="quiz-opt${cls}" type="button" data-k="${k}" ${answered ? 'disabled' : ''}>${T(qOpt(q, k))}${answered && k === 0 ? ' <span class="mark" aria-hidden="true">✓</span>' : answered && k === it.picked ? ' <span class="mark" aria-hidden="true">✗</span>' : ''}</button>`;
          }).join('')}
        </div>
        ${answered ? `<div class="quiz-why ${it.picked === 0 ? 'ok' : 'no'}" role="status">
          <b>${it.picked === 0 ? esc(u('quizRight')) : esc(fill(u('quizWrong'), { a: t(q.a) }))}</b>
          <p>${T(q.why)}</p>
          <div class="row"><button class="linkish" id="quizReread" type="button">${esc(u('quizReread'))}</button></div>
        </div>
        <div class="row center"><button class="btn" id="quizNext" type="button">${esc(u(Q.i + 1 < n ? 'quizNext' : 'quizFinish'))}</button></div>` : ''}
      </section>`;
    $('#quizQuit').onclick = () => { Q = null; go('title'); };
    $$('.quiz-opt:not([disabled])').forEach(b => b.onclick = () => { it.picked = +b.dataset.k; renderQuiz(); const nx = $('#quizNext'); if (nx) nx.focus(); });
    const rr = $('#quizReread'); if (rr) rr.onclick = () => openArchive({ year: q.year, scene: q.scene });
    const nx = $('#quizNext');
    if (nx) nx.onclick = () => {
      if (Q.i + 1 < n) { Q.i++; renderQuiz(); window.scrollTo({ top: 0, behavior: 'smooth' }); const h = $('#quizQ'); if (h) h.focus({ preventScroll: true }); }
      else finishQuiz();
    };
  }

  function finishQuiz() {
    const score = Q.items.filter(x => x.picked === 0).length, n = Q.items.length;
    const best = loadBest();
    Q.newBest = !best || score / n > best.score / best.n;
    if (Q.newBest) store.set(QUIZ_BEST, JSON.stringify({ score, n }));
    Q.done = true; Q.score = score;
    go('quiz');
  }

  function renderQuizResult() {
    const n = Q.items.length, score = Q.score, r = rankFor(score, n);
    const missed = Q.items.filter(x => x.picked !== 0);
    $('#page').innerHTML = `
      <section class="cover end quiz-result">
        <div class="cover-seal small">${ART.emblem(esc(u('sealAlt')))}</div>
        <div class="cover-kicker">${esc(u('quizH'))} · ${esc(u('quizResultH'))}</div>
        <h1 class="smaller">${T(r.title)}</h1>
        <div class="ribbon" aria-hidden="true"><i></i><i></i></div>
        <p class="quiz-score">${esc(fill(u('quizScore'), { score, n }))}${Q.newBest ? ` <span class="badge">${esc(u('quizNewBest'))}</span>` : ''}</p>
        <p class="cover-intro">${T(r.text)}</p>
        <ol class="rank-ladder">${RANKS.slice().reverse().map(k => `<li class="${k === r ? 'on' : ''}"><b>${T(k.title)}</b> <span>${Math.ceil(k.min * n / 21)}+</span></li>`).join('')}</ol>
        ${missed.length ? `<div class="facts quiz-missed"><h3>${esc(u('quizReview'))}</h3><ul>${missed.map(x => `<li><span class="yr">${x.q.year}</span> ${T(x.q.q)} <b>${T(x.q.a)}</b> <button class="linkish" type="button" data-rr="${x.q.year}:${esc(x.q.scene)}">${esc(u('quizReread'))}</button></li>`).join('')}</ul></div>` : ''}
        <div class="row center">
          <button class="btn ghost" id="quizShare" type="button">${esc(u('quizShare'))}</button>
          <button class="btn ghost" id="quizHome" type="button">${esc(u('backToCover'))}</button>
          <button class="btn" id="quizAgain" type="button">${esc(u('quizRetry'))}</button>
        </div>
        <p class="share-note" id="shareNote" role="status"></p>
      </section>`;
    $$('[data-rr]').forEach(b => b.onclick = () => { const [y, ...id] = b.dataset.rr.split(':'); openArchive({ year: +y, scene: id.join(':') }); });
    $('#quizAgain').onclick = startQuiz;
    $('#quizHome').onclick = () => { Q = null; go('title'); };
    $('#quizShare').onclick = async () => {
      const text = fill(u('quizShareText'), { score, n, rank: t(r.title), from: ACTS[0].year, to: ACTS[ACTS.length - 1].year });
      const url = location.href.split('?')[0].split('#')[0];
      const note = $('#shareNote');
      try {
        if (navigator.share) { await navigator.share({ text, url }); return; }
        await navigator.clipboard.writeText(`${text} ${url}`);
        note.textContent = u('quizShared');
      } catch (e) {
        if (e && e.name === 'AbortError') return;
        note.textContent = `${text} ${url}`;
      }
    };
  }

  // ── Archive ───────────────────────────────────────────────
  function openArchive(focus) {
    const m = $('#archive');
    const openAct = focus ? ACTS.findIndex(a => a.year === focus.year) : S.act;
    m.innerHTML = `
      <div class="modal-card" role="dialog" aria-modal="true" aria-label="${esc(u('archive'))}">
        <div class="modal-head"><h2>${esc(u('archive'))}</h2><button class="btn ghost small" id="closeArch" type="button">${esc(u('close'))}</button></div>
        ${ACTS.map((a, i) => `<details class="arch-group" ${i === openAct ? 'open' : ''}><summary class="arch-act">${T(a.num)} · ${a.year} · ${T(a.title)} <small>${a.scenes.filter(sc => S.cards.includes(sc.id)).length}/${a.scenes.length}</small></summary>
        <ol class="cards">${a.scenes.map(sc => S.cards.includes(sc.id)
          ? `<li class="card${focus && focus.year === a.year && focus.scene === sc.id ? ' hl' : ''}" data-card="${a.year}:${esc(sc.id)}"><div class="thumb" aria-hidden="true">${sc.photo ? `<img src="${esc(sc.photo.src)}" alt="" loading="lazy">` : ART.scene(sc.art || sc.id, '')}</div><div class="date">${T(sc.date)}</div><h3>${T(sc.card)}</h3><p>${T(sc.reveal.text)}</p>${sourcesHTML(sc.reveal.sources)}</li>`
          : `<li class="card locked"><div class="date">${T(sc.date)}</div><h3>· · ·</h3><p>${esc(u('locked'))}</p></li>`).join('')}
        </ol></details>`).join('')}
      </div>`;
    m.hidden = false;
    $('#closeArch').onclick = closeArchive;
    m.onclick = e => { if (e.target === m) closeArchive(); };
    $('#closeArch').focus();
    const hl = focus && $('.card.hl', m);
    if (hl) hl.scrollIntoView({ block: 'center' });
  }
  function closeArchive() { const m = $('#archive'); m.hidden = true; m.innerHTML = ''; $('#archiveBtn').focus(); }

  // ── Interactions ──────────────────────────────────────────
  const PLAY = {};

  function joinReplies(rs) { return { hu: rs.map(r => r.hu).join(' '), en: rs.map(r => r.en).join(' ') }; }
  function initials(name) { return name.split(' ').filter(w => !w.endsWith('.')).map(w => w[0]).join('').slice(0, 2); }

  // Choices, possibly in several steps (a person card per step, retry options).
  PLAY.steps = (play, el, done) => {
    let i = 0;
    const replies = [];
    const total = {};
    const add = e => { for (const k in e) total[k] = (total[k] || 0) + e[k]; };

    function step() {
      const st = play.steps[i];
      el.innerHTML = `
        ${st.head ? `<div class="person"><div class="avatar ${st.head.portrait ? 'drawn' : ''}" aria-hidden="true">${st.head.portrait ? ART.portrait(st.head.portrait) : esc(initials(st.head.name))}</div>
          <div><div class="pname">${esc(st.head.name)}</div><div class="prole">${T(st.head.role)}</div><p>${T(st.head.desc)}</p></div></div>` : ''}
        ${st.prompt ? `<p class="prompt">${T(st.prompt)}</p>` : ''}
        <div class="choices">${st.options.map((o, j) => `
          <button class="choice" data-j="${j}" type="button">
            ${o.swatch ? `<span class="sw" aria-hidden="true"><i style="background:${o.swatch[0]}"></i><i style="background:${o.swatch[1]}"></i></span>` : ''}
            <span>${T(o.label)}</span>
          </button>`).join('')}</div>
        <p class="inline-reply" aria-live="polite"></p>
        <div class="row step-next"></div>`;
      $$('.choice', el).forEach(b => b.onclick = () => {
        const o = st.options[+b.dataset.j];
        const r = $('.inline-reply', el);
        if (o.retry) { b.disabled = true; b.classList.add('struck'); r.textContent = t(o.reply); return; }
        $$('.choice', el).forEach(x => { x.disabled = true; if (x !== b) x.classList.add('dim'); });
        b.classList.add('picked');
        add(o.eff || {});
        replies.push(o.reply);
        i++;
        if (i < play.steps.length) {
          r.textContent = t(o.reply);
          const nb = document.createElement('button');
          nb.className = 'btn small'; nb.type = 'button';
          nb.textContent = lang === 'hu' ? 'Tovább →' : 'Continue →';
          nb.onclick = step;
          $('.step-next', el).appendChild(nb);
          nb.focus();
        } else {
          r.textContent = '';
          done(joinReplies(replies), total);
        }
      });
    }
    step();
  };

  // Prologue: kick the rag ball between the coats.
  PLAY.kickabout = (play, el, done) => {
    el.innerHTML = `
      <p class="hint">${T(play.hint)}</p>
      <div class="canvas-wrap"><canvas id="kc" width="640" height="360" role="img" aria-label="${lang === 'hu' ? 'Rongylabda a grundon' : 'Rag ball on the lot'}"></canvas></div>
      <div class="row center"><button class="btn" id="kgo" type="button">${esc(u('start'))}</button><button class="btn ghost" id="kskip" type="button">${esc(u('skip'))}</button></div>`;
    const cv = $('#kc', el), ctx = cv.getContext('2d');
    const W = 640, H = 360, GX = 606, GY1 = 138, GY2 = 224, DUR = 40, TOP = 48;
    let P, B, K = { x: 598, y: 181 }, goals = 0, running = false, finished = false, t0 = 0, last = 0, raf = 0, flash = 0, ptr = null;
    const keys = new Set();
    const specks = Array.from({ length: 160 }, () => ({ x: Math.random() * W, y: TOP + Math.random() * (H - TOP), r: Math.random() * 2 + 0.5, c: Math.random() < 0.5 ? '#a8895a' : '#d4b98a' }));
    const reset = () => { P = { x: 180, y: 181, vx: 0, vy: 0 }; B = { x: 320, y: 181 + (Math.random() * 60 - 30), vx: 0, vy: 0 }; };
    reset();
    if (/[?&]debug\b/.test(location.search)) window.__kick = { sim: (n, bot) => { goals = 0; reset(); for (let i = 0; i < n; i++) { if (bot) ptr = bot(P, B); update(1); } ptr = null; return goals; } };

    const KEYMAP = { ArrowLeft: 'l', a: 'l', A: 'l', ArrowRight: 'r', d: 'r', D: 'r', ArrowUp: 'u', w: 'u', W: 'u', ArrowDown: 'd', s: 'd', S: 'd' };
    const kd = e => { const k = KEYMAP[e.key]; if (k && running) { keys.add(k); e.preventDefault(); } };
    const ku = e => { const k = KEYMAP[e.key]; if (k) keys.delete(k); };
    const pos = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; };
    const pd = e => { if (!running) return; ptr = pos(e); cv.setPointerCapture(e.pointerId); e.preventDefault(); };
    const pm = e => { if (ptr) ptr = pos(e); };
    const pu = () => { ptr = null; };
    window.addEventListener('keydown', kd);
    window.addEventListener('keyup', ku);
    cv.addEventListener('pointerdown', pd);
    cv.addEventListener('pointermove', pm);
    cv.addEventListener('pointerup', pu);
    cv.addEventListener('pointercancel', pu);

    function update(dt) {
      let ax = 0, ay = 0;
      if (keys.has('l')) ax -= 1; if (keys.has('r')) ax += 1; if (keys.has('u')) ay -= 1; if (keys.has('d')) ay += 1;
      if (ptr) { const dx = ptr.x - P.x, dy = ptr.y - P.y, d = Math.hypot(dx, dy); if (d > 6) { ax = dx / d; ay = dy / d; } }
      const m = Math.hypot(ax, ay);
      P.vx = m ? ax / m * 3.2 : 0; P.vy = m ? ay / m * 3.2 : 0;
      P.x = clamp(P.x + P.vx * dt, 14, W - 40); P.y = clamp(P.y + P.vy * dt, TOP + 10, H - 12);

      B.x += B.vx * dt; B.y += B.vy * dt;
      const f = Math.pow(0.975, dt); B.vx *= f; B.vy *= f;
      if (B.y < TOP + 6) { B.y = TOP + 6; B.vy = Math.abs(B.vy) * 0.7; }
      if (B.y > H - 7) { B.y = H - 7; B.vy = -Math.abs(B.vy) * 0.7; }
      if (B.x < 7) { B.x = 7; B.vx = Math.abs(B.vx) * 0.7; }
      if (B.x > GX && B.y > GY1 && B.y < GY2) { goals++; flash = 50; reset(); return; }
      if (B.x > W - 7) { B.x = W - 7; B.vx = -Math.abs(B.vx) * 0.7; }

      const dx = B.x - P.x, dy = B.y - P.y, d = Math.hypot(dx, dy);
      if (d < 19) {
        const nx = dx / (d || 1), ny = dy / (d || 1), spd = 6 + Math.hypot(P.vx, P.vy) * 0.8;
        const [sx, sy] = assist(nx, ny, B.x, B.y, GX + 20, (GY1 + GY2) / 2, 400, 0.35);
        B.vx = sx * spd; B.vy = sy * spd; B.x = P.x + nx * 19; B.y = P.y + ny * 19;
      }
      const ty = clamp(B.y, GY1 + 14, GY2 - 14);
      K.y += clamp(ty - K.y, -1.0 * dt, 1.0 * dt);
      const kx = B.x - K.x, ky = B.y - K.y;
      if (Math.hypot(kx, ky) < 17 && B.vx > 0) { B.vx = -Math.abs(B.vx) * 0.6 - 1.5; B.vy += ky * 0.15; }
    }

    function person(x, y, shirt, cap) {
      ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(x + 2, y + 10, 11, 5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = shirt; ctx.beginPath(); ctx.arc(x, y, 11, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#2a2620'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = cap; ctx.beginPath(); ctx.arc(x, y - 2, 6, Math.PI, 0); ctx.fill();
    }

    function draw(now) {
      ctx.fillStyle = '#c4a473'; ctx.fillRect(0, 0, W, H);
      for (const s of specks) { ctx.fillStyle = s.c; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill(); }
      // factory wall
      ctx.fillStyle = '#8a4b36'; ctx.fillRect(0, 0, W, TOP);
      ctx.strokeStyle = 'rgba(40,20,10,.35)'; ctx.lineWidth = 1;
      for (let y = 0; y < TOP; y += 8) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
        for (let x = (y / 8) % 2 ? 0 : 12; x < W; x += 24) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 8); ctx.stroke(); } }
      ctx.fillStyle = '#f3ecd8'; ctx.fillRect(W / 2 - 60, 10, 120, 24);
      ctx.fillStyle = '#2a2620'; ctx.font = 'bold 14px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillText('STURZA', W / 2, 27);
      // goal mouth
      ctx.setLineDash([4, 5]); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(GX, GY1); ctx.lineTo(GX, GY2); ctx.stroke(); ctx.setLineDash([]);
      // coats as goalposts
      ctx.fillStyle = '#3b3f5c'; ctx.fillRect(GX - 7, GY1 - 12, 16, 12);
      ctx.fillStyle = '#5a3d2b'; ctx.fillRect(GX - 7, GY2, 16, 12);
      person(K.x, K.y, '#7a4a2a', '#2a2620');
      person(P.x, P.y, '#f3efe4', '#1d6b3c');
      // rag ball
      ctx.fillStyle = '#e8e2d3'; ctx.beginPath(); ctx.arc(B.x, B.y, 6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#6b5f4b'; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(B.x - 5, B.y - 2); ctx.lineTo(B.x + 5, B.y + 2); ctx.stroke();
      // HUD
      const left = running ? Math.max(0, DUR - (now - t0) / 1000) : (finished ? 0 : DUR);
      ctx.fillStyle = 'rgba(243,236,216,.92)'; ctx.fillRect(8, H - 34, 190, 26);
      ctx.fillStyle = '#2a2620'; ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'left';
      ctx.fillText(`${lang === 'hu' ? 'Gól' : 'Goals'}: ${goals}   ⏱ ${Math.ceil(left)}`, 16, H - 15);
      if (flash > 0) {
        ctx.fillStyle = `rgba(29,107,60,${Math.min(1, flash / 25)})`; ctx.font = 'bold 56px Georgia, serif'; ctx.textAlign = 'center';
        ctx.fillText(lang === 'hu' ? 'GÓL!' : 'GOAL!', W / 2, H / 2 + 18);
      }
      if (finished) {
        ctx.fillStyle = 'rgba(42,38,32,.6)'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#f3ecd8'; ctx.font = 'bold 34px Georgia, serif'; ctx.textAlign = 'center';
        ctx.fillText(lang === 'hu' ? `Vége! ${goals} gól` : `Time! ${goals} goals`, W / 2, H / 2 + 10);
      }
    }

    function loop(now) {
      const dt = Math.min(3, (now - last) / 16.67); last = now;
      if (flash > 0) flash -= dt;
      update(dt);
      if ((now - t0) / 1000 >= DUR) { end(now); return; }
      draw(now);
      raf = requestAnimationFrame(loop);
    }
    function end(now) {
      running = false; finished = true; keys.clear(); ptr = null;
      draw(now || performance.now());
      $('#kgo', el).disabled = true; $('#kskip', el).disabled = true;
      const reply = goals === 0
        ? bi(`Egy gól sem – de a banda összeáll, és holnap újra kijönnek a grundra.`, `Not a single goal – but the band sticks together and will be back on the lot tomorrow.`)
        : bi(`${goals} gólt rúgtál a két kabát közé. A tizenegyek bandája együtt van.`, `You put ${goals} between the coats. The Band of Eleven is together.`);
      done(reply, { members: 11, goodwill: Math.min(goals, 5) });
    }
    $('#kgo', el).onclick = () => {
      if (running || finished) return;
      running = true; t0 = last = performance.now();
      $('#kgo', el).disabled = true; cv.focus();
      raf = requestAnimationFrame(loop);
    };
    $('#kskip', el).onclick = () => { if (finished) return; cancelAnimationFrame(raf); goals = 0; end(); };
    draw(performance.now());

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', kd);
      window.removeEventListener('keyup', ku);
    };
  };

  // Recruiting: ten steps around Ferencváros.
  PLAY.recruit = (play, el, done) => {
    const start = S.members;
    let left = play.steps, gained = 0;
    const visits = {};
    el.innerHTML = `
      <div class="recruit">
        <div class="meter">
          <div class="meter-top"><span>${esc(u('members'))}: <b id="rcM">${start}</b> / ${play.target}</span><span>${esc(u('stepsLeft'))}: <b id="rcS">${left}</b></span></div>
          <div class="bar"><i id="rcBar"></i></div>
        </div>
        <div class="locs">${play.locations.map(l => `
          <button class="loc ${l.friend ? 'friend' : ''}" data-id="${l.id}" type="button">
            <b>${T(l.name)}</b><small>${T(l.desc)}</small><span class="visits" aria-hidden="true"></span>
          </button>`).join('')}</div>
        <ol class="log" id="rcLog" aria-live="polite"></ol>
      </div>`;
    const upd = () => {
      const total = start + gained;
      $('#rcM', el).textContent = total;
      $('#rcS', el).textContent = left;
      $('#rcBar', el).style.width = `${Math.min(100, total / play.target * 100)}%`;
      $('#rcBar', el).classList.toggle('full', total >= play.target);
    };
    upd();
    const yieldOf = l => {
      const v = visits[l.id] || 0;
      if (l.friend) return Math.max(1, Math.round((start + gained) * 0.1));
      const base = l.base + (l.bonus === 'goodwill' ? Math.round(S.goodwill / 3) : 0);
      return Math.max(0, Math.round(base * Math.pow(0.55, v) + Math.random() * 2));
    };
    $$('.loc', el).forEach(b => b.onclick = () => {
      if (left <= 0) return;
      const l = play.locations.find(x => x.id === b.dataset.id);
      const n = yieldOf(l);
      visits[l.id] = (visits[l.id] || 0) + 1;
      gained += n; left--;
      $('.visits', b).textContent = '●'.repeat(visits[l.id]);
      const li = document.createElement('li');
      li.innerHTML = `<b>${T(l.name)}</b> <span class="${n ? 'pos' : ''}">+${n}</span>`;
      $('#rcLog', el).prepend(li);
      upd();
      if (left === 0) {
        $$('.loc', el).forEach(x => x.disabled = true);
        const total = start + gained, ok = total >= play.target;
        done(ok
          ? bi(`${total} tag – megvan a cél! A kerület kiállt az új klub mellett.`, `${total} members – target reached! The district has rallied behind the new club.`)
          : bi(`${total} tag. A cél ${play.target} volt – nem rossz, de lehetett volna több is.`, `${total} members. The target was ${play.target} – not bad, but there could have been more.`),
          { members: gained, goodwill: ok ? 2 : 0 });
      }
    });
  };

  // First athletics meeting: alternate left/right.
  PLAY.sprint = (play, el, done) => {
    const names = [u('you'), `${u('rival')} 1`, `${u('rival')} 2`, `${u('rival')} 3`];
    el.innerHTML = `
      <div class="track">${names.map((n, i) => `
        <div class="lane"><span class="lane-name">${esc(n)}</span><div class="lane-run"><i class="runner ${i === 0 ? 'me' : ''}" id="rn${i}"></i></div></div>`).join('')}
      </div>
      <div class="sprint-msg" id="smsg" aria-live="assertive"></div>
      <div class="row center"><button class="btn" id="sgo" type="button">${esc(u('start'))}</button></div>
      <div class="row center pads">
        <button class="pad" id="padL" type="button" disabled>← ${esc(u('left'))}</button>
        <button class="pad" id="padR" type="button" disabled>${esc(u('right'))} →</button>
      </div>`;
    const p = [0, 0, 0, 0];
    const speed = [0, ...[0, 0, 0].map(() => 100 / (10.5 + Math.random() * 3))];
    const order = [];
    let running = false, over = false, lastSide = null, t0 = 0, prev = 0, raf = 0;
    const timers = [];
    const press = side => { if (!running) return; if (side !== lastSide) { p[0] += 1.3; lastSide = side; } };
    const kd = e => {
      if (!running) return;
      if (['ArrowLeft', 'a', 'A'].includes(e.key)) { press('L'); e.preventDefault(); }
      if (['ArrowRight', 'd', 'D'].includes(e.key)) { press('R'); e.preventDefault(); }
    };
    window.addEventListener('keydown', kd);
    $('#padL', el).addEventListener('pointerdown', e => { e.preventDefault(); press('L'); });
    $('#padR', el).addEventListener('pointerdown', e => { e.preventDefault(); press('R'); });

    const draw = () => p.forEach((v, i) => { $(`#rn${i}`, el).style.left = `calc(${Math.min(100, v)}% - ${Math.min(100, v) / 100 * 18}px)`; });
    function loop(now) {
      const dt = (now - prev) / 1000; prev = now;
      for (let i = 1; i < 4; i++) p[i] += speed[i] * dt;
      for (let i = 0; i < 4; i++) if (p[i] >= 100 && !order.includes(i)) order.push(i);
      draw();
      if (order.includes(0) || (now - t0) / 1000 > 30) { finish(); return; }
      raf = requestAnimationFrame(loop);
    }
    function finish() {
      running = false; over = true;
      $('#padL', el).disabled = $('#padR', el).disabled = true;
      const place = order.includes(0) ? order.indexOf(0) + 1 : 4;
      $('#smsg', el).textContent = lang === 'hu' ? `${place}. hely` : `Place: ${place}`;
      done(place === 1
        ? bi(`Elsőként szakítod át a célszalagot!`, `You're first through the tape!`)
        : bi(`${place}. helyen értél célba.`, `You finished in place ${place}.`),
        { goodwill: place === 1 ? 2 : place <= 3 ? 1 : 0 });
    }
    $('#sgo', el).onclick = () => {
      if (running || over) return;
      $('#sgo', el).disabled = true;
      const msg = $('#smsg', el);
      [3, 2, 1].forEach((n, k) => timers.push(setTimeout(() => { msg.textContent = n; }, k * 700)));
      timers.push(setTimeout(() => {
        msg.textContent = u('go');
        $('#padL', el).disabled = $('#padR', el).disabled = false;
        running = true; t0 = prev = performance.now();
        raf = requestAnimationFrame(loop);
      }, 2100));
    };
    draw();
    return () => { cancelAnimationFrame(raf); timers.forEach(clearTimeout); window.removeEventListener('keydown', kd); };
  };

  // Paperwork: send each document to the right office.
  PLAY.documents = (play, el, done) => {
    let sel = null, mistakes = 0;
    const sent = new Set();
    el.innerHTML = `
      <p class="hint">${esc(u('pickDoc'))}</p>
      <div class="docs-grid">
        <div class="docs">${play.docs.map(d => `<button class="doc" data-id="${d.id}" type="button"><span class="doc-text">${T(d.label)}</span></button>`).join('')}</div>
        <div class="targets">${play.targets.map(tg => `<button class="target" data-id="${tg.id}" type="button" disabled>${T(tg.label)}</button>`).join('')}</div>
      </div>
      <p class="inline-reply" aria-live="polite"></p>`;
    const msg = $('.inline-reply', el);
    const setTargets = on => $$('.target', el).forEach(b => b.disabled = !on);
    $$('.doc', el).forEach(b => b.onclick = () => {
      if (sent.has(b.dataset.id)) return;
      sel = b.dataset.id;
      $$('.doc', el).forEach(x => x.classList.toggle('selected', x === b));
      setTargets(true); msg.textContent = '';
    });
    $$('.target', el).forEach(b => b.onclick = () => {
      if (!sel) return;
      const d = play.docs.find(x => x.id === sel);
      const tg = play.targets.find(x => x.id === b.dataset.id);
      const docBtn = $(`.doc[data-id="${sel}"]`, el);
      if (d.target === tg.id) {
        sent.add(sel);
        docBtn.classList.remove('selected'); docBtn.classList.add('sent'); docBtn.disabled = true;
        const st = document.createElement('span'); st.className = 'stamp'; st.textContent = t(d.ok); docBtn.appendChild(st);
        sel = null; setTargets(false); msg.textContent = '';
        if (sent.size === play.docs.length) {
          done(mistakes === 0
            ? bi(`Mindkét irat elsőre a helyére került. Most várni kell a döntésre…`, `Both documents went to the right place first time. Now to wait for the decisions…`)
            : bi(`Pár kitérő után mindkét irat célba ért. Most várni kell a döntésre…`, `After a detour or two, both documents arrived. Now to wait for the decisions…`),
            { goodwill: Math.max(-2, 3 - mistakes) });
        }
      } else {
        mistakes++;
        b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
        msg.textContent = t(tg.wrong);
      }
    });
  };

  // Building the Soroksári út ground: assign workers each week.
  PLAY.build = (play, el, done) => {
    const crews = clamp(Math.round(S.members / 45), 2, 4);
    const timber = S.funds >= 30;
    const carp = timber ? 4 : 3;
    const tasks = [
      { id: 'earth', need: 30, name: bi('Földmunka', 'Earthworks') },
      { id: 'fence', need: 10, name: bi('Kerítés', 'Fence') },
      { id: 'seats', need: 8, name: bi('Ülőhelyek a nézőknek', 'Spectator seats') },
      { id: 'shower', need: 6, name: bi('Zuhanyozó az öltözőben', 'Changing-room shower') },
    ];
    const workers = [
      { id: 'antony', name: 'Antony Tamás', role: bi('ácsmester', 'master carpenter'), skill: { fence: carp, seats: carp } },
      { id: 'lanyi', name: 'Lányi Emil', role: bi('vízvezeték-szerelő', 'plumber'), skill: { shower: 3 } },
      ...Array.from({ length: crews }, (_, i) => ({ id: `crew${i + 1}`, name: bi(`${i + 1}. tagbrigád`, `Member crew ${i + 1}`), role: bi('lapát, csákány', 'spades and picks'), skill: { earth: 3 } })),
    ];
    const prog = { earth: 0, fence: 0, seats: 0, shower: 0 };
    const assign = {};
    let week = 1;
    const need = id => tasks.find(x => x.id === id).need;
    const isDone = id => prog[id] >= need(id);
    const unlocked = id => id === 'fence' ? prog.earth >= 15 : id === 'seats' ? isDone('fence') : true;
    const rate = (w, id) => w.skill[id] || 1;
    const allDone = () => tasks.every(x => isDone(x.id));

    function draw() {
      for (const w of workers) { const a = assign[w.id]; if (a && (isDone(a) || !unlocked(a))) assign[w.id] = ''; }
      el.innerHTML = `
        <div class="build">
          <div class="build-head"><b>${esc(u('week'))} ${week} / ${play.weeks}</b><span class="crew-note">${lang === 'hu' ? `${crews} tagbrigád (a taglétszám alapján) · ${timber ? 'van pénz faanyagra: az ács gyorsabb' : 'kevés a pénz faanyagra: az ács lassabb'}` : `${crews} member crews (based on membership) · ${timber ? 'funds for timber: the carpenter works faster' : 'little money for timber: the carpenter is slower'}`}</span></div>
          <p class="hint">${T(play.rule)}</p>
          <div class="tasks">${tasks.map(x => {
            const pct = Math.min(100, prog[x.id] / x.need * 100);
            const status = isDone(x.id) ? u('done_task') : !unlocked(x.id) ? u('locked_task') : `${prog[x.id]} / ${x.need}`;
            return `<div class="task ${isDone(x.id) ? 'is-done' : ''} ${!unlocked(x.id) ? 'is-locked' : ''}"><div class="task-top"><span>${T(x.name)}</span><small>${esc(status)}</small></div><div class="bar"><i style="width:${pct}%"></i></div></div>`;
          }).join('')}</div>
          <div class="workers">${workers.map(w => `
            <label class="worker"><span><b>${T(w.name)}</b><small>${T(w.role)}</small></span>
              <select data-w="${w.id}">
                <option value="">${esc(u('resting'))}</option>
                ${tasks.filter(x => unlocked(x.id) && !isDone(x.id)).map(x => `<option value="${x.id}" ${assign[w.id] === x.id ? 'selected' : ''}>${T(x.name)} (+${rate(w, x.id)})</option>`).join('')}
              </select>
            </label>`).join('')}</div>
          <div class="row"><button class="btn" id="endWeek" type="button">${esc(u('endWeek'))}</button></div>
        </div>`;
      $$('select', el).forEach(s => s.onchange = () => { assign[s.dataset.w] = s.value; });
      $('#endWeek', el).onclick = endWeek;
    }
    function endWeek() {
      for (const w of workers) { const a = assign[w.id]; if (a) prog[a] = Math.min(need(a), prog[a] + rate(w, a)); }
      if (allDone() || week >= play.weeks) { finish(); return; }
      week++; draw();
    }
    function finish() {
      draw();
      $$('select, #endWeek', el).forEach(x => x.disabled = true);
      if (allDone()) {
        done(bi(`A pálya ${week} hét alatt elkészült – szeptember 16-án jöhet a birtokba vétel!`, `The ground was finished in ${week} weeks – ready to take over on 16 September!`),
          { goodwill: week <= 5 ? 4 : 3 });
      } else {
        const open = tasks.filter(x => !isDone(x.id)).map(x => t(x.name).toLowerCase()).join(', ');
        done(bi(`Hat hét után is maradt munka (${open}), de a pálya használható – a tagok a megnyitás után is dolgoznak rajta.`,
                `After six weeks some work was left (${open}), but the ground is usable – the members keep working on it after it opens.`),
          { goodwill: 1 });
      }
    }
    draw();
  };

  // A short match: you against two outfield players and a keeper.
  PLAY.match = (play, el, done) => {
    el.innerHTML = `
      <p class="hint">${esc(u('matchHint'))}</p>
      <div class="canvas-wrap pitch"><canvas id="mc" width="640" height="360" role="img" aria-label="${esc(`FTC – ${play.opp}`)}"></canvas></div>
      <div class="row center"><button class="btn" id="mgo" type="button">${esc(u('start'))}</button><button class="btn ghost" id="mskip" type="button">${esc(u('skip'))}</button></div>`;
    const cv = $('#mc', el), ctx = cv.getContext('2d');
    const W = 640, H = 360, GY1 = 140, GY2 = 220, RY1 = 130, RY2 = 230, DUR = play.dur || 45;
    const FTC = ['#fbf8ef', '#1d6b3c'], OPP = [play.oppColor, play.oppColor];
    let P, B, O, KL, KR, hold = 0, us = 0, them = 0, running = false, over = false, t0 = 0, last = 0, raf = 0, flash = 0, flashTxt = '', ptr = null;
    const keys = new Set();
    const flakes = play.snow ? Array.from({ length: 70 }, () => ({ x: Math.random() * W, y: Math.random() * H, v: 0.4 + Math.random() * 0.8 })) : [];
    const kickoff = () => {
      P = { x: 250, y: 180, vx: 0, vy: 0 };
      B = { x: 320, y: 180 + (Math.random() * 40 - 20), vx: 0, vy: 0 };
      O = [{ x: 400, y: 150, role: 'chase' }, { x: 480, y: 215, role: 'mark' }];
      KL = { x: 30, y: 180 }; KR = { x: 610, y: 180 }; hold = 60;
    };
    kickoff();
    // Test hook: only with ?debug in the address, lets a script steer the player.
    if (/[?&]debug\b/.test(location.search)) window.__match = { get P() { return P; }, get B() { return B; }, score: () => [us, them], steer: p => { ptr = p; },
      sim: (n, bot) => { us = them = 0; kickoff(); for (let i = 0; i < n; i++) { if (bot) ptr = bot(P, B); if (flash > 0) flash--; update(1); } ptr = null; return [us, them]; } };

    const KEYMAP = { ArrowLeft: 'l', a: 'l', A: 'l', ArrowRight: 'r', d: 'r', D: 'r', ArrowUp: 'u', w: 'u', W: 'u', ArrowDown: 'd', s: 'd', S: 'd' };
    const kd = e => { const k = KEYMAP[e.key]; if (k && running) { keys.add(k); e.preventDefault(); } };
    const ku = e => { const k = KEYMAP[e.key]; if (k) keys.delete(k); };
    const pos = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; };
    const pd = e => { if (!running) return; ptr = pos(e); cv.setPointerCapture(e.pointerId); e.preventDefault(); };
    const pm = e => { if (ptr) ptr = pos(e); };
    const pu = () => { ptr = null; };
    window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
    cv.addEventListener('pointerdown', pd); cv.addEventListener('pointermove', pm);
    cv.addEventListener('pointerup', pu); cv.addEventListener('pointercancel', pu);

    const kick = (from, tx, ty, spd) => { const dx = tx - B.x, dy = ty - B.y, d = Math.hypot(dx, dy) || 1; B.vx = dx / d * spd; B.vy = dy / d * spd; const nx = B.x - from.x, ny = B.y - from.y, nd = Math.hypot(nx, ny) || 1; B.x = from.x + nx / nd * 19; B.y = from.y + ny / nd * 19; };
    const scored = mine => { if (mine) us++; else them++; flash = 60; flashTxt = mine ? (lang === 'hu' ? 'GÓL!' : 'GOAL!') : `${play.short} ${lang === 'hu' ? 'gól' : 'goal'}`; kickoff(); };

    function update(dt) {
      let ax = 0, ay = 0;
      if (keys.has('l')) ax -= 1; if (keys.has('r')) ax += 1; if (keys.has('u')) ay -= 1; if (keys.has('d')) ay += 1;
      if (ptr) { const dx = ptr.x - P.x, dy = ptr.y - P.y, d = Math.hypot(dx, dy); if (d > 6) { ax = dx / d; ay = dy / d; } }
      const m = Math.hypot(ax, ay);
      P.vx = m ? ax / m * 3.5 : 0; P.vy = m ? ay / m * 3.5 : 0;
      P.x = clamp(P.x + P.vx * dt, 40, W - 40); P.y = clamp(P.y + P.vy * dt, 14, H - 14);

      B.x += B.vx * dt; B.y += B.vy * dt;
      const f = Math.pow(0.975, dt); B.vx *= f; B.vy *= f;
      if (B.y < 7) { B.y = 7; B.vy = Math.abs(B.vy) * 0.7; }
      if (B.y > H - 7) { B.y = H - 7; B.vy = -Math.abs(B.vy) * 0.7; }
      if (B.x > W - 22 && B.y > RY1 && B.y < RY2) { scored(true); return; }
      if (B.x < 22 && B.y > GY1 && B.y < GY2) { scored(false); return; }
      if (B.x > W - 10) { B.x = W - 10; B.vx = -Math.abs(B.vx) * 0.7; }
      if (B.x < 10) { B.x = 10; B.vx = Math.abs(B.vx) * 0.7; }

      const dP = Math.hypot(B.x - P.x, B.y - P.y);
      if (dP < 19) { const nx = (B.x - P.x) / (dP || 1), ny = (B.y - P.y) / (dP || 1), spd = 6 + Math.hypot(P.vx, P.vy) * 0.8; const [sx, sy] = assist(nx, ny, B.x, B.y, W, 180, 400, 0.35); B.vx = sx * spd; B.vy = sy * spd; B.x = P.x + nx * 19; B.y = P.y + ny * 19; }
      if (hold > 0) hold -= dt;

      for (const o of O) {
        let tx = B.x, ty = B.y;
        if (o.role === 'mark') { tx = clamp(B.x + 60, 320, 570); ty = B.y * 0.7 + 180 * 0.3; }
        if (hold > 0) continue;
        const dx = tx - o.x, dy = ty - o.y, d = Math.hypot(dx, dy), sp = play.oppSpeed * (o.role === 'mark' ? 0.8 : 1);
        if (d > 2) { o.x += dx / d * Math.min(sp * dt, d); o.y += dy / d * Math.min(sp * dt, d); }
        if (Math.hypot(B.x - o.x, B.y - o.y) < 19) kick(o, 14, 180 + (Math.random() * 150 - 75), o.role === 'mark' ? 5.6 : 5.0);
      }
      for (const [k, dir, sp, y1, y2] of [[KL, 1, 1.6, GY1, GY2], [KR, -1, 1.05, RY1, RY2]]) {
        const ty = clamp(B.y, y1 + 14, y2 - 14);
        k.y += clamp(ty - k.y, -sp * dt, sp * dt);
        if (Math.hypot(B.x - k.x, B.y - k.y) < 18 && Math.sign(B.vx) === -dir) { B.vx = dir * (Math.abs(B.vx) * 0.6 + 1.5); B.vy += (B.y - k.y) * 0.15; }
      }
      for (const fl of flakes) { fl.y += fl.v * dt; fl.x += Math.sin(fl.y / 30) * 0.3; if (fl.y > H) { fl.y = 0; fl.x = Math.random() * W; } }
    }

    function player(x, y, cols, cap) {
      ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.beginPath(); ctx.ellipse(x + 2, y + 10, 11, 5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(x, y, 11, Math.PI / 2, Math.PI * 1.5); ctx.fillStyle = cols[0]; ctx.fill();
      ctx.beginPath(); ctx.arc(x, y, 11, Math.PI * 1.5, Math.PI / 2); ctx.fillStyle = cols[1]; ctx.fill();
      ctx.beginPath(); ctx.arc(x, y, 11, 0, Math.PI * 2); ctx.strokeStyle = '#2a2620'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.beginPath(); ctx.arc(x, y - 1, 5, 0, Math.PI * 2); ctx.fillStyle = cap || '#ecd3b0'; ctx.fill(); ctx.stroke();
    }
    function draw(now) {
      ctx.fillStyle = play.snow ? '#c9cdb9' : '#a3ad74'; ctx.fillRect(0, 0, W, H);
      for (let x = 0; x < W; x += 64) { ctx.fillStyle = play.snow ? 'rgba(255,255,255,.18)' : 'rgba(0,0,0,.04)'; ctx.fillRect(x, 0, 32, H); }
      ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 2;
      ctx.strokeRect(8, 8, W - 16, H - 16); ctx.beginPath(); ctx.moveTo(W / 2, 8); ctx.lineTo(W / 2, H - 8); ctx.stroke();
      ctx.beginPath(); ctx.arc(W / 2, H / 2, 40, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeRect(8, 110, 60, 140); ctx.strokeRect(W - 68, 110, 60, 140);
      for (const [gx, y1, y2] of [[4, GY1, GY2], [W - 22, RY1, RY2]]) { ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(gx, y1, 18, y2 - y1); ctx.strokeStyle = '#fbf8ef'; ctx.lineWidth = 4; ctx.strokeRect(gx, y1, 18, y2 - y1); }
      player(KL.x, KL.y, ['#4a3b30', '#4a3b30'], '#1d6b3c');
      player(KR.x, KR.y, ['#2a2620', '#2a2620']);
      for (const o of O) player(o.x, o.y, OPP);
      player(P.x, P.y, FTC, '#1d6b3c');
      ctx.fillStyle = '#fbf8ef'; ctx.beginPath(); ctx.arc(B.x, B.y, 6, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#2a2620'; ctx.lineWidth = 1.4; ctx.stroke();
      for (const fl of flakes) { ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(fl.x, fl.y, 1.8, 0, Math.PI * 2); ctx.fill(); }
      const left = running ? Math.max(0, DUR - (now - t0) / 1000) : (over ? 0 : DUR);
      ctx.fillStyle = 'rgba(42,38,32,.85)'; ctx.fillRect(W / 2 - 110, 12, 220, 30);
      ctx.fillStyle = '#f4ecd8'; ctx.font = 'bold 16px Georgia, serif'; ctx.textAlign = 'center';
      ctx.fillText(`FTC ${us} : ${them} ${play.short}   ⏱ ${Math.ceil(left)}`, W / 2, 33);
      if (flash > 0) { ctx.fillStyle = `rgba(42,38,32,${Math.min(0.9, flash / 30)})`; ctx.font = 'bold 48px Georgia, serif'; ctx.fillText(flashTxt, W / 2, H / 2 + 16); }
      if (over) { ctx.fillStyle = 'rgba(42,38,32,.6)'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#f4ecd8'; ctx.font = 'bold 34px Georgia, serif'; ctx.fillText(`FTC ${us} : ${them} ${play.short}`, W / 2, H / 2 + 12); }
    }
    function loop(now) {
      const dt = Math.min(3, (now - last) / 16.67); last = now;
      if (flash > 0) flash -= dt;
      update(dt);
      if ((now - t0) / 1000 >= DUR) { end(now); return; }
      draw(now); raf = requestAnimationFrame(loop);
    }
    function end(now, skipped) {
      running = false; over = true; keys.clear(); ptr = null;
      draw(now || performance.now());
      $('#mgo', el).disabled = true; $('#mskip', el).disabled = true;
      if (skipped) { done(bi(`Kihagytad a mérkőzést.`, `You skipped the match.`), {}); return; }
      const res = us > them ? bi('Győzelem!', 'A win!') : us === them ? bi('Döntetlen.', 'A draw.') : bi('Vereség.', 'A defeat.');
      done(bi(`Lefújták: FTC ${us} : ${them} ${play.opp}. ${res.hu}`, `Full time: FTC ${us} – ${them} ${play.opp}. ${res.en}`), { goodwill: us > them ? 3 : us === them ? 1 : 0 });
    }
    $('#mgo', el).onclick = () => { if (running || over) return; running = true; t0 = last = performance.now(); $('#mgo', el).disabled = true; raf = requestAnimationFrame(loop); };
    $('#mskip', el).onclick = () => { if (over) return; cancelAnimationFrame(raf); end(null, true); };
    draw(performance.now());
    return () => { cancelAnimationFrame(raf); window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); };
  };

  // Newspaper detective: identify misprinted names in a line-up.
  PLAY.detective = (play, el, done) => {
    const solved = new Set();
    let mistakes = 0;
    el.innerHTML = `
      <p class="hint">${esc(u('detectiveHint'))}</p>
      <div class="cutting">
        <div class="cutting-mast">${esc(u('lineup'))} · 1900. III. 25.</div>
        <p class="cutting-text">… ${play.items.map((it, i) => `<button class="sus" data-i="${i}" type="button">${esc(it.printed)}</button>`).join(' … ')} …</p>
        <div class="cutting-note">${esc(u('excerpt'))}</div>
      </div>
      <div class="dq" id="dq" aria-live="polite"></div>`;
    const open = i => {
      const it = play.items[i];
      $$('.sus', el).forEach(b => b.classList.toggle('active', +b.dataset.i === i));
      $('#dq', el).innerHTML = `
        <div class="dq-name">„${esc(it.printed)}”</div>
        <p class="dq-clue">${T(it.clue)}</p>
        <div class="choices">${it.options.map((o, j) => `<button class="choice" data-j="${j}" type="button"><span>${T(o.label)}</span></button>`).join('')}</div>
        <p class="inline-reply"></p>`;
      $$('#dq .choice', el).forEach(b => b.onclick = () => {
        const o = it.options[+b.dataset.j];
        if (!o.ok) { mistakes++; b.disabled = true; b.classList.add('struck', 'shake'); $('#dq .inline-reply', el).textContent = lang === 'hu' ? 'Nem ő – olvasd el újra a nyomot.' : 'Not him – read the clue again.'; return; }
        solved.add(i);
        $$('#dq .choice', el).forEach(x => { x.disabled = true; if (x !== b) x.classList.add('dim'); });
        b.classList.add('picked');
        const sb = $(`.sus[data-i="${i}"]`, el);
        sb.innerHTML = `<s>${esc(it.printed)}</s> ${esc(it.fixed)}`; sb.classList.add('solved'); sb.disabled = true;
        $('#dq .inline-reply', el).textContent = lang === 'hu' ? 'Megvan!' : 'Got it!';
        if (solved.size === play.items.length) {
          const n = play.items.length, az = n === 1 || n === 5 ? 'az' : 'a';
          done(mistakes === 0
            ? bi(`Mind ${az} ${n} rejtélyt elsőre megfejtetted – igazi krónikás vagy!`, `You solved all ${n} first time – a true chronicler!`)
            : bi(`Mind ${az} ${n} név a helyére került (${mistakes} téves tipp után).`, `All ${n} names are sorted (after ${mistakes} wrong guess${mistakes === 1 ? '' : 'es'}).`),
            { goodwill: Math.max(0, n - mistakes) });
        } else {
          const next = play.items.findIndex((_, k) => !solved.has(k));
          const nb = document.createElement('button'); nb.className = 'btn small'; nb.type = 'button';
          nb.textContent = lang === 'hu' ? 'Következő név →' : 'Next name →';
          nb.onclick = () => open(next);
          $('#dq', el).appendChild(nb);
        }
      });
    };
    $$('.sus', el).forEach(b => b.onclick = () => open(+b.dataset.i));
    open(0);
  };

  // ── Wiring ────────────────────────────────────────────────
  $('#brand').onclick = () => go('title');
  $('#archiveBtn').onclick = () => openArchive();
  $('#langBtn').onclick = () => {
    lang = lang === 'hu' ? 'en' : 'hu';
    store.set(LANG_KEY, lang);
    const archiveOpen = !$('#archive').hidden;
    render();
    if (archiveOpen) openArchive();
  };
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#archive').hidden) closeArchive(); });

  // Keep the diary open on the same page when a new version of the artifact loads.
  const hot = window.claude?.hot;
  hot?.snapshot?.(() => ({ S, lang, view, Q }));
  function start(d) {
    if (d && d.S && typeof d.S.scene === 'number') { S = { act: 0, cards: [], ...d.S }; view = d.view || 'title'; }
    if (d && (d.lang === 'en' || d.lang === 'hu')) lang = d.lang;
    if (d && d.Q && Array.isArray(d.Q.items)) Q = d.Q;
    render();
  }
  if (hot?.ready) hot.ready(start); else start(hot?.data ?? {});
})();
