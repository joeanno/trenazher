/* Тренажёр AIS — интерфейс, сессии, хранение и синхронизация. Логика интервалов — в core.js. */
{
const C = globalThis.CORE;
const { MIN, DAY, MODS, PARTS, CV_MODS, JOB_MODS, NO, NEWMODS, TYPES, PLAN14, LABS10, esc, fmt, md, shuffle, dayKey, addDays, fmtIv, GEN, parseCard, accepted, kpHit, parseTheory, assignBlocks, DEFAULTS, sched } = C;
const KEY = 'ais-trainer-v1';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const LV = { J: 0, C: 1, E: 2 };
const ALL = C.ORDER.slice(); // все модули в порядке курса
const TH = globalThis.TT || {}; // конспекты модулей из data/theory*.js
const CASES = globalThis.TC || []; // кейсы-тикеты N2 из data/cases.js
const BLITZ = globalThis.TB || []; // блиц команд и портов из data/blitz.js
const QA50 = globalThis.TQA50 || []; // топ-50 вопросов и ответов FR из data/qa50.js
const mname = m => NO[m] + '. ' + MODS[m];
const lenLabel = n => n >= 60 ? n / 60 + ' ч' : n + ' мин';

// ---------- карточки ----------
const CARDS = [], BY = {};
const TFR = globalThis.TFR || {};
for (const pack of (globalThis.TQ || [])) {
  let pos = 0;
  for (const raw of pack[1]) {
    try {
      const c = parseCard(pack[0], raw);
      if (!BY[c.id]) {
        c.n = CARDS.length;
        c.fr = (TFR[pack[0]] && TFR[pack[0]][pos]) || null;
        CARDS.push(c); BY[c.id] = c;
      }
    } catch (e) { console.warn('Ошибка в карточке', pack[0], raw, e); }
    pos++;
  }
}
const PT = assignBlocks(CARDS, TH); // разобранные мини-блоки теории + привязка каждой карточки c.blk
const modBlocks = m => (PT[m] && PT[m].blocks) || [];

// ---------- состояние ----------
const fresh = () => ({ v: 1, cards: {}, days: {}, ms: {}, th: {}, cases: {}, plan: {}, labs: {}, qa50: {}, set: JSON.parse(JSON.stringify(DEFAULTS)), su: 0, ra: 0 });
// Настройки из старых версий получают новые модули включёнными.
function migrateSet(set) {
  if ((set.mv || 1) < 2) { set.mods = (set.mods || []).concat(NEWMODS.filter(m => m <= 29 && !(set.mods || []).includes(m))); set.mv = 2; }
  if ((set.mv || 1) < 3) { set.mods = set.mods || []; if (!set.mods.includes(30)) set.mods.push(30); set.mv = 3; }
  if ((set.mv || 1) < 4) { set.mods = set.mods || []; if (!set.mods.includes(31)) set.mods.push(31); set.mv = 4; }
  return set;
}
const setFrom = x => migrateSet(Object.assign(JSON.parse(JSON.stringify(DEFAULTS)), { mv: 1 }, x || {}));
function load() {
  let s = null; try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; }
  const f = fresh(); if (!s || typeof s !== 'object') return f;
  s.cards = s.cards || {}; s.days = s.days || {}; s.ms = s.ms || {}; s.th = s.th || {}; s.cases = s.cases || {}; s.plan = s.plan || {}; s.labs = s.labs || {}; s.qa50 = s.qa50 || {}; s.set = s.set ? setFrom(s.set) : f.set; s.su = s.su || 0; s.ra = s.ra || 0;
  return s;
}
let S = load();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* хранилище недоступно */ } };
// Тема: '' — как в системе, light — белый фон, dark — чёрный. Атрибут data-look перекрывает тему хоста.
const applyLook = () => { const t = S.set.theme, r = document.documentElement; if (t === 'light' || t === 'dark') r.dataset.look = t; else delete r.dataset.look; };
applyLook();
const today = () => dayKey(Date.now());
const day = k => S.days[k] || (S.days[k] = { n: 0, ok: 0, ms: 0, nw: 0 });
const newDone = () => (S.days[today()] || {}).nw || 0;
const inScope = (c, set) => { set = set || S.set; return set.mods.includes(c.m) && set.lvls.includes(c.lvl); };
const stOf = id => S.cards[id];
const isNewSt = st => !st || st.s === 0;

let SES = null, TIMER = 0, OTIMER = 0, OLEFT = 45;
const UI = { len: S.set.sessMin, mode: 'lesson', thFilter: 'all', blCat: 'all', blChoice: true, qaCat: 'all', qaOpenAll: false, frMode: !!S.set.frMode };

// ---------- озвучка FR (Web Speech API) и таймер 45 сек ----------
let spkBtn = null;
function stopSpeak() {
  try { if (globalThis.speechSynthesis) speechSynthesis.cancel(); } catch (e) { /* ignore */ }
  if (spkBtn) { spkBtn.classList.remove('on'); spkBtn = null; }
}
function speakFr(text, btn) {
  if (!globalThis.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
    toast('Озвучка не поддерживается этим браузером'); return;
  }
  const same = spkBtn && spkBtn === btn;
  stopSpeak();
  if (same || !text) return;
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'fr-FR'; u.rate = 0.92;
    const vs = speechSynthesis.getVoices ? speechSynthesis.getVoices() : [];
    const fr = vs.find(v => /^fr[-_]?FR/i.test(v.lang)) || vs.find(v => /^fr/i.test(v.lang));
    if (fr) u.voice = fr;
    spkBtn = btn; btn.classList.add('on');
    const off = () => { if (spkBtn === btn) { btn.classList.remove('on'); spkBtn = null; } };
    u.onend = off; u.onerror = off;
    speechSynthesis.speak(u);
  } catch (e) { toast('Не удалось запустить озвучку'); }
}
const isMostlyFr = s => {
  const lat = (String(s || '').match(/[A-Za-zÀ-ÿ]/g) || []).length;
  const cyr = (String(s || '').match(/[А-Яа-яЁё]/g) || []).length;
  return lat >= 20 && lat > cyr * 1.4;
};
function stopOralTimer() { clearInterval(OTIMER); OTIMER = 0; }
function drawOralTimer() {
  const box = $('#otimer'), t = $('#ot-val'), st = $('#ot-st');
  if (!box || !t) return;
  t.textContent = '0:' + String(Math.max(0, OLEFT)).padStart(2, '0');
  box.classList.toggle('warn', OLEFT > 0 && OLEFT <= 15);
  box.classList.toggle('over', OLEFT <= 0);
  if (st) st.textContent = OLEFT <= 0 ? 'Время вышло — сверь с эталоном!' : OTIMER ? 'Говори чётко и спокойно…' : 'Тренировка устного ответа (30–45 сек)';
}
function toggleOralTimer() {
  const b = $('#ot-go');
  if (OTIMER) { stopOralTimer(); if (b) b.textContent = '▶ Продолжить'; drawOralTimer(); return; }
  if (OLEFT <= 0) OLEFT = 45;
  if (b) b.textContent = '⏸ Пауза';
  drawOralTimer();
  OTIMER = setInterval(() => {
    OLEFT--;
    drawOralTimer();
    if (OLEFT <= 0) { stopOralTimer(); if (b) b.textContent = '↺ Ещё 45 сек'; }
  }, 1000);
}
const STUDY_PANES = ['card', 'theory', 'blk-done', 'case-box', 'blitz-box', 'exam-box', 'exam-sum', 'wait'];
function showStudyPane(id) {
  if (id !== 'card' && id !== 'exam-box') stopOralTimer();
  for (const x of STUDY_PANES) { const el = $('#' + x); if (el) el.hidden = x !== id; }
}

// порядок активных модулей (если выбран пресет CV или работы — сохраняем его приоритетный порядок)
function isCvPreset(mods) {
  return mods && mods.length === CV_MODS.length && CV_MODS.every(m => mods.includes(m));
}
function isJobPreset(mods) {
  return mods && mods.length === JOB_MODS.length && JOB_MODS.every(m => mods.includes(m));
}
function activeOrder() {
  if (isCvPreset(S.set.mods)) return CV_MODS.slice();
  return isJobPreset(S.set.mods) ? JOB_MODS.slice() : ALL.filter(m => S.set.mods.includes(m));
}
function blockCards(m, blkIdx, onlyPending) {
  const t = today();
  const all = CARDS.filter(c => c.m === m && c.blk === blkIdx && S.set.lvls.includes(c.lvl) && !(stOf(c.id) && stOf(c.id).sus))
    .sort((a, b) => LV[a.lvl] - LV[b.lvl] || a.n - b.n);
  if (!onlyPending) return all;
  const pend = all.filter(c => { const st = stOf(c.id); return isNewSt(st) || st.s !== 2 || dayKey(st.due) <= t; });
  return pend.length ? pend : all;
}
function blockDoneCount(m, blkIdx) {
  let tot = 0, st = 0;
  for (const c of CARDS) if (c.m === m && c.blk === blkIdx && S.set.lvls.includes(c.lvl)) { tot++; if (!isNewSt(stOf(c.id))) st++; }
  return { tot, st };
}
function nextLessonTarget() {
  const ord = activeOrder();
  if (!ord.length) return null;
  for (const m of ord) {
    const bs = modBlocks(m);
    for (let i = 0; i < bs.length; i++) {
      const cs = CARDS.filter(c => c.m === m && c.blk === i && S.set.lvls.includes(c.lvl) && !(stOf(c.id) && stOf(c.id).sus));
      if (cs.some(c => isNewSt(stOf(c.id)))) return { m, blk: i };
    }
  }
  const t = today();
  for (const m of ord) {
    const bs = modBlocks(m);
    for (let i = 0; i < bs.length; i++) {
      const cs = CARDS.filter(c => c.m === m && c.blk === i && S.set.lvls.includes(c.lvl) && !(stOf(c.id) && stOf(c.id).sus));
      if (cs.some(c => { const st = stOf(c.id); return st && (st.s !== 2 || dayKey(st.due) <= t); })) return { m, blk: i };
    }
  }
  return { m: ord[0], blk: 0 };
}
function nextBlockAfter(m, blkIdx) {
  const bs = modBlocks(m);
  if (blkIdx + 1 < bs.length) return { m, blk: blkIdx + 1 };
  const ord = activeOrder(), pos = ord.indexOf(m);
  if (pos >= 0 && pos + 1 < ord.length) return { m: ord[pos + 1], blk: 0 };
  return null;
}

// ---------- навигация ----------
const VIEWS = ['start', 'train', 'theory', 'plan', 'qa50', 'cheat', 'progress', 'cards', 'prefs', 'howto'];
function route() {
  const h = location.hash.slice(1);
  // Прямые ссылки на запуск режимов (для нулевой страницы START_HERE.html)
  if (h === 'cv' || h === 'cv-fr' || h === 'exam' || h === 'blitz' || h === 'cases') {
    stopSpeak();
    for (const x of VIEWS) $('#v-' + x).hidden = x !== 'train';
    $$('nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#train'));
    if (h === 'cv' || h === 'cv-fr') { UI.frMode = h === 'cv-fr'; S.set.mods = CV_MODS.slice(); touchSet(); UI.mode = 'lesson'; startSession('lesson', UI.len); }
    else if (h === 'exam') { UI.mode = 'exam'; startSession('exam', 15); }
    else if (h === 'blitz') { UI.mode = 'blitz'; startSession('blitz', UI.len); }
    else if (h === 'cases') { UI.mode = 'cases'; startSession('cases', UI.len); }
    return;
  }
  const v = VIEWS.includes(h) ? h : 'train';
  stopSpeak();
  for (const x of VIEWS) $('#v-' + x).hidden = x !== v;
  $$('nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + v));
  if (v === 'train') { if (!SES) showHome(); }
  else if (v === 'theory') renderTheoryList();
  else if (v === 'plan') renderPlan();
  else if (v === 'qa50') renderQa50();
  else if (v === 'progress') renderProgress();
  else if (v === 'cards') renderCards(true);
  else if (v === 'prefs') renderPrefs();
}
const panel = p => { for (const x of ['home', 'study', 'sum']) $('#' + x).hidden = x !== p; };
let toastT = 0;
function toast(t) { const el = $('#toast'); el.textContent = t; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, 3200); }
const mmss = ms => { const s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const plural = (n, a, b, c) => { const m10 = n % 10, m100 = n % 100; return n + ' ' + (m10 === 1 && m100 !== 11 ? a : m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20) ? b : c); };

// ---------- подсчёты ----------
function scan(set) {
  const now = Date.now(), t = dayKey(now);
  const r = { rev: 0, learn: 0, fresh: 0, total: 0, byMod: {} };
  for (const c of CARDS) {
    if (!inScope(c, set)) continue;
    const st = stOf(c.id), bm = r.byMod[c.m] || (r.byMod[c.m] = { due: 0, fresh: 0, total: 0 });
    r.total++; bm.total++;
    if (st && st.sus) continue;
    if (isNewSt(st)) { r.fresh++; bm.fresh++; }
    else if (st.s === 2) { if (dayKey(st.due) <= t) { r.rev++; bm.due++; } }
    else { r.learn++; bm.due++; }
  }
  r.newAvail = Math.min(r.fresh, Math.max(0, S.set.newPerDay - newDone()));
  return r;
}
function streak() {
  let k = today(), n = 0;
  if (!(S.days[k] && S.days[k].n)) k = addDays(k, -1);
  while (S.days[k] && S.days[k].n) { n++; k = addDays(k, -1); }
  return n;
}
function forecast(days) {
  const t = today(), out = Array(days).fill(0);
  for (const c of CARDS) {
    if (!inScope(c)) continue;
    const st = stOf(c.id); if (!st || st.s === 0 || st.sus) continue;
    const k = st.s === 2 ? dayKey(st.due) : t;
    let i = 0; while (i < days && addDays(t, i) < k) i++;
    if (i < days) out[i]++;
  }
  return out;
}
const colBars = (arr, labels) => { const mx = Math.max(1, ...arr); return arr.map((v, i) => '<div title="' + esc(labels[i]) + ': ' + v + '"><span>' + (v || '') + '</span><i style="height:' + Math.round(v / mx * 100) + '%"></i></div>').join(''); };

// ---------- главная ----------
const MODE_NOTE = {
  lesson: 'Пошаговое обучение: короткий блок теории (1–2 мин) → сразу карточки ровно по нему → следующий блок. Теория встроена в каждую карточку, а ответы идут в общий прогресс.',
  srs: 'Интервальное повторение (SM-2): возвращает изученное в нужный день + добавляет новые карточки. Ошибки возвращаются в этой же сессии.',
  exam: 'Симулятор технического интервью (10 вопросов за 15 минут без подсказок): 2 CV/RH, 1 подсеть, 2 блица, 1 тикет N2 и 4 вопроса по сетям/AD/Linux/M365. В конце — вердикт по зонам.',
  cases: 'Интерактивный симулятор 16 реальных тикетов поддержки N2: выбираешь команду диагностики → смотришь вывод терминала → ставишь диагноз и чинишь.',
  blitz: 'Быстрый тренажёр рефлексов (5 мин в день): 16 главных портов, команды Windows/PowerShell, Linux, Cisco IOS и Windows Event ID.',
  subnet: 'Бесконечные задачи на подсети, маски и IPv6. Каждая задача — с новыми числами.',
  oral: 'Открытые вопросы собеседования: таймер 45 сек для ответа вслух + озвучка 🔊 FR и сверка с эталоном по ключевым пунктам.',
  weak: '40 карточек, на которых ты ошибался чаще всего.'
};
function showHome() {
  panel('home');
  const k = scan();
  $('#n-rev').textContent = k.rev; $('#n-learn').textContent = k.learn; $('#n-new').textContent = k.newAvail;
  let title;
  if (!CARDS.length) title = 'Карточки не загрузились';
  else if (k.rev + k.learn + k.newAvail === 0) title = k.total ? 'На сегодня всё повторено' : 'Выбери модули ниже';
  else title = 'Сегодня: ' + plural(k.rev + k.learn, 'повторение', 'повторения', 'повторений') + ' и ' + plural(k.newAvail, 'новая', 'новые', 'новых');
  $('#h-title').textContent = title;
  $$('#lens .chip').forEach(b => b.classList.toggle('on', Number(b.dataset.len) === UI.len));
  $$('#langs .chip').forEach(b => b.classList.toggle('on', (b.dataset.fr === '1') === !!UI.frMode));
  $$('#modes .chip').forEach(b => b.classList.toggle('on', b.dataset.mode === UI.mode));
  $('#mode-note').textContent = MODE_NOTE[UI.mode];
  const all = scan({ mods: ALL, lvls: S.set.lvls });
  $('#parts').innerHTML = PARTS.map((p, i) => '<button class="ghost" data-part="' + i + '">' + esc(p[0]) + ' (' + NO[p[1][0]] + '–' + NO[p[1][p[1].length - 1]] + ')</button>').join('');
  $('#modchips').innerHTML = ALL.map(m => { const b = all.byMod[m] || { due: 0, fresh: 0, total: 0 }; return '<button class="chip' + (S.set.mods.includes(m) ? ' on' : '') + '" data-m="' + m + '">' + esc(mname(m)) + '<small>' + (b.total ? b.due + '/' + b.fresh : '—') + '</small></button>'; }).join('');
  const modLabel = isCvPreset(S.set.mods) ? '🎯 Только моё CV (2 модуля)' : isJobPreset(S.set.mods) ? '⚡ Приоритет для работы (' + JOB_MODS.length + ' модулей)' : S.set.mods.length === ALL.length ? 'все ' + ALL.length : S.set.mods.length ? S.set.mods.map(m => NO[m]).sort((a, b) => a - b).join(', ') : 'не выбраны';
  $('#mods-sum').textContent = 'Модули: ' + modLabel + ' · на чипе «к повторению / новых»';
  // прогресс мини-курса по CV
  let cvSt = 0, cvTot = 0;
  for (const c of CARDS) if (CV_MODS.includes(c.m) && S.set.lvls.includes(c.lvl)) { cvTot++; if (!isNewSt(stOf(c.id))) cvSt++; }
  const cvPct = cvTot ? Math.round(cvSt / cvTot * 100) : 0;
  if ($('#cv-prog i')) $('#cv-prog i').style.width = cvPct + '%';
  if ($('#cv-note')) $('#cv-note').textContent = 'Освоено/начато ' + cvSt + ' из ' + cvTot + ' карточек по CV (' + cvPct + '%). 1 клик — и идёшь блок за блоком.';
  // следующий шаг по плану (конкретный модуль и мини-блок)
  const tgt = nextLessonTarget();
  $('#cur').hidden = !tgt;
  if (tgt) {
    const bs = modBlocks(tgt.m), blk = bs[tgt.blk];
    let st = 0, tot = 0; for (const c of CARDS) if (c.m === tgt.m && inScope(c)) { tot++; if (!isNewSt(stOf(c.id))) st++; }
    const bd = blockDoneCount(tgt.m, tgt.blk);
    $('#cur-name').textContent = mname(tgt.m);
    $('#cur-block').textContent = blk ? 'Блок ' + (tgt.blk + 1) + ' из ' + bs.length + ': «' + blk.title + '» (' + plural(bd.tot, 'карточка', 'карточки', 'карточек') + ')' : '';
    const pct = tot ? Math.round(st / tot * 100) : 0;
    $('#cur-prog i').style.width = pct + '%';
    $('#cur-note').textContent = 'В модуле начато ' + st + ' из ' + tot + ' карточек (' + pct + '%). Сначала откроется теория блока, сразу за ней — его карточки.';
    $('#cur-th').dataset.th = tgt.m; $('#cur-th').hidden = !TH[tgt.m];
  }
  const len = UI.len ? ' · ' + lenLabel(UI.len) : '';
  $('#go').textContent = { lesson: 'Начать урок (теория → карточки)', srs: 'Повторение (SM-2)', exam: 'Начать экзамен (10 вопросов · 15 мин)', cases: 'Открыть кейсы N2 (' + Object.keys(S.cases || {}).length + '/' + CASES.length + ')', blitz: 'Запустить блиц команд и портов', subnet: 'Решать подсети', oral: 'Пробное собеседование', weak: 'Разобрать слабые места' }[UI.mode] + (['cases', 'exam'].includes(UI.mode) ? '' : len);
  $('#go').disabled = !CARDS.length;
  const fc = forecast(14), t = today();
  $('#fc').innerHTML = colBars(fc, fc.map((_, i) => addDays(t, i)));
  const sk = streak();
  $('#streak').textContent = plural(sk, 'день', 'дня', 'дней');
  const td = S.days[t];
  $('#streak-note').textContent = td && td.n ? 'Сегодня ' + plural(td.n, 'ответ', 'ответа', 'ответов') + ', верно ' + Math.round(td.ok / td.n * 100) + '%.' : 'Сегодня ещё не занимался — даже 10 минут сохраняют серию.';
}

// ---------- сессия ----------
function startSession(mode, lenMin, opt) {
  const now = Date.now();
  SES = { mode, t0: now, lim: mode === 'exam' ? 15 * MIN : (lenMin ? lenMin * MIN : 0), n: 0, good: 0, ms: 0, mods: {}, wrong: [], newN: 0, last: null, sinceNew: 0, extraNew: 0, q: [], retry: {}, rnd: {}, timeUp: false, waiting: false, ended: false, lesson: null };
  if (mode === 'exam') {
    $('#s-time').classList.remove('up');
    panel('study'); clearInterval(TIMER); TIMER = setInterval(tick, 1000); tick();
    return startExam();
  }
  if (mode === 'cases') {
    if (!CASES.length) { SES = null; toast('Кейсы не загрузились'); return; }
    $('#s-time').classList.remove('up');
    panel('study'); clearInterval(TIMER); TIMER = setInterval(tick, 1000); tick();
    let idx = opt && opt.caseId ? CASES.findIndex(x => x.id === opt.caseId) : CASES.findIndex(x => !S.cases[x.id]);
    if (idx < 0) idx = 0;
    return openCase(idx);
  }
  if (mode === 'blitz') {
    if (!BLITZ.length) { SES = null; toast('Блиц-база не загрузилась'); return; }
    $('#s-time').classList.remove('up');
    panel('study'); clearInterval(TIMER); TIMER = setInterval(tick, 1000); tick();
    return startBlitz(opt && opt.cat ? opt.cat : UI.blCat);
  }
  if (mode === 'lesson') {
    const tgt = opt || nextLessonTarget();
    if (!tgt) { SES = null; toast('Выбери хотя бы один модуль'); return; }
    $('#s-time').classList.remove('up');
    panel('study'); clearInterval(TIMER); TIMER = setInterval(tick, 1000); tick();
    return beginLessonBlock(tgt.m, tgt.blk, !!opt);
  }
  if (mode === 'weak' || mode === 'oral') {
    SES.q = practicePool(mode);
    if (!SES.q.length) { SES = null; toast(mode === 'weak' ? 'Слабых мест пока нет — сначала пройди уроки или повторения' : 'В выбранных модулях нет вопросов собеседования'); return; }
  }
  if (mode === 'subnet' && !CARDS.some(c => c.t === 'g')) { SES = null; toast('Задачи-генераторы не загрузились'); return; }
  $('#s-time').classList.remove('up');
  panel('study'); clearInterval(TIMER); TIMER = setInterval(tick, 1000); tick();
  next();
}
function beginLessonBlock(m, blkIdx, includeAll) {
  const bs = modBlocks(m);
  const idx = bs.length ? Math.max(0, Math.min(blkIdx, bs.length - 1)) : 0;
  const cs = blockCards(m, idx, !includeAll);
  SES.lesson = { m, blk: idx, total: cs.length, done: 0, ok: 0, includeAll: !!includeAll };
  SES.q = cs.map(c => c.id);
  SES.retry = {};
  SES.last = null;
  SES.cur = null;
  $('#blk-done').hidden = true;
  openBlockTheory(m, idx);
}
function practicePool(mode) {
  let pool = CARDS.filter(c => inScope(c) && !(stOf(c.id) && stOf(c.id).sus));
  if (mode === 'oral') return shuffle(pool.filter(c => c.t === 'q')).map(c => c.id);
  const score = c => { const s = stOf(c.id); return s.l * 3 + (2.5 - s.e) * 10 + (s.s === 1 || s.s === 3 ? 4 : 0); };
  pool = pool.filter(c => { const s = stOf(c.id); return s && s.s !== 0 && (s.l > 0 || s.e < 2.5 || s.s === 3); });
  pool.sort((a, b) => score(b) - score(a));
  return shuffle(pool.slice(0, 40)).map(c => c.id);
}
function firstNew(nw) {
  if (S.set.order === 'mix') return nw[Math.floor(Math.random() * nw.length)];
  let best = nw[0];
  for (const c of nw) if (NO[c.m] < NO[best.m] || (c.m === best.m && (LV[c.lvl] < LV[best.lvl] || (LV[c.lvl] === LV[best.lvl] && c.n < best.n)))) best = c;
  return best;
}
function nextNewCard() {
  if (S.set.order === 'mix') return null;
  const nw = CARDS.filter(c => inScope(c) && isNewSt(stOf(c.id)) && !(stOf(c.id) && stOf(c.id).sus));
  return nw.length ? firstNew(nw) : null;
}
function pickSrs() {
  const now = Date.now(), t = dayKey(now), ld = [], ls = [], rv = [], nw = [];
  for (const c of CARDS) {
    if (!inScope(c)) continue;
    const st = stOf(c.id);
    if (st && st.sus) continue;
    if (isNewSt(st)) nw.push(c);
    else if (st.s === 2) { if (dayKey(st.due) <= t) rv.push(c); }
    else if (st.due <= now) ld.push(c);
    else ls.push(c);
  }
  const due = c => stOf(c.id).due, notLast = c => c.id !== SES.last;
  ld.sort((a, b) => due(a) - due(b));
  let c = ld.find(notLast);
  if (c) return { card: c };
  const canNew = S.set.newPerDay + SES.extraNew - newDone() > 0 && nw.length > 0;
  if (rv.length) {
    if (canNew && SES.sinceNew >= 3) return { card: firstNew(nw) };
    const rk = x => SES.rnd[x.id] || (SES.rnd[x.id] = Math.random());
    rv.sort((a, b) => { const da = dayKey(due(a)), db = dayKey(due(b)); return da < db ? -1 : da > db ? 1 : rk(a) - rk(b); });
    c = rv.find(notLast);
    if (c) return { card: c };
  }
  if (canNew) return { card: firstNew(nw) };
  if (ld.length) return { card: ld[0] };
  if (rv.length) return { card: rv[0] };
  // Всё на сегодня пройдено, а время занятия ещё есть: добираем новые сверх лимита, но не больше ещё одного дневного лимита.
  const left = SES.lim ? SES.lim - (now - SES.t0) : 0;
  if (nw.length && left > 3 * MIN && newDone() < 2 * S.set.newPerDay + SES.extraNew) {
    if (!SES.bonus) { SES.bonus = true; toast('Повторения на сегодня закончились — добавляю новые карточки, пока идёт время'); }
    return { card: firstNew(nw) };
  }
  if (ls.length) {
    ls.sort((a, b) => due(a) - due(b));
    const o = ls.find(notLast);
    if (o && due(o) - now <= 20 * MIN) return { card: o };
    return { wait: due(ls[0]) - now, card: ls[0] };
  }
  return null;
}
function pickPractice() {
  if (SES.mode === 'subnet') {
    // очередь всегда с запасом: ошибочный тип задачи вернётся через 2 других, а не сразу
    const gens = CARDS.filter(c => c.t === 'g' && (S.set.gens || []).includes(c.gen));
    const list = gens.length ? gens : CARDS.filter(c => c.t === 'g');
    while (SES.q.length < 4) {
      const tail = SES.q.length ? SES.q[SES.q.length - 1] : SES.last;
      let c = list[Math.floor(Math.random() * list.length)];
      if (list.length > 1 && c.id === tail) c = list[(list.indexOf(c) + 1) % list.length];
      SES.q.push(c.id);
    }
  }
  while (SES.q.length && !BY[SES.q[0]]) SES.q.shift();
  if (!SES.q.length) return null;
  if (SES.q.length > 1 && SES.q[0] === SES.last) { const x = SES.q.shift(); SES.q.splice(1, 0, x); }
  return BY[SES.q.shift()];
}
function next() {
  if (!SES) return;
  SES.waiting = false; showStudyPane('card');
  if (SES.timeUp) return finish(false);
  let c = null;
  if (SES.mode === 'srs') {
    const p = pickSrs();
    if (!p) return finish(true);
    if (p.wait) return showWait(p);
    c = p.card;
    // первая новая карточка модуля: сначала теория конкретного мини-блока (или модуля)
    if (isNewSt(stOf(c.id)) && TH[c.m] && !S.th[c.m] && !S.th[c.m + ':' + c.blk]) return openBlockTheory(c.m, c.blk, c);
  } else if (SES.mode === 'lesson') {
    c = pickPractice();
    if (!c) return showBlockDone();
  } else {
    c = pickPractice();
    if (!c) return finish(true);
  }
  show(c);
}
function showBlockDone() {
  const L = SES.lesson;
  if (!L) return finish(true);
  S.th[L.m + ':' + L.blk] = Date.now();
  const bs = modBlocks(L.m), blk = bs[L.blk];
  if (L.blk + 1 >= bs.length) S.th[L.m] = Date.now();
  save(); markDirty();
  showStudyPane('blk-done');
  $('#bd-mod').textContent = 'Модуль ' + mname(L.m) + ' · Блок ' + (L.blk + 1) + ' из ' + Math.max(1, bs.length);
  $('#bd-title').textContent = '✓ Блок «' + (blk ? blk.title : MODS[L.m]) + '» пройден!';
  const pct = L.done ? Math.round(L.ok / L.done * 100) : 100;
  $('#bd-note').textContent = L.total ? 'Решено карточек: ' + L.done + ', верно с первой попытки: ' + pct + '%. Все ответы сохранены в интервальное повторение (SM-2).' : 'Теория блока прочитана.';
  const nxt = nextBlockAfter(L.m, L.blk);
  const bNext = $('#bd-next');
  if (nxt) {
    const nbs = modBlocks(nxt.m), nblk = nbs[nxt.blk];
    bNext.hidden = false;
    bNext.textContent = nxt.m === L.m
      ? 'Следующий блок: ' + (nxt.blk + 1) + '. ' + (nblk ? nblk.title : '') + ' →'
      : 'Следующий модуль: ' + mname(nxt.m) + ' →';
    bNext.dataset.nm = nxt.m; bNext.dataset.nb = nxt.blk;
  } else {
    bNext.hidden = true;
  }
  $('#bd-retry').hidden = !L.total;
  sbar();
}
function showWait(p) {
  SES.waiting = true; SES.waitUntil = Date.now() + p.wait; SES.waitCard = p.card;
  showStudyPane('wait'); $('#w-left').textContent = mmss(p.wait);
}
function tick() {
  if (!SES || SES.ended) return;
  const el = Date.now() - SES.t0;
  $('#s-time').textContent = mmss(el) + (SES.lim ? ' / ' + mmss(SES.lim) : '');
  if (SES.lim && el >= SES.lim && !SES.timeUp) { SES.timeUp = true; $('#s-time').classList.add('up'); if (SES.waiting) finish(false); if (SES.mode === 'exam' && SES.ex && !SES.ex.finished) showExamSummary(true); }
  if (SES.waiting) { const left = SES.waitUntil - Date.now(); if (left <= 0) next(); else $('#w-left').textContent = mmss(left); }
}
function sbar() {
  if (SES.mode === 'exam' && SES.ex) {
    $('#s-cnt').innerHTML = 'Экзамен: <b>' + Math.min(SES.ex.idx + 1, SES.ex.items.length) + '/' + SES.ex.items.length + '</b>';
    $('#s-left').innerHTML = 'верно <b>' + SES.ex.ok + '</b>';
    return;
  }
  if (SES.mode === 'cases') {
    const solved = Object.keys(S.cases || {}).length;
    $('#s-cnt').innerHTML = 'Кейсов решено: <b>' + solved + '/' + CASES.length + '</b>';
    $('#s-left').innerHTML = SES.cs ? 'тикет <b>#' + (SES.cs.idx + 1) + '</b> · шаг <b>' + Math.min(SES.cs.step + 1, CASES[SES.cs.idx].steps.length) + '/' + CASES[SES.cs.idx].steps.length + '</b>' : '';
    return;
  }
  if (SES.mode === 'blitz' && SES.bl) {
    $('#s-cnt').innerHTML = '🔥 Серия <b>' + SES.bl.streak + '</b> · <b>' + SES.bl.ok + '/' + SES.bl.n + '</b>';
    $('#s-left').innerHTML = 'режим «Команды и порты»';
    return;
  }
  let lrn = 0;
  if (SES.mode === 'srs') for (const c of CARDS) { const st = stOf(c.id); if (st && !st.sus && (st.s === 1 || st.s === 3) && inScope(c)) lrn++; }
  $('#s-cnt').innerHTML = '<b>' + SES.n + '</b> ' + plural(SES.n, 'ответ', 'ответа', 'ответов').replace(/^\d+ /, '') + (SES.n ? ' · <b>' + Math.round(SES.good / SES.n * 100) + '%</b> верно' : '');
  if (SES.mode === 'lesson' && SES.lesson) {
    const L = SES.lesson, bs = modBlocks(L.m), blk = bs[L.blk];
    $('#s-left').innerHTML = 'блок <b>' + (L.blk + 1) + '/' + Math.max(1, bs.length) + '</b>' + (blk ? ' · ' + esc(blk.title) : '') + ' · осталось <b>' + (SES.q.length + (SES.cur && !SES.graded && $('#theory').hidden && $('#blk-done').hidden ? 1 : 0)) + '</b>';
  } else {
    $('#s-left').innerHTML = SES.mode === 'srs' ? 'в изучении <b>' + lrn + '</b>' : SES.mode === 'subnet' ? 'режим «Подсети»' : 'в очереди <b>' + SES.q.length + '</b>';
  }
}

// ---------- показ карточки ----------
function show(c) {
  Object.assign(SES, { cur: c, inst: null, done: false, graded: false, res: false, shownAt: Date.now(), opts: null, seq: [], sel: new Set(), your: '' });
  sbar();
  const st = stOf(c.id), bs = modBlocks(c.m), blk = bs[c.blk];
  $('#c-mod').textContent = 'Модуль ' + mname(c.m);
  $('#c-blk').hidden = !blk; if (blk) $('#c-blk').textContent = blk.title;
  $('#c-type').textContent = TYPES[c.t] + (isNewSt(st) ? ' · новая' : '');
  $('#c-lvl').textContent = { J: 'junior', C: 'confirmé', E: 'expert' }[c.lvl] || c.lvl;
  $('#c-th').hidden = !TH[c.m]; $('#c-th').dataset.th = c.m;
  let kind = c.t, data = c, q = c.q;
  const useFr = !!(UI.frMode && c.fr);
  SES.useFr = useFr;
  if (c.t === 'g') { const inst = GEN[c.gen](); SES.inst = inst; data = inst; q = inst.q; kind = inst.c !== undefined ? 'm' : 'i'; }
  else if (useFr) { data = Object.assign({}, c, c.fr); q = data.q; }
  SES.kind = kind; SES.data = data;
  const lb = $('#c-lang');
  if (lb) {
    lb.hidden = !c.fr;
    if (c.fr) lb.textContent = useFr ? '🇷🇺 Перевести на RU' : '🇫🇷 Включить FR';
  }
  $('#q').innerHTML = (useFr ? '<button type="button" class="spk" data-spk="' + esc(q) + '" title="Послушать вопрос по-французски">🔊 FR</button> ' : '') + fmt(q) +
    (useFr ? '<details class="inline-th" style="margin:10px 0 0;font-weight:400"><summary>🇷🇺 Подсмотреть перевод вопроса на русский</summary><div class="small" style="padding-top:6px">' + fmt(c.q) + '</div></details>' : '');
  // Встроенная теория мини-блока прямо в карточке (подсказка до ответа, по умолчанию свёрнута)
  const hint = $('#c-hint');
  if (blk) {
    hint.hidden = false; hint.open = false;
    $('#c-hint-sum').textContent = '📖 Подсмотреть теорию блока: «' + blk.title + '»';
    $('#c-hint-body').innerHTML = blockHTML(c.m, c.blk, false);
  } else {
    hint.hidden = true;
  }
  $('#fb').hidden = true; $('#grades').hidden = true; $('#grades').innerHTML = '';
  const A = $('#ans');
  if (kind === 'm') {
    SES.opts = shuffle([data.c].concat(data.w));
    A.innerHTML = SES.opts.map((o, i) => '<button class="opt" data-i="' + i + '"><kbd>' + (i + 1) + '</kbd><span>' + fmt(o) + '</span></button>').join('');
  } else if (kind === 'x') {
    SES.opts = shuffle(data.c.concat(data.w));
    A.innerHTML = '<p class="mute small">Отметь все верные варианты, потом «Проверить».</p>' + SES.opts.map((o, i) => '<button class="opt" data-i="' + i + '"><kbd>' + (i + 1) + '</kbd><span>' + fmt(o) + '</span></button>').join('') + '<div class="btns"><button class="act" id="check">Проверить</button></div>';
  } else if (kind === 'i') {
    A.innerHTML = '<form class="inrow" id="f-in"><input id="in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Твой ответ" aria-label="Ответ"><button class="act" id="check">Проверить</button></form>';
    setTimeout(() => { const i = $('#in'); if (i) i.focus(); }, 30);
  } else if (kind === 'o') {
    let ord = shuffle(data.items.map((_, i) => i));
    for (let k = 0; k < 5 && data.items.length > 1 && ord.every((v, i) => v === i); k++) ord = shuffle(ord);
    SES.ord = ord;
    A.innerHTML = '<p class="mute small">Нажимай пункты в правильном порядке. Нажатие на пункт в ответе убирает его.</p><div class="seq" id="seq"></div><div class="pool" id="pool"></div><div class="btns"><button class="act" id="check" disabled>Проверить</button></div>';
    drawOrder();
  } else if (kind === 'q') {
    stopOralTimer(); OLEFT = 45;
    A.innerHTML = '<div class="otimer" id="otimer"><b id="ot-val">0:45</b><button type="button" id="ot-go">🎤 Ответить вслух (45 сек)</button><span class="mute" id="ot-st">Тренировка устного ответа (30–45 сек)</span></div>' +
      '<textarea id="ta" rows="5" placeholder="Можно не писать, а просто ответить вслух — потом нажми «Я ответил — показать эталон»."></textarea><div class="btns"><button class="act" id="reveal">Я ответил — показать эталон</button><button class="ghost" id="skipw">Не знаю</button></div>';
    setTimeout(() => { const t = $('#ta'); if (t && matchMedia('(min-width:700px)').matches) t.focus(); }, 30);
  }
}
function drawOrder() {
  const d = SES.data;
  $('#seq').innerHTML = SES.seq.map((k, i) => '<button class="opt" data-s="' + i + '"><kbd>' + (i + 1) + '</kbd><span>' + fmt(d.items[k]) + '</span></button>').join('');
  const left = SES.ord.filter(k => !SES.seq.includes(k));
  $('#pool').innerHTML = left.map((k, i) => '<button class="opt" data-k="' + k + '"><kbd>' + (i + 1) + '</kbd><span>' + fmt(d.items[k]) + '</span></button>').join('');
  $('#check').disabled = SES.seq.length !== d.items.length;
}
function done(ok, html, cls) {
  SES.done = true; SES.res = ok;
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  $('#c-hint').hidden = true;
  const c = SES.cur, ex = SES.inst ? SES.inst.ex : (SES.data && SES.data.ex != null ? SES.data.ex : c.ex), bs = modBlocks(c.m), blk = bs[c.blk];
  const autoOpen = !ok && cls !== 'oral';
  const frBox = (c.fr && c.fr.say && cls !== 'oral')
    ? '<p class="fr" style="margin:10px 0 6px"><button type="button" class="spk" data-spk="' + esc(c.fr.say) + '">🔊 FR</button> <b>' + (SES.useFr ? 'Phrase d\'entretien :' : 'Как сказать по-французски:') + '</b> « ' + esc(c.fr.say) + ' »</p>'
    : '';
  const ruHint = (SES.useFr && c.ex && cls !== 'oral') ? '<p class="small mute" style="margin:4px 0 0">🇷🇺 ' + fmt(c.ex) + '</p>' : '';
  const blkBox = blk ? '<details class="inline-th fb-th"' + (autoOpen ? ' open' : '') + '><summary>' +
    (autoOpen ? '📖 Теория по этому вопросу: «' + esc(blk.title) + '»' : '📖 Повторить теорию блока: «' + esc(blk.title) + '»') +
    '</summary><div class="theory">' + blockHTML(c.m, c.blk, true) + '</div></details>' : '';
  const F = $('#fb'); F.hidden = false; F.className = 'fb ' + (cls || (ok ? 'ok' : 'bad'));
  F.innerHTML = (cls === 'oral' ? '' : '<p class="verdict">' + (ok ? 'Верно' : 'Неверно') + '</p>') + (html || '') + (ex ? '<p>' + fmt(ex) + '</p>' : '') + frBox + ruHint +
    blkBox + (TH[c.m] ? '<p class="src"><button class="link" data-th="' + c.m + '">Весь конспект модуля «' + esc(MODS[c.m]) + '»</button></p>' : '');
  if (cls === 'oral') return;
  showGrades(ok ? 3 : 1, ok);
}
const applies = (st, g, now) => SES.mode === 'srs' || isNewSt(st) || g === 1 || (st.s !== 2 && st.due <= now);
function preview(st, g, now) { return applies(st, g, now) ? fmtIv(sched(st, g, now, S.set, false).due - now) : 'срок не меняется'; }
function showGrades(rec, ok) {
  const G = $('#grades'), st = stOf(SES.cur.id), now = Date.now(), lab = ['', 'Снова', 'Трудно', 'Хорошо', 'Легко'];
  const gs = ok ? [1, 2, 3, 4] : [1];
  G.className = 'grades' + (ok ? '' : ' one'); G.hidden = false;
  G.innerHTML = gs.map(g => '<button class="g g' + g + (g === rec ? ' rec' : '') + '" data-g="' + g + '"><span><kbd>' + g + '</kbd> ' + lab[g] + '</span><small>' + preview(st, g, now) + '</small></button>').join('') +
    (!ok && SES.kind === 'i' ? '<button class="link" id="override">Мой ответ верный, просто записан иначе — засчитать</button>' : '');
  SES.rec = rec;
}

// ---------- теория ----------
const thHTML = m => md(TH[m]);
function blockHTML(m, blkIdx, withMeta) {
  const pt = PT[m]; if (!pt) return '';
  const blk = pt.blocks[blkIdx];
  if (!blk) return thHTML(m);
  let h = (blkIdx === 0 && pt.intro ? md(pt.intro) : '') + md(blk.raw);
  if (withMeta) {
    if (pt.trap) h += md(pt.trap);
    if (pt.fr) h += md(pt.fr);
  }
  return h;
}
function openBlockTheory(m, blkIdx, card) {
  const bs = modBlocks(m), blk = bs[blkIdx];
  if (!blk) return openTheory(m, card);
  SES.th = { m, blk: blkIdx, card: card || null, full: false };
  showStudyPane('theory');
  $('#t-mod').textContent = 'Модуль ' + mname(m);
  $('#t-kind').textContent = 'Блок ' + (blkIdx + 1) + ' из ' + bs.length + ' · сначала теория';
  $('#t-title').textContent = blk.title;
  // Кликабельная полоска шагов по блокам модуля (в режиме урока)
  const stepsEl = $('#t-steps');
  if (SES.mode === 'lesson' && bs.length > 1) {
    stepsEl.hidden = false;
    stepsEl.innerHTML = bs.map((b, i) => {
      const done = !!S.th[m + ':' + i];
      return '<button class="bstep' + (i === blkIdx ? ' on' : '') + (done ? ' done' : '') + '" data-jump-blk="' + m + ':' + i + '">' + (done ? '✓ ' : (i + 1) + '. ') + esc(b.title) + '</button>';
    }).join('');
  } else {
    stepsEl.hidden = true;
  }
  $('#t-body').innerHTML = blockHTML(m, blkIdx, true);
  const cnt = SES.mode === 'lesson' ? SES.q.length : 0;
  $('#t-go').textContent = SES.mode === 'lesson'
    ? (cnt ? 'Закрепить этот блок (' + plural(cnt, 'карточка', 'карточки', 'карточек') + ') →' : 'К следующему блоку →')
    : 'Понятно, к карточкам →';
  $('#t-full').hidden = false;
  sbar();
  try { window.scrollTo(0, 0); } catch (e) { /* нет прокрутки */ }
}
function openTheory(m, card, fromCase) {
  // card — новая карточка, перед которой теория открылась сама; без card — весь конспект модуля открыли кнопкой
  SES.th = { m, blk: null, card: card || null, full: true, fromCase: !!fromCase };
  showStudyPane('theory');
  $('#t-mod').textContent = 'Модуль ' + mname(m);
  $('#t-kind').textContent = card ? 'Новый модуль: сначала теория' : 'Весь конспект модуля';
  $('#t-title').textContent = MODS[m];
  $('#t-steps').hidden = true;
  $('#t-body').innerHTML = thHTML(m);
  $('#t-go').textContent = fromCase ? 'Вернуться к кейсу' : (card || (SES.mode === 'lesson' && !SES.cur)) ? 'Понятно, к карточкам' : 'Вернуться к карточке';
  $('#t-full').hidden = true;
  sbar();
  try { window.scrollTo(0, 0); } catch (e) { /* нет прокрутки */ }
}
function closeTheory() {
  if (!SES || !SES.th) return;
  const t = SES.th; SES.th = null;
  if (t.blk != null) { S.th[t.m + ':' + t.blk] = Date.now(); }
  if (t.full && !S.th[t.m]) { S.th[t.m] = Date.now(); }
  save(); markDirty();
  if (t.fromCase) { showStudyPane('case-box'); sbar(); return; }
  showStudyPane('card');
  if (t.card) { show(t.card); return; }
  if (SES.mode === 'lesson' && (!t.full || !SES.cur)) { next(); return; }
}
const OPEN_TH = new Set();
function renderTheoryList() {
  const f = UI.thFilter;
  $('#th-filter-cv').classList.toggle('on', f === 'cv');
  $('#th-filter-job').classList.toggle('on', f === 'job');
  $('#th-filter-all').classList.toggle('on', f === 'all');
  const renderMod = m => {
    let st = 0, tot = 0; for (const c of CARDS) if (c.m === m) { tot++; if (!isNewSt(stOf(c.id))) st++; }
    const pt = PT[m], bs = modBlocks(m);
    const body = pt && bs.length
      ? (pt.intro ? md(pt.intro) : '') + bs.map((b, i) => {
          const bd = blockDoneCount(m, i);
          const read = !!S.th[m + ':' + i];
          return '<div class="blk-card"><div class="blk-head"><h3>' + (read ? '✓ ' : (i + 1) + '. ') + esc(b.title) + ' <small class="mute" style="font-weight:400">(' + bd.st + '/' + bd.tot + ')</small></h3>' +
            '<button class="blk-act" data-start-blk="' + m + ':' + i + '">Учить этот блок →</button></div>' + md(b.raw) + '</div>';
        }).join('') + (pt.trap ? md(pt.trap) : '') + (pt.fr ? md(pt.fr) : '')
      : (TH[m] ? thHTML(m) : '<p class="mute">Конспекта пока нет.</p>');
    return '<details class="tmod" data-m="' + m + '"' + (OPEN_TH.has(m) ? ' open' : '') + '><summary><span>' + esc(mname(m)) + '</span><span style="display:flex;align-items:center;gap:8px"><small>начато ' + st + ' из ' + tot + '</small><button class="mod-go" data-start-mod="' + m + '">Учить →</button></span></summary>' +
      '<div class="theory">' + body + '</div></details>';
  };
  if (f === 'cv') {
    $('#th-list').innerHTML = '<h2 class="part">🎯 Мини-курс: Моё CV (пройди в первую очередь)</h2>' + CV_MODS.map(renderMod).join('');
  } else if (f === 'job') {
    $('#th-list').innerHTML = '<h2 class="part">⚡ Приоритетный порядок для первой работы</h2>' + JOB_MODS.map(renderMod).join('');
  } else {
    $('#th-list').innerHTML = PARTS.map(p => '<h2 class="part">' + esc(p[0]) + '</h2>' + p[1].map(renderMod).join('')).join('');
  }
}
function showTheoryIn(m) {
  OPEN_TH.add(m);
  if (location.hash !== '#theory') location.hash = '#theory'; else renderTheoryList();
  setTimeout(() => { const d = $('#th-list details[data-m="' + m + '"]'); if (d && d.scrollIntoView) d.scrollIntoView({ block: 'start' }); }, 30);
}

// ---------- проверка ответов ----------
function answerMcq(i) {
  if (SES.done) return;
  const ok = SES.opts[i] === SES.data.c;
  $$('#ans .opt').forEach((b, j) => { b.disabled = true; if (SES.opts[j] === SES.data.c) b.classList.add('right'); else if (j === i) b.classList.add('wrong'); });
  SES.your = SES.opts[i];
  done(ok, ok ? '' : '<p>Правильно: <b>' + fmt(SES.data.c) + '</b></p>');
}
function checkMulti() {
  if (SES.done) return;
  const right = new Set(SES.data.c);
  let ok = true;
  $$('#ans .opt').forEach((b, j) => {
    b.disabled = true; const isR = right.has(SES.opts[j]), sel = SES.sel.has(j);
    if (isR && sel) b.classList.add('right'); else if (!isR && sel) { b.classList.add('wrong'); ok = false; } else if (isR) { b.classList.add('miss'); ok = false; }
  });
  $('#check').disabled = true;
  SES.your = [...SES.sel].map(j => SES.opts[j]).join('; ');
  done(ok, ok ? '' : '<p>Верные варианты: <b>' + SES.data.c.map(fmt).join('; ') + '</b>. Пунктиром — пропущенные.</p>');
}
function checkInput() {
  if (SES.done) return;
  const inp = $('#in'), v = inp.value;
  if (!v.trim()) { inp.focus(); return; }
  const d = SES.data, ok = d.chk ? d.chk(v) : accepted(d.a, v);
  inp.readOnly = true; inp.classList.add(ok ? 'right' : 'wrong'); $('#check').disabled = true;
  SES.your = v;
  done(ok, ok ? (d.a.length > 1 ? '<p class="small mute">Принимаются варианты: ' + d.a.map(esc).join(' · ') + '</p>' : '') : '<p>Правильный ответ: <b>' + esc(d.a[0]) + '</b>' + (d.a.length > 1 ? ' <span class="mute small">(также: ' + d.a.slice(1).map(esc).join(' · ') + ')</span>' : '') + '</p>');
}
function checkOrder() {
  if (SES.done) return;
  const d = SES.data, ok = SES.seq.every((k, i) => k === i);
  $$('#seq .opt').forEach((b, i) => { b.disabled = true; b.classList.add(SES.seq[i] === i ? 'right' : 'wrong'); });
  $('#check').disabled = true;
  SES.your = SES.seq.map(k => d.items[k]).join(' → ');
  done(ok, ok ? '' : '<p>Правильный порядок:</p><ol>' + d.items.map(x => '<li>' + fmt(x) + '</li>').join('') + '</ol>');
}
function reveal(skip) {
  if (SES.done) return;
  stopOralTimer();
  const c = SES.data, text = skip ? '' : ($('#ta') ? $('#ta').value : '');
  const spokenOnly = !skip && !text.trim();
  SES.your = text;
  SES.oralSpoken = spokenOnly;
  const ta = $('#ta'); if (ta) ta.readOnly = true;
  $('#reveal').disabled = true; $('#skipw').disabled = true;
  const hits = c.kp.map(k => kpHit(k, text));
  const frBtn = isMostlyFr(c.ans) ? '<div style="margin-bottom:8px"><button type="button" class="spk" data-spk="' + esc(c.ans) + '">🔊 Прослушать ответ по-французски</button></div>' : '';
  const kpIntro = skip
    ? 'Ты нажал «Не знаю» — прочитай эталон и жми «Снова».'
    : (spokenOnly ? 'Ответил вслух? Сверься с эталоном: отметь пункты или сразу жми <b>Хорошо / Легко</b> ниже (любая кнопка кроме «Снова» засчитает ответ!).' : 'Отмечены пункты, найденные в тексте. Поправь галочки или сразу оцени себя ниже.');
  done(false, '<p class="verdict">Эталон для самопроверки</p><div class="model">' + frBtn + fmt(c.ans) + '</div>' +
    (c.kp.length ? '<p><b>Ключевые пункты.</b> ' + kpIntro + '</p><div class="kp" id="kp">' +
      c.kp.map((k, i) => '<label><input type="checkbox" data-k="' + i + '"' + (hits[i] ? ' checked' : '') + '><span>' + fmt(k.t) + '</span></label>').join('') +
      '</div><div style="margin:6px 0"><button type="button" class="ghost" id="kp-all" style="min-height:34px;padding:4px 10px;font-size:13px">✓ Отметить все пункты</button></div><p id="kp-score" class="small"></p>' : ''), 'oral');
  oralScore(skip);
}
function oralScore(fromSkip) {
  const boxes = $$('#kp input'), n = boxes.length, k = boxes.filter(b => b.checked).length;
  // Если отвечал вслух (поле пустое, не «Не знаю») и ещё не трогал галочки — не красим в красный и рекомендуем «Хорошо» (3)
  if (SES.oralSpoken && !fromSkip && k === 0) {
    SES.res = true;
    $('#fb').className = 'fb oral';
    if ($('#kp-score')) $('#kp-score').textContent = 'Оцени себя сам по эталону: «Снова» = ошибка, «Трудно / Хорошо / Легко» = засчитано верно.';
    showGrades(3, true);
    return;
  }
  const r = n ? k / n : 0, rec = fromSkip ? 1 : (r >= 0.85 ? 3 : r >= 0.5 ? 2 : 1);
  SES.res = !fromSkip && r >= 0.5;
  $('#fb').className = 'fb ' + (fromSkip ? 'bad' : (r >= 0.85 ? 'ok' : r >= 0.5 ? 'mid' : 'bad'));
  const fbt = $('#fb .fb-th'); if (fbt && (fromSkip || r < 0.5)) fbt.open = true;
  if ($('#kp-score')) $('#kp-score').textContent = 'Покрыто ' + k + ' из ' + n + ' пунктов (' + Math.round(r * 100) + '%). Предлагаемая оценка: ' + ['', 'Снова', 'Трудно', 'Хорошо'][rec] + '.';
  showGrades(rec, true);
}

// ---------- оценка ----------
function grade(g) {
  if (!SES || !SES.done || SES.graded) return;
  SES.graded = true;
  // В устных вопросах собеседования ('q') решение всегда за тобой: Трудно/Хорошо/Легко = верно, Снова = ошибка
  const c = SES.cur, now = Date.now(), st = stOf(c.id), isNew = isNewSt(st), ok = SES.kind === 'q' ? g !== 1 : (!!SES.res && g !== 1);
  S.cards[c.id] = applies(st, g, now) ? sched(st, g, now, S.set, true) : Object.assign({}, st, { r: st.r + 1, t: now });
  const d = day(today()), ms = Math.min(now - SES.shownAt, 5 * MIN);
  d.n++; if (ok) d.ok++; d.ms += ms; if (isNew) d.nw++;
  const m = S.ms[c.m] || (S.ms[c.m] = [0, 0]); m[0]++; if (ok) m[1]++;
  SES.n++; if (ok) SES.good++; SES.ms += ms; if (isNew) SES.newN++;
  if (SES.mode === 'lesson' && SES.lesson) { SES.lesson.done++; if (ok) SES.lesson.ok++; }
  const sm = SES.mods[c.m] || (SES.mods[c.m] = [0, 0]); sm[0]++; if (ok) sm[1]++;
  if (!ok) {
    const d0 = SES.data;
    const right = SES.kind === 'm' ? d0.c : SES.kind === 'x' ? d0.c.join('; ') : SES.kind === 'i' ? d0.a[0] : SES.kind === 'o' ? d0.items.join(' → ') : d0.ans;
    SES.wrong.push({ m: c.m, q: SES.inst ? SES.inst.q : c.q, your: SES.your, right, ex: SES.inst ? SES.inst.ex : c.ex || '' });
  }
  SES.sinceNew = isNew ? 0 : SES.sinceNew + 1;
  SES.last = c.id;
  if (SES.mode !== 'srs') {
    if (!ok) { SES.q.splice(SES.mode === 'subnet' || SES.mode === 'lesson' ? 2 : 3, 0, c.id); SES.retry[c.id] = 1; }
    else if (SES.retry[c.id] === 1 && SES.mode !== 'lesson') { SES.q.splice(8, 0, c.id); SES.retry[c.id] = 2; }
  }
  save(); markDirty(c.m);
  next();
}
function override() {
  if (!SES || SES.graded) return;
  SES.res = true;
  const F = $('#fb'); F.className = 'fb ok';
  const v = F.querySelector('.verdict'); if (v) v.textContent = 'Засчитано';
  $('#in') && $('#in').classList.replace('wrong', 'right');
  showGrades(3, true);
}

// ---------- итог ----------
function finish(empty) {
  if (!SES) return;
  clearInterval(TIMER); stopOralTimer(); stopSpeak(); SES.ended = true; SES.waiting = false;
  if (SES.mode === 'exam') {
    if (SES.ex && !SES.ex.finished && SES.ex.doneN > 0) { showExamSummary(false); return; }
    SES = null; showHome(); return;
  }
  if (SES.mode === 'cases' || SES.mode === 'blitz') {
    const msg = SES.mode === 'blitz' && SES.bl && SES.bl.n
      ? 'Блиц завершён: ' + SES.bl.ok + ' из ' + SES.bl.n + ' верно (лучшая серия ' + SES.bl.best + ')'
      : 'Сессия кейсов завершена: решено ' + Object.keys(S.cases || {}).length + ' из ' + CASES.length;
    SES = null; save(); flushSoon(); showHome(); toast(msg); return;
  }
  panel('sum');
  const dur = Date.now() - SES.t0, pct = SES.n ? Math.round(SES.good / SES.n * 100) : 0;
  $('#sum-title').textContent = SES.n ? 'Сессия: ' + plural(SES.n, 'ответ', 'ответа', 'ответов') + ', ' + pct + '% верно' : (empty ? 'Сейчас нечего повторять' : 'Сессия завершена');
  $('#sum-tiles').innerHTML = [[mmss(dur), 'время'], [SES.n, 'ответов'], [pct + '%', 'верно'], [SES.newN, 'новых карточек'], [SES.wrong.length, 'ошибок']].map(x => '<div><b>' + esc(x[0]) + '</b><span>' + x[1] + '</span></div>').join('');
  const ms = Object.keys(SES.mods).map(Number).sort((a, b) => NO[a] - NO[b]);
  $('#sum-mods').innerHTML = ms.length ? '<h3>По модулям</h3>' + ms.map(m => { const v = SES.mods[m], p = Math.round(v[1] / v[0] * 100); return '<div class="mrow"><span>' + esc(mname(m)) + '</span><div class="bar"><i class="k-mat" style="width:' + p + '%"></i></div><span>' + v[1] + '/' + v[0] + '</span></div>'; }).join('') : '';
  $('#sum-wh').hidden = !SES.wrong.length;
  $('#sum-wrong').innerHTML = SES.wrong.map(w => '<li><div>' + fmt(w.q) + '</div>' + (w.your ? '<div class="small mute">Ты: ' + esc(String(w.your).slice(0, 300)) + '</div>' : '') + '<div class="ans">Верно: ' + fmt(String(w.right).slice(0, 600)) + '</div>' + (w.ex ? '<div class="small mute">' + fmt(w.ex) + '</div>' : '') + '</li>').join('');
  const tm = addDays(today(), 1); let n = 0;
  for (const c of CARDS) { const st = stOf(c.id); if (st && !st.sus && st.s && inScope(c) && (st.s !== 2 || dayKey(st.due) <= tm)) n++; }
  $('#sum-next').textContent = 'Завтра ждёт ' + plural(n, 'карточка', 'карточки', 'карточек') + ' к повторению плюс новые. Вернись завтра: интервалы работают только при регулярности.';
  save(); flushSoon();
}

// ---------- прогресс ----------
function renderProgress() {
  const t = today(); let tot = 0, mat = 0, yng = 0, seen = 0;
  const rows = ALL.map(m => {
    const r = { n: 0, nw: 0, lrn: 0, yng: 0, mat: 0, lc: 0 };
    for (const c of CARDS) { if (c.m !== m) continue; r.n++; const st = stOf(c.id); if (isNewSt(st)) r.nw++; else if (st.s === 2) { if (st.iv >= 21) r.mat++; else r.yng++; } else r.lrn++; if (st && st.l >= 4) r.lc++; }
    tot += r.n; mat += r.mat; yng += r.yng; seen += r.n - r.nw;
    const w = x => (r.n ? x / r.n * 100 : 0).toFixed(1) + '%', a = S.ms[m];
    return (PARTS.some(p => p[1][0] === m) ? '<h3 class="part">' + esc(PARTS.find(p => p[1][0] === m)[0]) + '</h3>' : '') + '<div class="mrow"><span>' + esc(mname(m)) + '</span><div class="bar" title="освоено ' + r.mat + ', повторяется ' + r.yng + ', в изучении ' + r.lrn + ', новых ' + r.nw + '"><i class="k-mat" style="width:' + w(r.mat) + '"></i><i class="k-yng" style="width:' + w(r.yng) + '"></i><i class="k-lrn" style="width:' + w(r.lrn) + '"></i><i class="k-new" style="width:' + w(r.nw) + '"></i></div><span class="small">' + (r.n ? (r.n - r.nw) + '/' + r.n : '—') + (a && a[0] ? ' · ' + Math.round(a[1] / a[0] * 100) + '%' : '') + '</span></div>';
  });
  const pct = tot ? Math.round((mat + yng * 0.5) / tot * 100) : 0, sk = streak(), td = S.days[t] || { n: 0 };
  $('#p-title').textContent = 'Освоено ' + pct + '% · серия ' + plural(sk, 'день', 'дня', 'дней');
  let tn = 0, tok = 0, tms = 0; for (const k in S.days) { tn += S.days[k].n; tok += S.days[k].ok; tms += S.days[k].ms; }
  $('#p-tiles').innerHTML = [[seen + '/' + tot, 'карточек начато'], [mat, 'освоено'], [td.n, 'ответов сегодня'], [tn, 'ответов всего'], [tn ? Math.round(tok / tn * 100) + '%' : '—', 'верных ответов'], [Math.round(tms / 36e5 * 10) / 10 + ' ч', 'в тренажёре']].map(x => '<div><b>' + esc(x[0]) + '</b><span>' + x[1] + '</span></div>').join('');
  $('#p-mods').innerHTML = rows.join('') + '<p class="small mute">Справа: начато/всего · доля верных ответов за всё время.</p>';
  const act = [], lab = []; for (let i = 27; i >= 0; i--) { const k = addDays(t, -i); act.push((S.days[k] || {}).n || 0); lab.push(k); }
  $('#p-act').innerHTML = colBars(act, lab);
  const leech = CARDS.filter(c => { const s = stOf(c.id); return s && s.l >= 4; }).sort((a, b) => stOf(b.id).l - stOf(a.id).l).slice(0, 30);
  $('#p-leech').innerHTML = leech.length ? leech.map(c => '<li>' + fmt(c.q) + ' <span class="small mute">· модуль ' + NO[c.m] + ' · ошибок ' + stOf(c.id).l + '</span> <button class="ghost" data-reset="' + c.id + '">Сброс</button></li>').join('') : '<li class="mute">Пока нет — отлично.</li>';
}

// ---------- список карточек ----------
let cardLimit = 150;
function stateLabel(st) {
  if (isNewSt(st)) return 'новая';
  if (st.sus) return 'на паузе';
  if (st.s === 1) return 'изучение';
  if (st.s === 3) return 'переучивание';
  return 'повторение · ' + fmtIv(st.iv * DAY) + ' · E ' + st.e.toFixed(2).replace('.', ',');
}
function cardRows() {
  const q = C.norm($('#cs').value), m = Number($('#cm').value) || 0, f = $('#cst').value, t = today();
  return CARDS.slice().sort((a, b) => NO[a.m] - NO[b.m] || a.n - b.n).filter(c => {
    if (m && c.m !== m) return false;
    if (q && !C.norm(c.q).includes(q)) return false;
    const st = stOf(c.id);
    if (f === 'new') return isNewSt(st);
    if (f === 'lrn') return st && (st.s === 1 || st.s === 3);
    if (f === 'rev') return st && st.s === 2;
    if (f === 'due') return st && !st.sus && st.s && (st.s !== 2 || dayKey(st.due) <= t);
    if (f === 'sus') return st && st.sus;
    if (f === 'leech') return st && st.l >= 4;
    return true;
  });
}
function renderCards(reset) {
  if (reset) { cardLimit = 150; if (!$('#cm').options.length) $('#cm').innerHTML = '<option value="">Все модули</option>' + ALL.map(m => '<option value="' + m + '">' + esc(mname(m)) + '</option>').join(''); }
  const list = cardRows(), now = Date.now();
  $('#c-total').textContent = 'Всего ' + plural(CARDS.length, 'карточка', 'карточки', 'карточек') + ' · найдено ' + list.length + '. Задачи-генераторы каждый раз создают новый вариант.';
  $('#cardlist tbody').innerHTML = list.slice(0, cardLimit).map(c => {
    const st = stOf(c.id);
    const nx = isNewSt(st) ? '—' : st.due <= now ? 'сейчас' : 'через ' + fmtIv(st.due - now);
    return '<tr><td>' + NO[c.m] + '</td><td>' + fmt(c.q.length > 180 ? c.q.slice(0, 180) + '…' : c.q) + '</td><td>' + TYPES[c.t] + ' · ' + c.lvl + '</td><td>' + stateLabel(st) + '</td><td>' + nx + '</td><td>' + (st ? st.l : 0) + '</td><td><button data-sus="' + c.id + '">' + (st && st.sus ? 'Вернуть' : 'Пауза') + '</button>' + (st ? '<button data-reset="' + c.id + '">Сброс</button>' : '') + '</td></tr>';
  }).join('');
  $('#c-more').hidden = list.length <= cardLimit;
}
function resetCard(id) { const now = Date.now(); S.cards[id] = Object.assign(C.blank(now), { t: now }); save(); markDirty(BY[id] ? BY[id].m : Number(id.slice(1, id.indexOf('-')))); toast('Карточка снова новая'); }
function toggleSus(id) { const now = Date.now(), st = stOf(id) || Object.assign(C.blank(now), {}); S.cards[id] = Object.assign({}, st, { sus: !st.sus, t: now }); save(); markDirty(BY[id].m); }

// ---------- настройки ----------
function renderPrefs() {
  const s = S.set;
  $('#p-theme').value = s.theme || ''; $('#p-new').value = s.newPerDay; $('#p-steps').value = s.steps.join(' '); $('#p-rsteps').value = s.rsteps.join(' '); $('#p-max').value = s.maxIv; $('#p-order').value = s.order;
  $$('#p-lvls input').forEach(i => { i.checked = s.lvls.includes(i.value); });
  $('#x-export').hidden = INFRAME && !DL;
}
const steps = v => String(v).split(/[\s,;]+/).map(Number).filter(x => x > 0 && x < 1440).slice(0, 6);
function setPref() {
  const s = S.set;
  s.newPerDay = Math.max(0, Math.min(300, Math.round(Number($('#p-new').value) || 0)));
  const st = steps($('#p-steps').value); if (st.length) s.steps = st;
  s.rsteps = steps($('#p-rsteps').value);
  s.maxIv = Math.max(7, Math.min(3650, Math.round(Number($('#p-max').value) || 365)));
  s.order = $('#p-order').value;
  s.theme = $('#p-theme').value; applyLook();
  const lv = $$('#p-lvls input').filter(i => i.checked).map(i => i.value); s.lvls = lv.length ? lv : ['J'];
  touchSet();
}
function touchSet() { S.su = Date.now(); save(); markDirty(); }

// ---------- экспорт / импорт ----------
const INFRAME = !!(globalThis.claude && globalThis.claude.use);
let DL = null;
async function exportJson() {
  const data = JSON.stringify(S), name = 'ais-trainer-' + today() + '.json';
  if (DL) { try { await DL.save({ filename: name, data }); toast('Файл передан на сохранение'); } catch (e) { if (!e || e.code !== 'declined') toast('Не удалось сохранить файл. Используй «Копировать прогресс».'); } return; }
  try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); toast('Файл сохранён в папку загрузок'); }
  catch (e) { toast('Скачивание недоступно. Используй «Копировать прогресс».'); }
}
async function copyJson() { try { await navigator.clipboard.writeText(JSON.stringify(S)); toast('Прогресс скопирован — вставь в текстовый файл'); } catch (e) { toast('Браузер не дал доступ к буферу обмена'); } }
function mergeIn(x) {
  let n = 0;
  if (x.ra && x.ra > (S.ra || 0)) applyReset(x.ra);
  for (const id in (x.cards || {})) { const r = x.cards[id], l = S.cards[id]; if (r && typeof r.s === 'number' && r.t >= (S.ra || 0) && (!l || (r.t || 0) > (l.t || 0))) { S.cards[id] = Object.assign({}, r); n++; } }
  for (const k in (x.days || {})) { const a = S.days[k], b = x.days[k]; if (b && (!a || (b.n || 0) > (a.n || 0))) S.days[k] = Object.assign({}, b); }
  for (const m in (x.ms || {})) { const a = S.ms[m] || [0, 0], b = x.ms[m]; if (b && b[0] > a[0]) S.ms[m] = b.slice(); }
  if (x.set && (x.su || 0) > (S.su || 0)) { S.set = setFrom(x.set); S.su = x.su; applyLook(); }
  mergeTh(x.th);
  for (const id in (x.cases || {})) if (!S.cases[id]) S.cases[id] = x.cases[id];
  for (const d in (x.plan || {})) if (!S.plan[d]) S.plan[d] = x.plan[d];
  for (const l in (x.labs || {})) if (!S.labs[l]) S.labs[l] = x.labs[l];
  for (const q in (x.qa50 || {})) if (!S.qa50[q]) S.qa50[q] = x.qa50[q];
  return n;
}
function mergeTh(th) { let ch = false; for (const m in (th || {})) if (!S.th[m]) { S.th[m] = th[m]; ch = true; } return ch; }
function applyReset(ra) { S.ra = ra; for (const id in S.cards) if ((S.cards[id].t || 0) < ra) delete S.cards[id]; }
function importFile(file) {
  const fr = new FileReader();
  fr.onload = () => {
    try { const x = JSON.parse(fr.result); if (!x || typeof x !== 'object' || !x.cards) throw 0; const n = mergeIn(x); save(); markAll(); toast('Импорт: обновлено ' + plural(n, 'карточка', 'карточки', 'карточек')); renderPrefs(); }
    catch (e) { toast('Это не файл прогресса тренажёра'); }
  };
  fr.readAsText(file);
}
function askReset() {
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = '<div role="dialog" aria-modal="true"><h2>Сбросить весь прогресс?</h2><p class="mute">Все карточки снова станут новыми, статистика обнулится. Сначала можно скачать копию.</p><div class="btns"><button class="ghost danger" id="r-yes">Сбросить</button><button class="act" id="r-no">Отмена</button></div></div>';
  document.body.appendChild(m);
  m.querySelector('#r-no').onclick = () => m.remove();
  m.querySelector('#r-yes').onclick = () => { const ra = Date.now(), set = S.set, su = S.su; S = fresh(); S.set = set; S.su = su; S.ra = ra; save(); markAll(); m.remove(); toast('Прогресс сброшен'); renderPrefs(); };
  m.querySelector('#r-no').focus();
}

// ---------- синхронизация между устройствами: секретный GitHub Gist (см. sync.js) ----------
let GS = null;
const enc = s => [s.s, s.st, Math.round(s.e * 100), s.iv, s.due, s.r, s.l, s.t, s.sus ? 1 : 0];
const dec = a => ({ s: a[0], st: a[1], e: a[2] / 100, iv: a[3], due: a[4], r: a[5], l: a[6], t: a[7], sus: !!a[8] });
const SYNC = {
  off: 'Прогресс хранится только на этом устройстве. Чтобы заниматься и с телефона, и с компьютера, подключи синхронизацию в «Настройках».',
  busy: 'Синхронизирую прогресс…',
  net: 'Нет связи с GitHub — прогресс сохранён на устройстве и уйдёт при следующей синхронизации.',
  bad: 'GitHub не принял токен: он истёк или отозван. Подключи новый в «Настройках».',
  scope: 'У токена нет права gist. Создай токен с галочкой gist и подключи его заново в «Настройках».',
  limit: 'GitHub просит подождать — синхронизирую через пару минут.'
};
const when = t => { const d = new Date(t), hm = d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }); return dayKey(t) === today() ? 'в ' + hm : d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }) + ' в ' + hm; };
function setSync(k, t) {
  if (k === 'busy' && GS && GS.at()) return; // во время фоновой синхронизации оставляем прошлое «синхронизировано»
  const txt = k === 'ok' || k === 'busy' && t ? 'Прогресс синхронизирован ' + when(t || (GS && GS.at()) || Date.now()) + ' — он общий для телефона и компьютера.' : SYNC[k] || SYNC.off;
  $('#sync').textContent = txt; $('#p-sync').textContent = k === 'off' || !SYNC[k] && k !== 'ok' ? 'Сейчас прогресс хранится только на этом устройстве.' : txt;
  gsView();
}
function gsView() {
  const on = !!(GS && GS.on());
  $('#gs-off').hidden = on; $('#gs-on').hidden = !on;
  $('#gs-who').textContent = on && GS.login() ? 'Аккаунт GitHub: ' + GS.login() : '';
}
function markDirty() { if (GS) GS.dirty(); }
function markAll() { if (GS) GS.dirty(); }
function flushSoon() { if (GS && GS.on()) GS.sync(); }
function pack() {
  const c = {}; for (const id in S.cards) c[id] = enc(S.cards[id]);
  const set = Object.assign({}, S.set); delete set.voice; // голос у каждого устройства свой
  return { app: 'ais-trainer', v: 2, c, days: S.days, set, su: S.su || 0, ra: S.ra || 0, ms: S.ms, th: S.th, cases: S.cases, plan: S.plan, labs: S.labs, qa50: S.qa50 };
}
function mergeRemote(x) {
  if (!x || x.app !== 'ais-trainer' || !x.c) return false;
  const before = JSON.stringify(S), cards = {};
  for (const id in x.c) cards[id] = dec(x.c[id]);
  mergeIn({ cards, days: x.days, set: x.set ? Object.assign({}, x.set, { voice: S.set.voice }) : null, su: x.su, ra: x.ra, ms: x.ms, th: x.th, cases: x.cases, plan: x.plan, labs: x.labs, qa50: x.qa50 });
  if (!S.set.voice) delete S.set.voice;
  return JSON.stringify(S) !== before;
}
function onRemote() {
  save(); refreshQuiet();
  if (!$('#v-prefs').hidden && !$('#v-prefs').contains(document.activeElement)) renderPrefs();
}
function initSync() {
  GS = globalThis.GistSync ? globalThis.GistSync({ file: 'ais-trainer.json', desc: 'Тренажёр AIS — прогресс (синхронизация)', key: 'ais-sync', pack, merge: mergeRemote, changed: onRemote, status: setSync }) : null;
  if (!GS) setSync('off'); else gsView();
}
const GS_ERR = { format: 'Это не похоже на токен GitHub: он начинается с ghp_ или github_pat_.', 401: 'GitHub не принял токен — проверь, что он скопирован целиком.', 403: SYNC.scope, 404: SYNC.scope, 422: SYNC.scope };
$('#gs-form').addEventListener('submit', async e => {
  e.preventDefault();
  if (!GS) return;
  const b = $('#gs-go'); b.disabled = true; b.textContent = 'Подключаю…';
  try { const who = await GS.connect($('#gs-tok').value); $('#gs-tok').value = ''; toast('Синхронизация подключена' + (who ? ': ' + who : '')); }
  catch (err) { const s = err && err.status; toast(GS_ERR[s] || 'Нет связи с GitHub. Проверь интернет и попробуй ещё раз.'); setSync('off'); }
  b.disabled = false; b.textContent = 'Подключить'; gsView();
});
$('#gs-now').onclick = () => { if (GS) GS.sync(); };
$('#gs-copy').onclick = async () => { try { await navigator.clipboard.writeText(GS.token()); toast('Токен скопирован. Перешли его себе на телефон и вставь в настройках приложения там.'); } catch (e) { toast('Браузер не дал доступ к буферу обмена'); } };
$('#gs-out').onclick = () => { if (GS) { GS.disconnect(); gsView(); toast('Синхронизация отключена на этом устройстве. Прогресс остался и здесь, и в GitHub.'); } };
function refreshQuiet() {
  const h = location.hash.slice(1);
  if (!SES && (h === '' || h === 'train')) showHome();
  else if (h === 'progress') renderProgress();
}

// ---------- события ----------
$('#lens').addEventListener('click', e => { const b = e.target.closest('[data-len]'); if (!b) return; UI.len = Number(b.dataset.len); S.set.sessMin = UI.len; touchSet(); showHome(); });
if ($('#langs')) $('#langs').addEventListener('click', e => { const b = e.target.closest('[data-fr]'); if (!b) return; UI.frMode = b.dataset.fr === '1'; S.set.frMode = UI.frMode; touchSet(); showHome(); toast(UI.frMode ? 'Включён французский режим для 12 главных модулей' : 'Включён русский режим + французская фраза после ответа'); });
$('#modes').addEventListener('click', e => { const b = e.target.closest('[data-mode]'); if (!b) return; UI.mode = b.dataset.mode; showHome(); });
$('#modchips').addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; const m = Number(b.dataset.m), s = S.set.mods; S.set.mods = s.includes(m) ? s.filter(x => x !== m) : s.concat(m); touchSet(); showHome(); });
const setMods = list => { S.set.mods = list; touchSet(); showHome(); };
$('#m-cv').onclick = () => { setMods(CV_MODS.slice()); toast('Выбран только мини-курс по твоему CV (2 модуля)'); };
$('#m-job').onclick = () => { setMods(JOB_MODS.slice()); toast('Включены 12 приоритетных модулей для первой работы'); };
function startCvMiniCourse(fr) {
  UI.frMode = !!fr; S.set.frMode = UI.frMode;
  S.set.mods = CV_MODS.slice(); touchSet();
  UI.mode = 'lesson'; location.hash = '#train';
  startSession('lesson', UI.len);
}
$('#cv-go').onclick = () => startCvMiniCourse(false);
if ($('#cv-go-fr')) $('#cv-go-fr').onclick = () => startCvMiniCourse(true);
if ($('#c-lang')) $('#c-lang').onclick = () => {
  UI.frMode = !UI.frMode; S.set.frMode = UI.frMode; touchSet();
  if (SES && SES.cur && SES.cur.fr) {
    if (!SES.done) show(SES.cur);
    else { $('#c-lang').textContent = UI.frMode ? '🇷🇺 Перевести на RU' : '🇫🇷 Включить FR'; toast(UI.frMode ? 'Следующая карточка откроется на FR' : 'Следующая карточка откроется на RU'); }
  }
};
$('#cv-open').onclick = () => { UI.thFilter = 'cv'; OPEN_TH.add(31); location.hash = '#theory'; renderTheoryList(); };
$('#m-all').onclick = () => setMods(ALL.slice());
$('#m-none').onclick = () => setMods([]);
$('#parts').addEventListener('click', e => { const b = e.target.closest('[data-part]'); if (b) setMods(PARTS[Number(b.dataset.part)][1].slice()); });
$('#go').onclick = () => { if (!['subnet', 'cases', 'blitz', 'exam'].includes(UI.mode) && !S.set.mods.length) { toast('Выбери хотя бы один модуль'); return; } startSession(UI.mode, UI.len); };
$('#s-end').onclick = () => finish(false);
$('#w-now').onclick = () => { if (SES && SES.waitCard) { SES.waiting = false; $('#wait').hidden = true; $('#card').hidden = false; show(SES.waitCard); } };
$('#w-more').onclick = () => { if (SES) { SES.extraNew += 10; next(); } };
$('#w-end').onclick = () => finish(false);
$('#t-go').onclick = closeTheory;
$('#t-full').onclick = () => { if (SES && SES.th) openTheory(SES.th.m, SES.th.card); };
$('#t-steps').addEventListener('click', e => {
  const b = e.target.closest('[data-jump-blk]'); if (!b || !SES || SES.mode !== 'lesson') return;
  const [m, idx] = b.dataset.jumpBlk.split(':').map(Number);
  beginLessonBlock(m, idx, true);
});
$('#bd-next').onclick = () => {
  if (!SES || SES.mode !== 'lesson') return;
  const b = $('#bd-next');
  beginLessonBlock(Number(b.dataset.nm), Number(b.dataset.nb), false);
};
$('#bd-retry').onclick = () => {
  if (!SES || !SES.lesson) return;
  beginLessonBlock(SES.lesson.m, SES.lesson.blk, true);
};
$('#bd-end').onclick = () => finish(false);
$('#th-filter-cv').onclick = () => { UI.thFilter = 'cv'; OPEN_TH.add(31); renderTheoryList(); };
$('#th-filter-job').onclick = () => { UI.thFilter = 'job'; renderTheoryList(); };
$('#th-filter-all').onclick = () => { UI.thFilter = 'all'; renderTheoryList(); };
$('#th-start-cv').onclick = () => startCvMiniCourse(false);
$('#th-start-job').onclick = () => {
  UI.frMode = false; S.set.frMode = false;
  S.set.mods = JOB_MODS.slice(); touchSet();
  UI.mode = 'lesson'; location.hash = '#train';
  startSession('lesson', UI.len);
};
if ($('#th-start-job-fr')) $('#th-start-job-fr').onclick = () => {
  UI.frMode = true; S.set.frMode = true;
  S.set.mods = JOB_MODS.slice(); touchSet();
  UI.mode = 'lesson'; location.hash = '#train';
  startSession('lesson', UI.len);
};
$('#th-list').addEventListener('click', e => {
  const bm = e.target.closest('[data-start-mod]');
  if (bm) {
    e.preventDefault(); e.stopPropagation();
    const m = Number(bm.dataset.startMod);
    if (!S.set.mods.includes(m)) { S.set.mods.push(m); touchSet(); }
    UI.mode = 'lesson'; location.hash = '#train';
    startSession('lesson', UI.len, { m, blk: 0 });
    return;
  }
  const bb = e.target.closest('[data-start-blk]');
  if (bb) {
    e.preventDefault(); e.stopPropagation();
    const [m, idx] = bb.dataset.startBlk.split(':').map(Number);
    if (!S.set.mods.includes(m)) { S.set.mods.push(m); touchSet(); }
    UI.mode = 'lesson'; location.hash = '#train';
    startSession('lesson', UI.len, { m, blk: idx });
  }
});
$('#th-list').addEventListener('toggle', e => { const d = e.target; if (!d.matches || !d.matches('details[data-m]')) return; const m = Number(d.dataset.m); if (d.open) { OPEN_TH.add(m); if (!S.th[m] && TH[m]) { S.th[m] = Date.now(); save(); markDirty(); } } else OPEN_TH.delete(m); }, true);

// ---------- кейсы-тикеты N2 ----------
function openCase(idx) {
  if (!CASES.length) return;
  const i = Math.max(0, Math.min(idx, CASES.length - 1));
  SES.cs = { idx: i, step: 0, log: [], opts: [] };
  showStudyPane('case-box');
  drawCase();
  try { window.scrollTo(0, 0); } catch (e) { /* ignore */ }
}
function drawCase() {
  const cs = CASES[SES.cs.idx], st = SES.cs.step;
  sbar();
  $('#cs-tag').textContent = 'Тикет #' + (SES.cs.idx + 1) + ' · ' + cs.tag;
  $('#cs-step').textContent = st < cs.steps.length ? 'Шаг ' + (st + 1) + ' из ' + cs.steps.length : '✓ Тикет решён';
  $('#cs-th').hidden = !TH[cs.mod];
  $('#cs-th').dataset.cmod = cs.mod;
  $('#cs-nav').innerHTML = CASES.map((x, k) => {
    const done = !!S.cases[x.id];
    return '<button class="bstep' + (k === SES.cs.idx ? ' on' : '') + (done ? ' done' : '') + '" data-cs="' + k + '" title="' + esc(x.title) + '">' + (done ? '✓ ' : '') + '#' + (k + 1) + '</button>';
  }).join('');
  $('#cs-title').textContent = cs.title;
  $('#cs-ticket').textContent = cs.ticket;
  $('#cs-hist').innerHTML = SES.cs.log.map((h, i) =>
    '<div class="cs-hist"><div class="cs-ok">✓ Шаг ' + (i + 1) + ': ' + esc(h.ans) + '</div>' +
    (h.out ? '<pre class="term-out">' + esc(h.out) + '</pre>' : '') +
    (h.why ? '<p class="small mute" style="margin:4px 0 0">' + fmt(h.why) + '</p>' : '') + '</div>'
  ).join('');
  if (st < cs.steps.length) {
    $('#cs-done').hidden = true;
    const cur = cs.steps[st];
    SES.cs.opts = shuffle(cur.opts.slice());
    $('#cs-cur').innerHTML = '<div class="q" style="margin:12px 0 10px">' + fmt(cur.ask) + '</div>' +
      SES.cs.opts.map((o, i) => '<button class="opt" data-csi="' + i + '"><kbd>' + (i + 1) + '</kbd><span>' + esc(o) + '</span></button>').join('') +
      '<p id="cs-err" class="small" style="color:var(--red);margin:6px 0 0" hidden></p>';
  } else {
    $('#cs-cur').innerHTML = '';
    if (!S.cases[cs.id]) { S.cases[cs.id] = Date.now(); save(); markDirty(); }
    const frQuote = (cs.takeaway.match(/«([^»]+)»/) || [])[1] || '';
    const spk = frQuote ? '<div style="margin-bottom:8px"><button type="button" class="spk" data-spk="' + esc(frQuote) + '">🔊 Прослушать фразу по-французски</button></div>' : '';
    const nxt = SES.cs.idx + 1 < CASES.length ? SES.cs.idx + 1 : 0;
    $('#cs-done').hidden = false;
    $('#cs-done').innerHTML = '<div class="cs-take">' + spk + '<p style="margin:0">' + fmt(cs.takeaway) + '</p></div>' +
      '<div class="btns"><button class="act" data-cs="' + nxt + '">Следующий кейс (#' + (nxt + 1) + ') →</button><button class="ghost" data-cs="' + SES.cs.idx + '">Пройти заново</button><button class="ghost" id="cs-end">Закончить</button></div>';
    // обновляем пилюли навигации, чтобы галочка ✓ появилась сразу
    $('#cs-nav').innerHTML = CASES.map((x, k) => {
      const done = !!S.cases[x.id];
      return '<button class="bstep' + (k === SES.cs.idx ? ' on' : '') + (done ? ' done' : '') + '" data-cs="' + k + '" title="' + esc(x.title) + '">' + (done ? '✓ ' : '') + '#' + (k + 1) + '</button>';
    }).join('');
    sbar();
  }
}
$('#case-box').addEventListener('click', e => {
  if (!SES || SES.mode !== 'cases') return;
  if (e.target.closest('#cs-end')) { finish(false); return; }
  if (e.target.closest('#cs-th')) { const m = Number($('#cs-th').dataset.cmod); if (TH[m]) openTheory(m, null, true); return; }
  const nav = e.target.closest('[data-cs]');
  if (nav) { openCase(Number(nav.dataset.cs)); return; }
  const opt = e.target.closest('[data-csi]');
  if (!opt || !SES.cs) return;
  const cs = CASES[SES.cs.idx], cur = cs.steps[SES.cs.step];
  const val = SES.cs.opts[Number(opt.dataset.csi)];
  if (val === cur.opts[0]) {
    SES.cs.log.push({ ans: val, out: cur.out, why: cur.why });
    SES.cs.step++;
    drawCase();
  } else {
    opt.classList.add('wrong'); opt.disabled = true;
    const err = $('#cs-err'); if (err) { err.textContent = 'Не лучший шаг — попробуй другой вариант!'; err.hidden = false; }
  }
});

// ---------- блиц: команды, порты и Event ID ----------
const BL_CATS = [['all', 'Всё (' + BLITZ.length + ')'], ['port', 'Порты'], ['win', 'Windows / PS'], ['lin', 'Linux'], ['cisco', 'Cisco IOS'], ['ev', 'Event ID']];
function startBlitz(cat) {
  UI.blCat = cat || 'all';
  const pool = BLITZ.map((x, i) => i).filter(i => UI.blCat === 'all' || BLITZ[i][0] === UI.blCat);
  SES.bl = { cat: UI.blCat, q: shuffle(pool), streak: 0, best: 0, n: 0, ok: 0, cur: null, done: false, opts: [] };
  showStudyPane('blitz-box');
  drawBlitzCats();
  nextBlitz();
}
function drawBlitzCats() {
  $('#bl-cats').innerHTML = BL_CATS.map(([k, lab]) =>
    '<button class="bstep' + (k === UI.blCat ? ' on' : '') + '" data-bcat="' + k + '">' + esc(lab) + '</button>'
  ).join('');
  $('#bl-mode').textContent = UI.blChoice ? 'Режим: выбор из 4' : 'Режим: ввод ответа';
}
function drawBlitzStat() {
  const b = SES.bl;
  $('#bl-streak').innerHTML = '🔥 Серия: <b>' + b.streak + '</b>' + (b.best > 1 ? ' <small>(рекорд ' + b.best + ')</small>' : '');
  $('#bl-tot').innerHTML = 'Решено: <b>' + b.n + '</b>';
  $('#bl-acc').innerHTML = 'Точность: <b>' + (b.n ? Math.round(b.ok / b.n * 100) + '%' : '—') + '</b>';
  sbar();
}
function nextBlitz() {
  const b = SES.bl; if (!b) return;
  if (!b.q.length) {
    const pool = BLITZ.map((x, i) => i).filter(i => b.cat === 'all' || BLITZ[i][0] === b.cat);
    b.q = shuffle(pool);
  }
  const idx = b.q.shift(), item = BLITZ[idx];
  b.cur = idx; b.done = false;
  $('#bl-cat-lbl').textContent = (BL_CATS.find(x => x[0] === item[0]) || ['', ''])[1];
  $('#bl-q').innerHTML = fmt(item[1]);
  $('#bl-fb').hidden = true; $('#bl-next-row').hidden = true;
  drawBlitzStat();
  const A = $('#bl-ans');
  if (UI.blChoice) {
    const sameCat = BLITZ.filter((x, i) => i !== idx && x[0] === item[0] && x[2][0] !== item[2][0]);
    const dist = shuffle(sameCat).slice(0, 3).map(x => x[2][0]);
    b.opts = shuffle([item[2][0]].concat(dist));
    A.innerHTML = b.opts.map((o, i) => '<button class="opt" data-bi="' + i + '"><kbd>' + (i + 1) + '</kbd><span><code>' + esc(o) + '</code></span></button>').join('');
  } else {
    A.innerHTML = '<form class="inrow" id="bl-form"><input id="bl-in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Впиши порт, команду или Event ID" aria-label="Ответ"><button class="act" id="bl-chk">Проверить</button></form>';
    setTimeout(() => { const inp = $('#bl-in'); if (inp) inp.focus(); }, 25);
  }
}
function answerBlitz(val, btn) {
  const b = SES.bl; if (!b || b.done) return;
  const item = BLITZ[b.cur];
  const ok = accepted(item[2], val);
  b.done = true; b.n++;
  if (ok) { b.ok++; b.streak++; if (b.streak > b.best) b.best = b.streak; }
  else { b.streak = 0; b.q.splice(Math.min(2, b.q.length), 0, b.cur); }
  if (UI.blChoice) {
    $$('#bl-ans .opt').forEach((x, j) => { x.disabled = true; if (b.opts[j] === item[2][0]) x.classList.add('right'); else if (x === btn) x.classList.add('wrong'); });
  } else {
    const inp = $('#bl-in'); if (inp) { inp.readOnly = true; inp.classList.add(ok ? 'right' : 'wrong'); }
    const chk = $('#bl-chk'); if (chk) chk.disabled = true;
  }
  const fb = $('#bl-fb');
  fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'bad');
  fb.innerHTML = '<p class="verdict">' + (ok ? 'Верно!' : 'Ответ: <code>' + esc(item[2][0]) + '</code>') + '</p><p>' + fmt(item[3]) + '</p>';
  $('#bl-next-row').hidden = false;
  drawBlitzStat();
}
$('#blitz-box').addEventListener('click', e => {
  if (!SES || SES.mode !== 'blitz') return;
  const bc = e.target.closest('[data-bcat]');
  if (bc) { startBlitz(bc.dataset.bcat); return; }
  if (e.target.closest('#bl-mode')) { UI.blChoice = !UI.blChoice; drawBlitzCats(); nextBlitz(); return; }
  if (e.target.closest('#bl-next')) { nextBlitz(); return; }
  const opt = e.target.closest('[data-bi]');
  if (opt && SES.bl && !SES.bl.done) { answerBlitz(SES.bl.opts[Number(opt.dataset.bi)], opt); }
});
$('#blitz-box').addEventListener('submit', e => {
  e.preventDefault();
  if (!SES || SES.mode !== 'blitz' || !SES.bl || SES.bl.done) return;
  const inp = $('#bl-in'); if (inp && inp.value.trim()) answerBlitz(inp.value.trim());
});

// ---------- экзамен: пробное интервью за 15 минут (10 разнотипных вопросов) ----------
function pickOne(arr) { return arr.length ? arr[Math.floor(Math.random() * arr.length)] : null; }
function buildExamItems() {
  const locCard = c => (UI.frMode && c && c.fr) ? Object.assign({}, c, c.fr) : c;
  const pickCard = (mods, types) => locCard(pickOne(CARDS.filter(c => mods.includes(c.m) && types.includes(c.t) && !(stOf(c.id) && stOf(c.id).sus))));
  const items = [];
  const cCv = pickCard([31], ['m', 'i', 'x']);
  if (cCv) items.push({ kind: 'card', zone: 'Моё CV', fix: { t: 'blk', m: 31, b: cCv.blk || 0 }, c: cCv });
  const cRh = pickCard([30], ['q']);
  if (cRh) items.push({ kind: 'card', zone: 'Ответы RH (FR)', fix: { t: 'blk', m: 30, b: cRh.blk || 0 }, c: cRh });
  const genKey = pickOne(['net', 'bc', 'hosts', 'same', 'mask', 'type']);
  items.push({ kind: 'gen', zone: 'Подсети', fix: { t: 'subnet' }, inst: GEN[genKey]() });
  const bPort = pickOne(BLITZ.filter(x => x[0] === 'port'));
  if (bPort) items.push({ kind: 'blitz', zone: 'Порты и команды', fix: { t: 'blitz', cat: 'port' }, item: bPort });
  const bCmd = pickOne(BLITZ.filter(x => x[0] !== 'port'));
  if (bCmd) items.push({ kind: 'blitz', zone: 'Порты и команды', fix: { t: 'blitz', cat: bCmd[0] }, item: bCmd });
  const cs = pickOne(CASES);
  if (cs) items.push({ kind: 'case', zone: 'Диагностика N2', fix: { t: 'case', id: cs.id }, cs });
  const cNet = pickCard([1, 3, 4, 5, 6], ['m', 'i', 'x']);
  if (cNet) items.push({ kind: 'card', zone: 'Сети', fix: { t: 'blk', m: cNet.m, b: cNet.blk || 0 }, c: cNet });
  const cAd = pickCard([8], ['m', 'i', 'x']);
  if (cAd) items.push({ kind: 'card', zone: 'Windows / AD', fix: { t: 'blk', m: 8, b: cAd.blk || 0 }, c: cAd });
  const cLin = pickCard([9], ['m', 'i', 'x']);
  if (cLin) items.push({ kind: 'card', zone: 'Linux', fix: { t: 'blk', m: 9, b: cLin.blk || 0 }, c: cLin });
  const cCloud = pickCard([10, 22], ['m', 'i', 'x']);
  if (cCloud) items.push({ kind: 'card', zone: 'M365 / Вирт.', fix: { t: 'blk', m: cCloud.m, b: cCloud.blk || 0 }, c: cCloud });
  return items;
}
function startExam() {
  const items = buildExamItems();
  SES.ex = { items, idx: 0, ok: 0, doneN: 0, results: [], finished: false, curDone: false, opts: [], sel: new Set(), csStep: 0, csErr: 0, csLog: [] };
  showStudyPane('exam-box');
  drawExamQuestion();
}
function drawExamQuestion() {
  const E = SES.ex; if (!E) return;
  if (E.idx >= E.items.length) return showExamSummary(false);
  const it = E.items[E.idx];
  E.curDone = false; E.opts = []; E.sel = new Set(); E.csStep = 0; E.csErr = 0; E.csLog = [];
  stopOralTimer();
  $('#ex-zone').textContent = it.zone;
  $('#ex-num').textContent = 'Вопрос ' + (E.idx + 1) + ' из ' + E.items.length;
  $('#ex-prog i').style.width = Math.round(E.idx / E.items.length * 100) + '%';
  $('#ex-score-live').textContent = 'Верно: ' + E.ok + '/' + E.doneN;
  $('#ex-fb').hidden = true; $('#ex-next-row').hidden = true;
  sbar();
  const B = $('#ex-body');
  if (it.kind === 'case') {
    drawExamCaseStep();
    return;
  }
  if (it.kind === 'blitz') {
    const item = it.item;
    const sameCat = BLITZ.filter(x => x !== item && x[0] === item[0] && x[2][0] !== item[2][0]);
    E.opts = shuffle([item[2][0]].concat(shuffle(sameCat).slice(0, 3).map(x => x[2][0])));
    B.innerHTML = '<div class="q">' + fmt(item[1]) + '</div>' +
      E.opts.map((o, i) => '<button class="opt" data-exm="' + i + '"><kbd>' + (i + 1) + '</kbd><span><code>' + esc(o) + '</code></span></button>').join('');
    return;
  }
  const d = it.kind === 'gen' ? it.inst : it.c;
  const tp = it.kind === 'gen' ? (d.c !== undefined ? 'm' : 'i') : d.t;
  if (tp === 'm') {
    E.opts = shuffle([d.c].concat(d.w));
    B.innerHTML = '<div class="q">' + fmt(d.q) + '</div>' +
      E.opts.map((o, i) => '<button class="opt" data-exm="' + i + '"><kbd>' + (i + 1) + '</kbd><span>' + fmt(o) + '</span></button>').join('');
  } else if (tp === 'x') {
    E.opts = shuffle(d.c.concat(d.w));
    B.innerHTML = '<div class="q">' + fmt(d.q) + '</div><p class="mute small">Отметь все верные варианты, потом «Проверить».</p>' +
      E.opts.map((o, i) => '<button class="opt" data-exx="' + i + '"><kbd>' + (i + 1) + '</kbd><span>' + fmt(o) + '</span></button>').join('') +
      '<div class="btns"><button class="act" id="ex-chkx">Проверить</button></div>';
  } else if (tp === 'i') {
    B.innerHTML = '<div class="q">' + fmt(d.q) + '</div><form class="inrow" id="ex-fin"><input id="ex-in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Твой ответ"><button class="act" id="ex-chki">Проверить</button></form>';
    setTimeout(() => { const inp = $('#ex-in'); if (inp) inp.focus(); }, 25);
  } else if (tp === 'q') {
    OLEFT = 45;
    B.innerHTML = '<div class="q">' + fmt(d.q) + '</div>' +
      '<div class="otimer" id="otimer"><b id="ot-val">0:45</b><button type="button" id="ot-go">🎤 Ответить вслух (45 сек)</button><span class="mute" id="ot-st">Ответь вслух или тезисами (без подсказок)</span></div>' +
      '<textarea id="ex-ta" rows="4" placeholder="Можно ответить вслух и нажать «Я ответил — показать эталон»"></textarea><div class="btns"><button class="act" id="ex-rev">Я ответил — показать эталон</button><button class="ghost" id="ex-skip">Не знаю</button></div>';
  }
}
function drawExamCaseStep() {
  const E = SES.ex, it = E.items[E.idx], cs = it.cs, st = E.csStep;
  const hist = E.csLog.map((h, i) => '<div class="cs-hist"><div class="cs-ok">✓ Шаг ' + (i + 1) + ': ' + esc(h.ans) + '</div>' + (h.out ? '<pre class="term-out">' + esc(h.out) + '</pre>' : '') + '</div>').join('');
  const cur = cs.steps[st];
  E.opts = shuffle(cur.opts.slice());
  $('#ex-body').innerHTML = '<h3 style="margin:0 0 6px">' + esc(cs.title) + '</h3><div class="ticket">' + esc(cs.ticket) + '</div>' + hist +
    '<div class="q" style="margin:10px 0">' + fmt(cur.ask) + '</div>' +
    E.opts.map((o, i) => '<button class="opt" data-excs="' + i + '"><kbd>' + (i + 1) + '</kbd><span>' + esc(o) + '</span></button>').join('') +
    '<p id="ex-cserr" class="small" style="color:var(--red);margin:6px 0 0" hidden></p>';
}
function finishExamItem(ok, qText, rightText, exText) {
  const E = SES.ex, it = E.items[E.idx];
  E.curDone = true; E.doneN++;
  if (ok) E.ok++;
  E.results.push({ zone: it.zone, ok, q: qText, right: rightText, ex: exText || '', fix: it.fix });
  $('#ex-score-live').textContent = 'Верно: ' + E.ok + '/' + E.doneN;
  const fb = $('#ex-fb');
  fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'bad');
  fb.innerHTML = '<p class="verdict">' + (ok ? 'Верно' : 'Нужно подтянуть') + '</p>' +
    (!ok && rightText ? '<p>Верно: <b>' + fmt(rightText) + '</b></p>' : '') +
    (exText ? '<p class="small mute">' + fmt(exText) + '</p>' : '');
  $('#ex-next').textContent = E.idx + 1 < E.items.length ? 'Следующий вопрос →' : 'Показать итог интервью →';
  $('#ex-next-row').hidden = false;
  sbar();
}
function showExamSummary(byTimeout) {
  const E = SES.ex; if (!E) return;
  E.finished = true; clearInterval(TIMER); stopOralTimer(); stopSpeak();
  showStudyPane('exam-sum');
  const tot = E.items.length, pct = tot ? Math.round(E.ok / tot * 100) : 0;
  const dur = mmss(Date.now() - SES.t0);
  $('#exs-time').textContent = (byTimeout ? 'Время вышло · ' : 'Время ') + dur;
  const sc = $('#exs-pct');
  sc.textContent = E.ok + ' / ' + tot + ' (' + pct + '%)';
  sc.className = 'ex-score ' + (pct >= 80 ? 'hi' : pct >= 60 ? 'mid' : 'lo');
  $('#exs-verdict').textContent = pct >= 80 ? 'Готов к собеседованию! Спокойно иди на звонок.' : pct >= 60 ? 'Почти готов — докрути 1–2 слабые зоны ниже.' : 'Нужно ещё немного практики — начни со слабых зон ниже.';
  $('#exs-note').textContent = 'Каждый новый запуск экзамена собирает свежий набор из 10 вопросов без подсказок.';
  const zMap = {};
  for (const r of E.results) {
    const z = zMap[r.zone] || (zMap[r.zone] = { ok: 0, n: 0, fix: r.fix });
    z.n++; if (r.ok) z.ok++;
  }
  $('#exs-zones').innerHTML = Object.entries(zMap).map(([name, z]) => {
    const good = z.ok === z.n;
    return '<div class="ex-z ' + (good ? 'ok' : 'bad') + '"><b>' + esc(name) + '</b><span>' + (good ? '✓ ' : '! ') + z.ok + '/' + z.n + '</span></div>';
  }).join('');
  const wrongs = E.results.filter(r => !r.ok);
  $('#exs-wh').hidden = !wrongs.length;
  $('#exs-wrong').innerHTML = wrongs.map(w => '<li><div><b>' + esc(w.zone) + ':</b> ' + fmt(w.q) + '</div><div class="ans">Верно: ' + fmt(String(w.right).slice(0, 500)) + '</div>' + (w.ex ? '<div class="small mute">' + fmt(w.ex) + '</div>' : '') + '</li>').join('');
  const fixBtn = $('#exs-fix');
  if (wrongs.length && wrongs[0].fix) {
    fixBtn.hidden = false;
    fixBtn.textContent = 'Добить слабую зону: ' + wrongs[0].zone + ' →';
    E.firstFix = wrongs[0].fix;
  } else {
    fixBtn.hidden = true;
  }
}
$('#exam-box').addEventListener('click', e => {
  if (!SES || SES.mode !== 'exam' || !SES.ex) return;
  const E = SES.ex, it = E.items[E.idx];
  if (e.target.closest('#ot-go')) { toggleOralTimer(); return; }
  if (e.target.closest('#ex-next')) { E.idx++; drawExamQuestion(); return; }
  if (E.curDone) return;
  const bm = e.target.closest('[data-exm]');
  if (bm) {
    const val = E.opts[Number(bm.dataset.exm)];
    const right = it.kind === 'blitz' ? it.item[2][0] : (it.kind === 'gen' ? it.inst.c : it.c.c);
    const qText = it.kind === 'blitz' ? it.item[1] : (it.kind === 'gen' ? it.inst.q : it.c.q);
    const exText = it.kind === 'blitz' ? it.item[3] : (it.kind === 'gen' ? it.inst.ex : it.c.ex);
    const ok = val === right;
    $$('#ex-body .opt').forEach((x, j) => { x.disabled = true; if (E.opts[j] === right) x.classList.add('right'); else if (x === bm) x.classList.add('wrong'); });
    finishExamItem(ok, qText, right, exText);
    return;
  }
  const bx = e.target.closest('[data-exx]');
  if (bx) { const i = Number(bx.dataset.exx); if (E.sel.has(i)) E.sel.delete(i); else E.sel.add(i); bx.classList.toggle('sel'); return; }
  if (e.target.closest('#ex-chkx')) {
    const d = it.c, right = new Set(d.c); let ok = true;
    $$('#ex-body .opt').forEach((x, j) => { x.disabled = true; const isR = right.has(E.opts[j]), sel = E.sel.has(j); if (isR && sel) x.classList.add('right'); else if (!isR && sel) { x.classList.add('wrong'); ok = false; } else if (isR) { x.classList.add('miss'); ok = false; } });
    $('#ex-chkx').disabled = true;
    finishExamItem(ok, d.q, d.c.join('; '), d.ex);
    return;
  }
  const bcs = e.target.closest('[data-excs]');
  if (bcs) {
    const cs = it.cs, cur = cs.steps[E.csStep], val = E.opts[Number(bcs.dataset.excs)];
    if (val === cur.opts[0]) {
      E.csLog.push({ ans: val, out: cur.out });
      E.csStep++;
      if (E.csStep < cs.steps.length) drawExamCaseStep();
      else finishExamItem(E.csErr === 0, 'Тикет: ' + cs.title, cs.takeaway, E.csErr ? 'Ошибок в шагах: ' + E.csErr : 'Решено чисто с первой попытки!');
    } else {
      E.csErr++; bcs.classList.add('wrong'); bcs.disabled = true;
      const err = $('#ex-cserr'); if (err) { err.textContent = 'Не лучший шаг — попробуй другой вариант (ошибка засчитана в итог).'; err.hidden = false; }
    }
    return;
  }
  if (e.target.closest('#ex-rev') || e.target.closest('#ex-skip')) {
    stopOralTimer();
    const skip = !!e.target.closest('#ex-skip'), c = it.c, text = skip ? '' : ($('#ex-ta') ? $('#ex-ta').value : '');
    if ($('#ex-ta')) $('#ex-ta').readOnly = true;
    $('#ex-rev').disabled = true; $('#ex-skip').disabled = true;
    const hits = c.kp.map(k => kpHit(k, text));
    const frBtn = isMostlyFr(c.ans) ? '<div style="margin-bottom:8px"><button type="button" class="spk" data-spk="' + esc(c.ans) + '">🔊 Прослушать FR</button></div>' : '';
    const fb = $('#ex-fb'); fb.hidden = false; fb.className = 'fb oral';
    fb.innerHTML = '<p class="verdict">Эталон (оцени свой ответ)</p><div class="model">' + frBtn + fmt(c.ans) + '</div>' +
      '<div class="kp" id="ex-kp">' + c.kp.map((k, i) => '<label><input type="checkbox" data-ek="' + i + '"' + (hits[i] ? ' checked' : '') + '><span>' + fmt(k.t) + '</span></label>').join('') + '</div>' +
      '<div class="btns"><button class="act" id="ex-qpass">✅ Ответил верно</button><button class="ghost" id="ex-qfail">❌ Нужно подтянуть</button><button class="ghost" id="ex-qok">По галочкам</button></div>';
    return;
  }
  if (e.target.closest('#ex-qpass')) { finishExamItem(true, it.c.q, it.c.ans, 'Засчитано по самопроверке.'); return; }
  if (e.target.closest('#ex-qfail')) { finishExamItem(false, it.c.q, it.c.ans, 'Отмечено на повторение.'); return; }
  if (e.target.closest('#ex-qok')) {
    const boxes = $$('#ex-kp input'), n = boxes.length, k = boxes.filter(b => b.checked).length;
    const ok = n ? (k / n >= 0.7) : true;
    finishExamItem(ok, it.c.q, it.c.ans, 'Покрыто ' + k + ' из ' + n + ' ключевых пунктов.');
  }
});
$('#exam-box').addEventListener('submit', e => {
  e.preventDefault();
  if (!SES || SES.mode !== 'exam' || !SES.ex || SES.ex.curDone) return;
  const inp = $('#ex-in'); if (!inp || !inp.value.trim()) return;
  const it = SES.ex.items[SES.ex.idx], d = it.kind === 'gen' ? it.inst : it.c;
  const ok = d.chk ? d.chk(inp.value) : accepted(d.a, inp.value);
  inp.readOnly = true; inp.classList.add(ok ? 'right' : 'wrong');
  if ($('#ex-chki')) $('#ex-chki').disabled = true;
  finishExamItem(ok, d.q, d.a[0], d.ex);
});
$('#exs-again').onclick = () => startSession('exam', 15);
$('#exs-home').onclick = () => { SES = null; showHome(); };
$('#exs-fix').onclick = () => {
  const f = SES && SES.ex && SES.ex.firstFix; if (!f) return;
  SES = null; location.hash = '#train';
  if (f.t === 'blk') { if (!S.set.mods.includes(f.m)) { S.set.mods.push(f.m); touchSet(); } UI.mode = 'lesson'; startSession('lesson', UI.len, { m: f.m, blk: f.b || 0 }); }
  else if (f.t === 'case') { UI.mode = 'cases'; startSession('cases', UI.len, { caseId: f.id }); }
  else if (f.t === 'blitz') { UI.mode = 'blitz'; startSession('blitz', UI.len, { cat: f.cat || 'all' }); }
  else if (f.t === 'subnet') { UI.mode = 'subnet'; startSession('subnet', UI.len); }
};
$('#ch-exam').onclick = () => { UI.mode = 'exam'; location.hash = '#train'; startSession('exam', 15); };

// ---------- Топ-50 вопросов FR (самопроверка + озвучка + печать) ----------
const QA_CATS = [
  ['all', 'Все (50)'], ['net', 'Сети (10)'], ['ad', 'AD / Win (9)'], ['m365', 'M365 / Entra (4)'],
  ['virt', 'VMware / Veeam (4)'], ['sec', 'ИБ / NIS2 (7)'], ['cloud', 'AWS / ITIL (6)'],
  ['ops', 'Linux / Трабл. (4)'], ['rh', 'CV и RH (6)']
];
const QA_CAT_MAP = Object.fromEntries(QA_CATS.map(([k, v]) => [k, v.replace(/\s*\(\d+\)$/, '')]));
const OPEN_QA = new Set();
function renderQa50() {
  const list = QA50 || [];
  const doneN = list.filter(x => !!S.qa50[x.id]).length;
  const pct = list.length ? Math.round(doneN / list.length * 100) : 0;
  $('#qa-prog-txt').textContent = 'Уверенно отвечаю: ' + doneN + ' из ' + list.length + ' (' + pct + '%)';
  $('#qa-prog i').style.width = pct + '%';
  $('#qa-toggle-all').textContent = UI.qaOpenAll ? '🙈 Скрыть все ответы' : '👁 Показать все ответы';
  $('#qa-cats').innerHTML = QA_CATS.map(([k, lab]) =>
    '<button type="button" class="bstep' + (k === UI.qaCat ? ' on' : '') + '" data-qcat="' + k + '">' + esc(lab) + '</button>'
  ).join('');
  const q = C.norm($('#qa-q').value), st = $('#qa-st').value;
  const shown = list.filter(item => {
    if (UI.qaCat !== 'all' && item.cat !== UI.qaCat) return false;
    const isOk = !!S.qa50[item.id];
    if (st === 'todo' && isOk) return false;
    if (st === 'ok' && !isOk) return false;
    if (st === 'p1' && item.prio !== 1) return false;
    if (q) {
      const hay = C.norm(item.q + ' ' + item.a.join(' ') + ' ' + item.ru);
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  $('#qa-shown-txt').textContent = 'Показано: ' + shown.length + ' из ' + list.length;
  $('#qa-list').innerHTML = shown.length ? shown.map(item => {
    const isOk = !!S.qa50[item.id], isOpen = UI.qaOpenAll || OPEN_QA.has(item.id);
    const bullets = '<ul>' + item.a.map(line => '<li>' + fmt(line) + '</li>').join('') + '</ul>';
    return '<details class="qa-card' + (isOk ? ' ok' : '') + '" data-qid="' + esc(item.id) + '"' + (isOpen ? ' open' : '') + '>' +
      '<summary><span class="qa-q">' + esc(item.q) + '</span><span class="qa-tags">' +
      (item.prio === 1 ? '<span class="qa-tag p1">🔥 Must</span>' : '') +
      '<span class="qa-tag">' + esc(QA_CAT_MAP[item.cat] || item.cat) + '</span>' +
      (isOk ? '<span class="qa-tag done">✓ Знаю</span>' : '') +
      '</span></summary>' +
      '<div class="qa-body">' +
      '<div style="margin-bottom:6px"><button type="button" class="spk" data-spk="' + esc(item.say) + '">🔊 Прослушать FR</button></div>' +
      bullets +
      '<div class="qa-ru"><b>💡 Суть:</b> ' + esc(item.ru) + '</div>' +
      '<div class="qa-foot"><button type="button" class="' + (isOk ? 'ghost' : 'act') + '" data-qmark="' + esc(item.id) + '" style="min-height:38px;padding:6px 13px;font-size:14px">' +
      (isOk ? '🔁 Вернуть на повторение' : '✅ Отвечаю уверенно') + '</button></div>' +
      '</div></details>';
  }).join('') : '<p class="mute" style="padding:16px 0">По этому фильтру вопросов нет — попробуй сбросить поиск или статус.</p>';
}
$('#qa-cats').addEventListener('click', e => { const b = e.target.closest('[data-qcat]'); if (!b) return; UI.qaCat = b.dataset.qcat; renderQa50(); });
$('#qa-q').addEventListener('input', renderQa50);
$('#qa-st').addEventListener('change', renderQa50);
$('#qa-toggle-all').onclick = () => { UI.qaOpenAll = !UI.qaOpenAll; if (!UI.qaOpenAll) OPEN_QA.clear(); renderQa50(); };
$('#qa-print').onclick = () => {
  const prev = UI.qaOpenAll; UI.qaOpenAll = true; renderQa50();
  setTimeout(() => { window.print(); UI.qaOpenAll = prev; renderQa50(); }, 100);
};
$('#qa-list').addEventListener('click', e => {
  const b = e.target.closest('[data-qmark]'); if (!b) return;
  const id = b.dataset.qmark;
  if (S.qa50[id]) delete S.qa50[id]; else S.qa50[id] = Date.now();
  save(); markDirty(); renderQa50();
});
$('#qa-list').addEventListener('toggle', e => {
  const d = e.target; if (!d.matches || !d.matches('details[data-qid]')) return;
  if (d.open) OPEN_QA.add(d.dataset.qid); else OPEN_QA.delete(d.dataset.qid);
}, true);

// ---------- план на 14 дней + 10 практик руками ----------
const OPEN_LABS = new Set(['l01']);
function renderLabs() {
  const list = LABS10 || [];
  const doneN = list.filter(x => !!S.labs[x.id]).length;
  const pct = list.length ? Math.round(doneN / list.length * 100) : 0;
  if ($('#lb-prog-txt')) $('#lb-prog-txt').textContent = 'Выполнено ' + doneN + ' из ' + list.length + ' (' + pct + '%)';
  if ($('#lb-prog i')) $('#lb-prog i').style.width = pct + '%';
  let lastGrp = '';
  if ($('#lb-list')) $('#lb-list').innerHTML = list.map((lb, idx) => {
    const done = !!S.labs[lb.id];
    const gh = lb.grp !== lastGrp ? (lastGrp = lb.grp, '<h3 class="part" style="margin:16px 0 6px">' + esc(lb.grp) + '</h3>') : '';
    const stepsHtml = '<ol>' + lb.steps.map(s => '<li>' + fmt(s) + '</li>').join('') + '</ol>';
    return gh + '<div class="lab-card' + (done ? ' done' : '') + '"><div class="lab-head"><label><input type="checkbox" data-lchk="' + esc(lb.id) + '"' + (done ? ' checked' : '') + '><span>' + (idx + 1) + '. ' + esc(lb.title) + '</span></label><span class="lab-meta">' + esc(lb.time) + '</span></div>' +
      '<p class="small mute" style="margin:0 14px 10px">' + esc(lb.goal) + '</p>' +
      '<details class="lab-det" data-lid="' + esc(lb.id) + '"' + (OPEN_LABS.has(lb.id) ? ' open' : '') + '><summary>Пошаговое задание (' + lb.steps.length + ' шагов) ▾</summary>' + stepsHtml + '</details></div>';
  }).join('');
}
$('#lb-list').addEventListener('change', e => {
  const chk = e.target.closest('[data-lchk]'); if (!chk) return;
  const id = chk.dataset.lchk;
  if (chk.checked) S.labs[id] = Date.now(); else delete S.labs[id];
  save(); markDirty(); renderLabs();
});
$('#lb-list').addEventListener('toggle', e => {
  const d = e.target; if (!d.matches || !d.matches('details[data-lid]')) return;
  if (d.open) OPEN_LABS.add(d.dataset.lid); else OPEN_LABS.delete(d.dataset.lid);
}, true);
function renderPlan() {
  const doneDays = PLAN14.filter(x => !!S.plan[x.d]).length;
  const pct = Math.round(doneDays / PLAN14.length * 100);
  $('#pl-prog-txt').textContent = 'Выполнено ' + doneDays + ' из ' + PLAN14.length + ' дней (' + pct + '%)';
  $('#pl-cases-txt').textContent = 'Решено кейсов N2: ' + Object.keys(S.cases || {}).length + ' из ' + CASES.length;
  $('#pl-prog i').style.width = pct + '%';
  $('#pl-list').innerHTML = PLAN14.map(day => {
    const done = !!S.plan[day.d];
    const acts = day.acts.map((a, i) => '<button type="button" data-pd="' + day.d + '" data-pa="' + i + '">' + esc(a.l) + ' →</button>').join('');
    return '<div class="plan-day' + (done ? ' done' : '') + '"><div class="plan-head"><label><input type="checkbox" data-pchk="' + day.d + '"' + (done ? ' checked' : '') + '><span>День ' + day.d + ' · ' + esc(day.title) + '</span></label></div>' +
      '<p class="small mute" style="margin:6px 0 0 31px">' + esc(day.desc) + '</p><div class="plan-acts" style="margin-left:31px">' + acts + '</div></div>';
  }).join('');
  renderLabs();
}
$('#pl-list').addEventListener('change', e => {
  const chk = e.target.closest('[data-pchk]'); if (!chk) return;
  const d = chk.dataset.pchk;
  if (chk.checked) S.plan[d] = Date.now(); else delete S.plan[d];
  save(); markDirty(); renderPlan();
});
$('#pl-list').addEventListener('click', e => {
  const b = e.target.closest('[data-pd]'); if (!b) return;
  const day = PLAN14.find(x => x.d === Number(b.dataset.pd));
  const a = day && day.acts[Number(b.dataset.pa)]; if (!a) return;
  location.hash = '#train';
  if (a.t === 'blk') { if (!S.set.mods.includes(a.m)) { S.set.mods.push(a.m); touchSet(); } UI.mode = 'lesson'; startSession('lesson', UI.len, { m: a.m, blk: a.b || 0 }); }
  else if (a.t === 'case') { UI.mode = 'cases'; startSession('cases', UI.len, { caseId: a.id }); }
  else if (a.t === 'blitz') { UI.mode = 'blitz'; startSession('blitz', UI.len, { cat: a.cat || 'all' }); }
  else if (a.t === 'exam') { UI.mode = 'exam'; startSession('exam', 15); }
  else if (a.t === 'subnet' || a.t === 'oral' || a.t === 'srs' || a.t === 'weak') { UI.mode = a.t; startSession(a.t, UI.len); }
});

document.addEventListener('click', e => {
  const sp = e.target.closest('button.spk[data-spk]');
  if (sp) { e.preventDefault(); e.stopPropagation(); speakFr(sp.dataset.spk, sp); return; }
  const ip = $('#imgpop');
  if (ip && !ip.hidden) { ip.hidden = true; return; }
  const im = e.target.closest('figure.illo img');
  if (im && ip) {
    $('#ip-img').src = im.src;
    $('#ip-img').alt = im.alt || '';
    $('#ip-cap').textContent = im.alt || '';
    ip.hidden = false;
    return;
  }
  const tm = e.target.closest('button.term');
  if (tm) {
    e.preventDefault(); e.stopPropagation();
    const k = tm.dataset.term, def = globalThis.TG && globalThis.TG[k];
    if (!def) return;
    const pop = $('#termpop'), same = !pop.hidden && pop.dataset.cur === k;
    $$('button.term.on').forEach(x => x.classList.remove('on'));
    if (same) { pop.hidden = true; return; }
    tm.classList.add('on');
    pop.dataset.cur = k;
    $('#tp-title').textContent = k;
    $('#tp-body').textContent = def;
    pop.hidden = false;
    return;
  }
  const pop = $('#termpop');
  if (pop && !pop.hidden && (!pop.contains(e.target) || e.target.closest('#tp-close'))) {
    pop.hidden = true; $$('button.term.on').forEach(x => x.classList.remove('on'));
  }
  const b = e.target.closest('[data-th]'); if (!b) return;
  const m = Number(b.dataset.th); if (!TH[m]) return;
  if (SES && !SES.ended && !$('#study').hidden && !$('#card').hidden) openTheory(m); else showTheoryIn(m);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    const ip = $('#imgpop'); if (ip && !ip.hidden) ip.hidden = true;
    const pop = $('#termpop');
    if (pop && !pop.hidden) { pop.hidden = true; $$('button.term.on').forEach(x => x.classList.remove('on')); }
  }
});
$('#sum-more').onclick = () => { const m = SES ? SES.mode : 'srs'; SES = null; startSession(m, 10); };
$('#sum-home').onclick = () => { SES = null; showHome(); };
$('#ans').addEventListener('click', e => {
  if (!SES) return;
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'ot-go') { toggleOralTimer(); return; }
  if (SES.done) return;
  if (b.id === 'check') { e.preventDefault(); if (SES.kind === 'x') checkMulti(); else if (SES.kind === 'o') checkOrder(); else if (SES.kind === 'i') checkInput(); return; }
  if (b.id === 'reveal') return reveal(false);
  if (b.id === 'skipw') return reveal(true);
  if (SES.kind === 'm' && b.dataset.i != null) return answerMcq(Number(b.dataset.i));
  if (SES.kind === 'x' && b.dataset.i != null) { const i = Number(b.dataset.i); if (SES.sel.has(i)) SES.sel.delete(i); else SES.sel.add(i); b.classList.toggle('sel'); return; }
  if (SES.kind === 'o') { if (b.dataset.k != null) { SES.seq.push(Number(b.dataset.k)); drawOrder(); } else if (b.dataset.s != null) { SES.seq.splice(Number(b.dataset.s), 1); drawOrder(); } }
});
$('#ans').addEventListener('submit', e => { e.preventDefault(); if (SES && !SES.done && SES.kind === 'i') checkInput(); });
$('#grades').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.id === 'override') return override(); if (b.dataset.g) grade(Number(b.dataset.g)); });
$('#fb').addEventListener('change', e => { if (e.target.matches('#kp input')) { SES.oralSpoken = false; oralScore(false); } });
$('#fb').addEventListener('click', e => {
  if (e.target.closest('#kp-all')) { SES.oralSpoken = false; $$('#kp input').forEach(b => { b.checked = true; }); oralScore(false); }
});
document.addEventListener('keydown', e => {
  if (!SES || SES.ended || $('#study').hidden || SES.waiting || e.altKey) return;
  if (!$('#theory').hidden) { if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) { e.preventDefault(); closeTheory(); } return; }
  if (!$('#blk-done').hidden) { if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey && !$('#bd-next').hidden) { e.preventDefault(); $('#bd-next').click(); } return; }
  if (!$('#case-box').hidden) {
    if (/^[1-4]$/.test(e.key)) { const b = $$('#cs-cur .opt')[Number(e.key) - 1]; if (b && !b.disabled) { e.preventDefault(); b.click(); } }
    return;
  }
  if (!$('#blitz-box').hidden) {
    if (SES.bl && SES.bl.done) { if (e.key === 'Enter') { e.preventDefault(); nextBlitz(); } return; }
    if (UI.blChoice && /^[1-4]$/.test(e.key)) { const b = $$('#bl-ans .opt')[Number(e.key) - 1]; if (b) { e.preventDefault(); b.click(); } }
    return;
  }
  if (!$('#exam-box').hidden) {
    if (SES.ex && SES.ex.curDone) { if (e.key === 'Enter') { e.preventDefault(); $('#ex-next').click(); } return; }
    const tag2 = e.target.tagName;
    if (tag2 !== 'INPUT' && tag2 !== 'TEXTAREA' && /^[1-4]$/.test(e.key)) { const b = $$('#ex-body .opt')[Number(e.key) - 1]; if (b && !b.disabled) { e.preventDefault(); b.click(); } }
    return;
  }
  const tag = e.target.tagName, inField = tag === 'INPUT' || tag === 'TEXTAREA';
  if (SES.done) {
    if (inField && e.target.type === 'checkbox') { if (e.key === ' ') return; }
    else if (inField && !e.target.readOnly) return;
    if (/^[1-4]$/.test(e.key)) { const b = $('#grades [data-g="' + e.key + '"]'); if (b) { e.preventDefault(); b.click(); } }
    else if (e.key === 'Enter' || (e.key === ' ' && tag !== 'BUTTON')) { const b = $('#grades .rec') || $('#grades [data-g]'); if (b) { e.preventDefault(); b.click(); } }
    return;
  }
  if (inField) { if (SES.kind === 'q' && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); reveal(false); } return; }
  if (e.ctrlKey || e.metaKey) return;
  if (/^[1-9]$/.test(e.key)) { const b = $$(SES.kind === 'o' ? '#pool .opt' : '#ans .opt')[Number(e.key) - 1]; if (b) { e.preventDefault(); b.click(); } }
  else if (e.key === 'Enter') { const b = $('#check'); if (b && !b.disabled) { e.preventDefault(); b.click(); } }
  else if (e.key === 'Backspace' && SES.kind === 'o' && SES.seq.length) { e.preventDefault(); SES.seq.pop(); drawOrder(); }
});
['#cs', '#cm', '#cst'].forEach(s => $(s).addEventListener('input', () => renderCards(false)));
$('#c-more').onclick = () => { cardLimit += 300; renderCards(false); };
document.addEventListener('click', e => {
  const r = e.target.closest('[data-reset]'), p = e.target.closest('[data-sus]');
  if (r) { resetCard(r.dataset.reset); if (!$('#v-cards').hidden) renderCards(false); else renderProgress(); }
  if (p) { toggleSus(p.dataset.sus); renderCards(false); }
});
['#p-theme', '#p-new', '#p-steps', '#p-rsteps', '#p-max', '#p-order'].forEach(s => $(s).addEventListener('change', setPref));
$('#p-lvls').addEventListener('change', setPref);
$('#x-export').onclick = exportJson;
$('#x-copy').onclick = copyJson;
$('#x-import').addEventListener('change', e => { const f = e.target.files && e.target.files[0]; if (f) importFile(f); e.target.value = ''; });
$('#x-reset').onclick = askReset;
addEventListener('hashchange', () => { if (SES && !SES.ended && location.hash.slice(1) !== 'train' && location.hash !== '') { /* сессия продолжает жить */ } route(); });
addEventListener('claude:export', e => { try { e.detail.setRows('#cardlist', cardRows().map(c => { const st = stOf(c.id); return { 'Модуль': mname(c.m), 'Вопрос': c.q, 'Тип': TYPES[c.t], 'Уровень': c.lvl, 'Состояние': stateLabel(st), 'Ошибок': String(st ? st.l : 0) }; })); } catch (err) { /* нет экспорта */ } });
addEventListener('pagehide', save);

// ---------- запуск ----------
function boot(data) {
  if (data && data.ses && !data.ses.ended) {
    SES = Object.assign({ retry: {}, rnd: {}, q: [], mods: {}, wrong: [] }, data.ses, { waiting: false, cur: null });
    if (location.hash.slice(1) === 'train' || !location.hash) { panel('study'); clearInterval(TIMER); TIMER = setInterval(tick, 1000); tick(); next(); }
  }
  route();
  initSync();
}
const hot = globalThis.claude && globalThis.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => ({ ses: SES && !SES.ended ? { mode: SES.mode, t0: SES.t0, lim: SES.lim, n: SES.n, good: SES.good, ms: SES.ms, mods: SES.mods, wrong: SES.wrong, newN: SES.newN, sinceNew: SES.sinceNew, extraNew: SES.extraNew, q: SES.q, retry: SES.retry, timeUp: SES.timeUp } : null }));
if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data ? hot.data : {});
}
