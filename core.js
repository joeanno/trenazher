/* Тренажёр AIS — ядро без DOM: утилиты, генераторы задач, формула интервалов, разбор карточек.
   Подключается первым; карточки из data/*.js складываются в globalThis.TQ. */
(function (G) {
'use strict';
const MIN = 6e4, HOUR = 36e5, DAY = 864e5, SHIFT = 4 * HOUR; // учебный день начинается в 04:00

const MODS = ['', 'Основы сетей', 'IPv4, подсети, IPv6', 'TCP/UDP и протоколы', 'Коммутация и VLAN',
  'Маршрутизация', 'Периметр: ACL, firewall, VPN', 'Wi-Fi и 802.1X', 'Windows Server и AD', 'Linux',
  'Виртуализация и облако', 'HA, бэкапы, супервизия', 'Основы ИБ и криптография', 'Атаки', 'Харденинг',
  'SOC и инциденты', 'Уязвимости и pentest', 'GRC и право', 'Автоматизация', 'Траблшутинг', 'Собеседование (FR)',
  'PKI и TLS', 'Microsoft 365 и Entra ID', 'Почта и антифишинг', 'Защита Active Directory', 'Веб-безопасность',
  'Контейнеры и DevSecOps', 'Промышленные сети (OT)', 'Эксплуатация и ITIL', 'Журналы и детектирование',
  'Твоё CV и ответы RH (FR)', 'Моё CV: каждое слово и технология'];
// Номер модуля в данных (m) не меняется: от него зависят id карточек и прогресс.
// Порядок изучения и номера на экране задаёт PARTS: новые модули встают в свою часть курса.
const PARTS = [['🎯 Мини-курс: Моё CV (пройди первым)', [31, 30]], ['Сети', [1, 2, 3, 4, 5, 6, 7]],
  ['Системы и инфраструктура', [8, 9, 10, 11, 28, 18]],
  ['Безопасность', [12, 21, 13, 24, 14, 22, 23, 25, 26, 27, 29, 15, 16, 17]], ['Практика и собеседование', [19, 20]]];
// Мини-курс строго по твоему CV (технический разбор каждого слова + личные ответы RH)
const CV_MODS = [31, 30];
// Приоритетный маршрут к первой работе (Technicien N2 / Admin Sys Junior во Франции)
const JOB_MODS = [31, 30, 1, 2, 3, 4, 8, 10, 22, 28, 19, 20];
const ORDER = PARTS.reduce((a, p) => a.concat(p[1]), []);
const NO = {}; ORDER.forEach((m, i) => { NO[m] = i + 1; });
const NEWMODS = [21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31];
const TYPES = { m: 'Выбор ответа', x: 'Несколько ответов', i: 'Впиши ответ', o: 'Расставь по порядку',
  q: 'Вопрос собеседования', g: 'Задача-генератор' };

// ---------- утилиты ----------
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fmt = s => {
  const code = [];
  const t = esc(s).replace(/`([^`]+)`/g, (_, x) => '\u0000' + (code.push('<code>' + x + '</code>') - 1) + '\u0000')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/(^|[\s(«])\*([^*\s][^*]*?[^*\s]|[^*\s])\*(?=[\s).,;:!?»]|$)/g, '$1<em>$2</em>')
    .replace(/\n/g, '<br>');
  return t.replace(/\u0000(\d+)\u0000/g, (_, i) => code[i]);
};
// Конспект модуля (data/theory*.js): блоки через пустую строку, внутри блока — построчно. «## » подзаголовок,
// «- » пункт списка, «> » простыми словами, «= » пример, «| ... |» таблица, «@svg:id» схема из data/diagrams.js,
// «! » ловушка, «FR: » французские термины. Код пишется ⟦так⟧. Термины из data/glossary.js подсвечиваются автоматически.
let termRe = null, termMap = null;
function initTerms() {
  const g = globalThis.TG;
  if (!g || termRe) return;
  termMap = {};
  const keys = Object.keys(g).sort((a, b) => b.length - a.length);
  const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pat = keys.map(k => {
    termMap[k.toLowerCase()] = k;
    // Обычные слова (5+ букв без множественных заглавных, например Broadcast, Trunk, Firewall)
    // и словосочетания (Zero Trust, Reverse proxy) ищем независимо от заглавной первой буквы;
    // аббревиатуры (OU, AD, CA, ARP, MAC, TCP...) — строго с учётом регистра, чтобы не цеплять французское «ou».
    if (/^[A-Z][a-z]{2,}$/.test(k)) {
      const f = k[0];
      return '[' + f + f.toLowerCase() + ']' + escRe(k.slice(1));
    }
    if (k.includes(' ') && !/[A-Z]{2}/.test(k)) {
      return k.split(' ').map(w => /^[A-Z][a-z]{2,}$/.test(w) ? '[' + w[0] + w[0].toLowerCase() + ']' + escRe(w.slice(1)) : escRe(w)).join(' ');
    }
    return escRe(k);
  });
  termRe = new RegExp('(^|[^A-Za-zА-Яа-яЁё0-9_&])(' + pat.join('|') + ')(?=$|[^A-Za-zА-Яа-яЁё0-9_])', 'g');
}
function linkTerms(html, seen) {
  initTerms();
  if (!termRe) return html;
  const parts = html.split(/(<code[\s\S]*?<\/code>|<[^>]+>)/g);
  return parts.map(p => {
    if (!p || p[0] === '<') return p;
    return p.replace(termRe, (m, pre, word) => {
      const k = termMap[word.toLowerCase()];
      if (!k || seen.has(k)) return m;
      seen.add(k);
      return pre + '<button type="button" class="term" data-term="' + esc(k) + '" title="' + esc(globalThis.TG[k]) + '">' + word + '</button>';
    }).replace(/<\/button>-(?=[А-Яа-яЁёA-Za-z0-9])/g, '</button>&#8209;');
  }).join('');
}
const frOnly = s => String(s || '').split('·').map(p => p.split(/\s[—–]\s/)[0].replace(/\.$/, '').trim()).filter(Boolean).join('. ');
const mdPara = (t, seen) => {
  if (t.startsWith('! ')) return '<p class="trap">' + linkTerms(fmt(t.slice(2)), seen) + '</p>';
  if (t.startsWith('FR: ')) {
    const body = t.slice(4);
    return '<p class="fr"><button type="button" class="spk" data-spk="' + esc(frOnly(body)) + '" title="Прослушать произношение по-французски">🔊 FR</button> <b>По-французски.</b> ' + fmt(body) + '</p>';
  }
  if (t.startsWith('> ')) return '<div class="gist"><b>💡 Простыми словами:</b> ' + linkTerms(fmt(t.slice(2)), seen) + '</div>';
  if (t.startsWith('= ')) return '<div class="exbox"><b>📌 Пример:</b> ' + linkTerms(fmt(t.slice(2)), seen) + '</div>';
  return '<p>' + linkTerms(fmt(t), seen) + '</p>';
};
function mdTable(lines, seen) {
  const rows = lines.map(l => l.replace(/^\||\|$/g, '').split('|').map(c => c.trim()))
    .filter(r => !r.every(c => /^:?-{2,}:?$/.test(c)));
  if (!rows.length) return '';
  const head = '<thead><tr>' + rows[0].map(c => '<th>' + linkTerms(fmt(c), seen) + '</th>').join('') + '</tr></thead>';
  const body = rows.slice(1).length
    ? '<tbody>' + rows.slice(1).map(r => '<tr>' + r.map(c => '<td>' + linkTerms(fmt(c), seen) + '</td>').join('') + '</tr>').join('') + '</tbody>'
    : '';
  return '<div class="tscroll"><table class="tgrid">' + head + body + '</table></div>';
}
function mdDiag(id) {
  const d = globalThis.TD && globalThis.TD[id];
  if (!d) return '';
  return '<figure class="diag">' + d.svg + (d.cap ? '<figcaption>' + esc(d.cap) + '</figcaption>' : '') + '</figure>';
}
function mdImg(spec) {
  const i = spec.indexOf('|');
  const file = (i >= 0 ? spec.slice(0, i) : spec).trim();
  const cap = i >= 0 ? spec.slice(i + 1).trim() : '';
  if (!file) return '';
  return '<figure class="illo"><img src="img/' + esc(file) + '" alt="' + esc(cap) + '" loading="lazy" decoding="async">' +
    (cap ? '<figcaption>' + esc(cap) + '</figcaption>' : '') + '</figure>';
}
const md = s => {
  const seen = new Set();
  return String(s || '').trim().split(/\n\s*\n/).map(b => {
    const out = []; let ul = null, para = null, tbl = null;
    const flush = () => {
      if (ul) { out.push('<ul>' + ul.map(l => '<li>' + linkTerms(fmt(l), seen) + '</li>').join('') + '</ul>'); ul = null; }
      if (tbl) { out.push(mdTable(tbl, seen)); tbl = null; }
      if (para) { out.push(mdPara(para.join('\n'), seen)); para = null; }
    };
    for (const l of b.trim().replace(/⟦([^⟧]+)⟧/g, '`$1`').split('\n').map(x => x.trim())) {
      if (l.startsWith('## ')) { flush(); out.push('<h3>' + fmt(l.slice(3)) + '</h3>'); }
      else if (l.startsWith('@svg:')) { flush(); out.push(mdDiag(l.slice(5).trim())); }
      else if (l.startsWith('@img:')) { flush(); out.push(mdImg(l.slice(5).trim())); }
      else if (l.startsWith('|')) { if (ul || para) flush(); (tbl = tbl || []).push(l); }
      else if (l.startsWith('> ') || l.startsWith('= ')) { flush(); out.push(mdPara(l, seen)); }
      else if (l.startsWith('- ')) { if (para || tbl) flush(); (ul = ul || []).push(l.slice(2)); }
      else { if (ul || tbl) flush(); (para = para || []).push(l); }
    }
    flush();
    return out.join('');
  }).join('');
};
// Сравнение без регистра и без диакритики: «sécurité» = «securite», ё = е; типографский апостроф = обычный.
const norm = s => String(s == null ? '' : s).toLowerCase().replace(/ё/g, 'е').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/œ/g, 'oe').replace(/[’`]/g, "'").replace(/[\u00a0\s]+/g, ' ')
  .replace(/^[\s.,;:!?"'«»]+|[\s.,;:!?"'«»]+$/g, '');
const loose = s => norm(s).replace(/[\s\-_]/g, '').replace(/^\//, '');
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
const hash = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(36); };
const pad = n => String(n).padStart(2, '0');
const dayKey = ms => { const d = new Date(ms - SHIFT); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
const addDays = (k, n) => { const p = k.split('-').map(Number); const t = new Date(p[0], p[1] - 1, p[2] + n); return t.getFullYear() + '-' + pad(t.getMonth() + 1) + '-' + pad(t.getDate()); };
const fmtIv = ms => {
  if (ms < HOUR) return Math.max(1, Math.round(ms / MIN)) + ' мин';
  if (ms < DAY * 0.95) return Math.round(ms / HOUR) + ' ч';
  const d = ms / DAY;
  if (d < 30) return Math.round(d) + ' д';
  if (d < 365) return (d / 30).toFixed(1).replace('.', ',') + ' мес';
  return (d / 365).toFixed(1).replace('.', ',') + ' г';
};

// ---------- сеть: арифметика адресов ----------
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const ip2n = s => s.split('.').reduce((a, o) => a * 256 + Number(o), 0);
const n2ip = n => [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
const maskOf = p => (p ? (0xFFFFFFFF << (32 - p)) >>> 0 : 0);
const netOf = (n, p) => (n & maskOf(p)) >>> 0;
const bcOf = (n, p) => (netOf(n, p) | (~maskOf(p))) >>> 0;
const randHost = (p1, p2) => {
  for (;;) {
    const p = R(p1, p2);
    const base = pick([[10, R(0, 255)], [172, R(16, 31)], [192, 168]]);
    const n = ip2n(base.concat([R(0, 255), R(1, 254)]).join('.'));
    if (n !== netOf(n, p) && n !== bcOf(n, p)) return { n, p };
  }
};
const blockEx = (n, p) => {
  const m = maskOf(p), net = netOf(n, p), bc = bcOf(n, p);
  const idx = Math.min(3, Math.floor(p / 8));
  const mo = (m >>> (24 - 8 * idx)) & 255, block = 256 - mo;
  const val = (n >>> (24 - 8 * idx)) & 255, start = Math.floor(val / block) * block;
  return 'Маска /' + p + ' = ' + n2ip(m) + '. Интересный октет — ' + (idx + 1) + '-й (в маске там ' + mo +
    '), шаг блока = 256 − ' + mo + ' = ' + block + '. Значение ' + val + ' попадает в блок ' + start + '–' + (start + block - 1) +
    '.\nСеть ' + n2ip(net) + ', первый хост ' + n2ip(net + 1) + ', последний ' + n2ip(bc - 1) + ', broadcast ' + n2ip(bc) + '.';
};
const v6expand = s => {
  s = String(s).trim().toLowerCase();
  if (!/^[0-9a-f:]+$/.test(s) || (s.match(/::/g) || []).length > 1) return null;
  let parts;
  if (s.includes('::')) {
    const [a, b] = s.split('::');
    const L = a ? a.split(':') : [], Rr = b ? b.split(':') : [];
    const fill = 8 - L.length - Rr.length;
    if (fill < 1) return null;
    parts = L.concat(Array(fill).fill('0'), Rr);
  } else parts = s.split(':');
  if (parts.length !== 8 || parts.some(x => !/^[0-9a-f]{1,4}$/.test(x))) return null;
  return parts.map(x => x.padStart(4, '0')).join(':');
};
const v6compress = full => {
  const g = full.split(':').map(x => x.replace(/^0+(?=.)/, ''));
  let bs = -1, bl = 0;
  for (let i = 0; i < 8;) { if (g[i] === '0') { let j = i; while (j < 8 && g[j] === '0') j++; if (j - i > bl) { bs = i; bl = j - i; } i = j; } else i++; }
  if (bl < 2) return g.join(':');
  return g.slice(0, bs).join(':') + '::' + g.slice(bs + bl).join(':');
};

// ---------- генераторы задач (бесконечные варианты) ----------
const GEN = {
  net: () => { const h = randHost(17, 30); return { q: 'Хост **' + n2ip(h.n) + '/' + h.p + '**. Какой адрес сети?', a: [n2ip(netOf(h.n, h.p))], ex: blockEx(h.n, h.p) }; },
  bc: () => { const h = randHost(17, 30); return { q: 'Хост **' + n2ip(h.n) + '/' + h.p + '**. Какой broadcast-адрес?', a: [n2ip(bcOf(h.n, h.p))], ex: blockEx(h.n, h.p) }; },
  first: () => { const h = randHost(17, 30); return { q: 'Хост **' + n2ip(h.n) + '/' + h.p + '**. Первый пригодный адрес хоста в этой подсети?', a: [n2ip(netOf(h.n, h.p) + 1)], ex: blockEx(h.n, h.p) }; },
  last: () => { const h = randHost(17, 30); return { q: 'Хост **' + n2ip(h.n) + '/' + h.p + '**. Последний пригодный адрес хоста?', a: [n2ip(bcOf(h.n, h.p) - 1)], ex: blockEx(h.n, h.p) }; },
  hosts: () => { const p = R(16, 30), h = Math.pow(2, 32 - p) - 2; return { q: 'Сколько адресов для хостов в подсети **/' + p + '**?', a: [String(h)], ex: '2^(32 − ' + p + ') − 2 = 2^' + (32 - p) + ' − 2 = ' + h + '. Минус 2: адрес сети и broadcast.' }; },
  mask: () => { const p = R(8, 30); return { q: 'Запиши префикс **/' + p + '** в виде маски (255.x.x.x).', a: [n2ip(maskOf(p))], ex: '/' + p + ' = ' + p + ' единиц слева. Октеты: 8 единиц = 255, 7 = 254, 6 = 252, 5 = 248, 4 = 240, 3 = 224, 2 = 192, 1 = 128. Ответ: ' + n2ip(maskOf(p)) + '.' }; },
  prefix: () => { const p = R(8, 30); return { q: 'Маска **' + n2ip(maskOf(p)) + '**. Какой это префикс (/n)?', a: [String(p), '/' + p], ex: 'Считаем единицы: 255 = 8, 254 = 7, 252 = 6, 248 = 5, 240 = 4, 224 = 3, 192 = 2, 128 = 1. Итого /' + p + '.' }; },
  wild: () => { const p = R(8, 30), w = n2ip((~maskOf(p)) >>> 0); return { q: 'Wildcard-маска (для ACL и OSPF) для префикса **/' + p + '**?', a: [w], ex: 'Wildcard = 255.255.255.255 − маска (' + n2ip(maskOf(p)) + ') = ' + w + '.' }; },
  need: () => { const p = R(20, 30), lo = Math.max(1, Math.pow(2, 31 - p) - 1), hi = Math.pow(2, 32 - p) - 2, n = R(lo, hi); return { q: 'Нужна подсеть минимум на **' + n + ' хостов**. Какой самый длинный (самый экономный) префикс подойдёт?', a: ['/' + p, String(p)], ex: '/' + p + ' даёт ' + hi + ' хостов (2^' + (32 - p) + ' − 2), а /' + (p + 1) + ' дал бы только ' + Math.max(0, Math.pow(2, 31 - p) - 2) + '.' }; },
  count: () => { const a = R(16, 26), b = R(a + 1, Math.min(30, a + 6)), k = Math.pow(2, b - a); return { q: 'Сеть **/' + a + '** делим на подсети **/' + b + '**. Сколько подсетей получится?', a: [String(k)], ex: 'Заимствовано ' + (b - a) + ' бит: 2^' + (b - a) + ' = ' + k + ' подсетей.' }; },
  same: () => {
    const h = randHost(20, 29), net = netOf(h.n, h.p), bc = bcOf(h.n, h.p), size = bc - net + 1;
    let m, yes = Math.random() < 0.5;
    if (yes) m = net + R(1, size - 2);
    else { m = (Math.random() < 0.5 && net >= size) ? net - size + R(1, size - 2) : bc + 1 + R(1, size - 2); }
    if (m === h.n) m = (m === net + 1) ? net + 2 : net + 1;
    yes = netOf(m, h.p) === net;
    return { q: 'Адреса **' + n2ip(h.n) + '** и **' + n2ip(m) + '**, оба с маской **/' + h.p + '**. Они в одной подсети?', c: yes ? 'Да' : 'Нет', w: [yes ? 'Нет' : 'Да'],
      ex: n2ip(h.n) + ' → сеть ' + n2ip(net) + '; ' + n2ip(m) + ' → сеть ' + n2ip(netOf(m, h.p)) + '. Шаг блока /' + h.p + ': ' + size + ' адресов.' };
  },
  cls: () => {
    const c = pick(['A', 'B', 'C', 'D', 'E']), r = { A: [1, 126], B: [128, 191], C: [192, 223], D: [224, 239], E: [240, 254] }[c];
    const ip = [R(r[0], r[1]), R(0, 255), R(0, 255), R(1, 254)].join('.');
    return { q: 'Какой класс у адреса **' + ip + '** в старой классовой адресации?', c: c, w: ['A', 'B', 'C', 'D', 'E'].filter(x => x !== c).slice(0, 3),
      ex: 'Первый октет: A 1–126, B 128–191, C 192–223, D 224–239 (multicast), E 240–255 (резерв). 127 — loopback. Классы устарели (CIDR с 1993), но во Франции о них всё ещё спрашивают.' };
  },
  type: () => {
    const kinds = [
      ['Частный (RFC 1918)', () => pick([[10, R(0, 255), R(0, 255), R(1, 254)], [172, R(16, 31), R(0, 255), R(1, 254)], [192, 168, R(0, 255), R(1, 254)]])],
      ['Публичный', () => pick([[pick([5, 31, 46, 62, 80, 85, 91, 109, 145, 151, 176, 185, 193, 212, 217]), R(0, 255), R(0, 255), R(1, 254)], [172, R(32, 63), R(0, 255), R(1, 254)], [192, pick([167, 169, 170]), R(0, 255), R(1, 254)]])],
      ['APIPA / link-local (169.254/16)', () => [169, 254, R(1, 254), R(1, 254)]],
      ['Loopback (127/8)', () => [127, R(0, 255), R(0, 255), R(1, 254)]],
      ['Multicast (224/4)', () => [R(224, 239), R(0, 255), R(0, 255), R(1, 254)]],
      ['CGNAT (100.64/10)', () => [100, R(64, 127), R(0, 255), R(1, 254)]]
    ];
    const k = pick(kinds), ip = k[1]().join('.');
    return { q: 'Что это за адрес: **' + ip + '**?', c: k[0], w: shuffle(kinds.filter(x => x !== k).map(x => x[0])).slice(0, 3),
      ex: 'RFC 1918: 10/8, 172.16/12 (172.16–172.31), 192.168/16. 169.254/16 — APIPA (DHCP не ответил). 127/8 — loopback. 224–239 — multicast. 100.64/10 — адреса CGNAT у провайдеров. Остальное — публичные (172.32.x.x уже публичный!).' };
  },
  bin: () => { const n = R(0, 255), b = n.toString(2).padStart(8, '0'); return { q: 'Переведи октет **' + n + '** в двоичный вид (ровно 8 бит).', a: [b], ex: 'Веса: 128 64 32 16 8 4 2 1. ' + n + ' = ' + [128, 64, 32, 16, 8, 4, 2, 1].filter(w => n & w).join(' + ') + (n ? '' : '0') + ' → ' + b + '.' }; },
  dec: () => { const n = R(0, 255), b = n.toString(2).padStart(8, '0'); return { q: 'Переведи **' + b + '** в десятичное число.', a: [String(n)], ex: 'Веса: 128 64 32 16 8 4 2 1. Складываем веса там, где 1: ' + ([128, 64, 32, 16, 8, 4, 2, 1].filter(w => n & w).join(' + ') || '0') + ' = ' + n + '.' }; },
  v6: () => {
    const g = Array.from({ length: 8 }, () => { const r = Math.random(); return r < 0.3 ? '0000' : r < 0.6 ? R(1, 255).toString(16).padStart(4, '0') : R(256, 65535).toString(16).padStart(4, '0'); });
    g[0] = '2001'; g[1] = pick(['0db8', '0470', '41d0', '0bc8']);
    const s = R(2, 4), len = R(2, Math.min(4, 8 - s)); for (let i = s; i < s + len; i++) g[i] = '0000';
    const full = g.join(':'), can = v6compress(full);
    return { q: 'Сократи IPv6-адрес по правилам:\n`' + full + '`', a: [can], chk: v => { const e = v6expand(v); return !!e && e === full && v.trim().length <= can.length; },
      ex: 'Правила: 1) убрать ведущие нули в каждой группе; 2) самую длинную серию нулевых групп заменить на :: (только один раз). Ответ: ' + can };
  },
  v6t: () => {
    const kinds = [
      ['Link-local (fe80::/10)', () => 'fe80::' + R(1, 65535).toString(16) + ':' + R(1, 255).toString(16) + 'ff:fe' + R(16, 255).toString(16) + ':' + R(1, 65535).toString(16)],
      ['Global unicast (2000::/3)', () => pick(['2001:db8:', '2a01:e0a:', '2001:41d0:', '2a02:8428:']) + R(1, 65535).toString(16) + '::' + R(1, 255).toString(16)],
      ['Unique local (fc00::/7)', () => 'fd' + R(16, 255).toString(16) + ':' + R(1, 65535).toString(16) + ':' + R(1, 65535).toString(16) + '::' + R(1, 99)],
      ['Multicast (ff00::/8)', () => pick(['ff02::1', 'ff02::2', 'ff02::1:ff' + R(16, 255).toString(16) + ':' + R(1, 65535).toString(16), 'ff05::1:3'])],
      ['Loopback (::1)', () => '::1']
    ];
    const k = pick(kinds);
    return { q: 'Какой тип у IPv6-адреса **' + k[1]() + '**?', c: k[0], w: shuffle(kinds.filter(x => x !== k).map(x => x[0])).slice(0, 3),
      ex: 'fe80::/10 — link-local (есть на каждом интерфейсе), 2000::/3 — глобальные (интернет), fc00::/7 (на практике fd..) — уникальные локальные, как RFC 1918, ff00::/8 — multicast (ff02::1 — все узлы), ::1 — loopback.' };
  }
};
const GEN_TITLES = { net: 'Подсеть: адрес сети', bc: 'Подсеть: broadcast', first: 'Подсеть: первый хост', last: 'Подсеть: последний хост',
  hosts: 'Сколько хостов в /n', mask: 'Префикс → маска', prefix: 'Маска → префикс', wild: 'Wildcard-маска', need: 'Префикс под N хостов',
  count: 'Сколько подсетей', same: 'В одной ли подсети', cls: 'Класс адреса', type: 'Тип IPv4-адреса', bin: 'Десятичное → двоичное',
  dec: 'Двоичное → десятичное', v6: 'Сокращение IPv6', v6t: 'Тип IPv6-адреса' };

// ---------- карточки ----------
// Формат строки данных: [тип+уровень, вопрос, ...]. Тип: m выбор, x несколько, i ввод, o порядок, q устный, g генератор.
// Уровень: J (по умолчанию), C, E — вторая буква типа, например "mC".
const parseKp = s => {
  const p = String(s).split('::');
  const t = p[0].trim();
  let k = p[1] ? p[1].split(',').map(x => norm(x)).filter(Boolean) : [];
  if (!k.length) k = norm(t).split(/[^a-zа-я0-9]+/i).filter(w => w.length >= 4).map(w => w.slice(0, Math.max(4, Math.min(6, w.length - 2))));
  return { t, k };
};
const parseCard = (m, a) => {
  const t = a[0][0], lvl = a[0][1] || 'J';
  const c = { m, t, lvl, q: a[1] };
  if (t === 'm' || t === 'x') { c.c = a[2]; c.w = a[3] || []; c.ex = a[4] || ''; }
  else if (t === 'i') { c.a = a[2]; c.ex = a[3] || ''; }
  else if (t === 'o') { c.items = a[2]; c.ex = a[3] || ''; }
  else if (t === 'q') { c.ans = a[2]; c.kp = (a[3] || []).map(parseKp); }
  else if (t === 'g') { c.gen = a[2]; c.q = a[1] || GEN_TITLES[a[2]]; c.ex = ''; }
  c.id = 'm' + m + '-' + t + '-' + hash(t + '|' + (t === 'g' ? a[2] : a[1]));
  return c;
};
const accepted = (list, v) => { const n = norm(v), l = loose(v); return list.some(x => norm(x) === n || loose(x) === l); };
const kpHit = (kp, text) => { const n = norm(text); return !!n && kp.k.some(k => n.includes(k)); };

// ---------- мини-блоки теории и привязка карточек к блокам ----------
const GEN_BLK = { mask: 0, prefix: 0, wild: 0, bin: 0, dec: 0, net: 1, bc: 1, first: 1, last: 1, hosts: 1, same: 1, cls: 2, type: 2, need: 3, count: 3, v6: 4, v6t: 4 };
const STOP_W = new Set(['что','как','для','или','при','без','под','над','про','все','это','его','она','они','так','где','кто','чем','если','нет','или','que','les','des','une','est','pas','pour','sur','avec','dans','par','qui','plus','sont','vous','votre','the','and','for','with']);
const tokSet = s => {
  const out = new Set();
  const raw = norm(String(s || '').replace(/@svg:\S+/g, ' ').replace(/@img:[^|\n]+\|/g, ' ').replace(/⟦([^⟧]+)⟧/g, ' $1 '));
  for (const w of raw.split(/[^a-zа-я0-9.\/+-]+/i)) {
    const clean = w.replace(/^[.\/+-]+|[.\/+-]+$/g, '');
    if (clean.length < 2 || STOP_W.has(clean)) continue;
    out.add(clean);
    if (clean.length >= 6) out.add(clean.slice(0, 5));
  }
  return out;
};
function parseTheory(raw) {
  const res = { intro: '', blocks: [], trap: '', fr: '' };
  if (!raw) return res;
  const parts = String(raw).trim().split(/\n\s*\n/);
  let cur = null;
  for (const p of parts) {
    const t = p.trim();
    if (!t) continue;
    if (t.startsWith('! ')) { res.trap = t; continue; }
    if (t.startsWith('FR: ')) { res.fr = t; continue; }
    const lines = t.split('\n');
    if (lines[0].trim().startsWith('## ')) {
      cur = { idx: res.blocks.length, title: lines[0].trim().slice(3).trim(), raw: lines.slice(1).join('\n').trim() };
      res.blocks.push(cur);
    } else if (cur) {
      cur.raw = (cur.raw ? cur.raw + '\n\n' : '') + t;
    } else {
      res.intro = (res.intro ? res.intro + '\n\n' : '') + t;
    }
  }
  return res;
}
function cardText(c) {
  const bits = [c.q];
  if (c.t === 'm') bits.push(c.c, c.ex);
  else if (c.t === 'x') bits.push((c.c || []).join(' '), c.ex);
  else if (c.t === 'i') bits.push((c.a || []).join(' '), c.ex);
  else if (c.t === 'o') bits.push((c.items || []).join(' '), c.ex);
  else if (c.t === 'q') bits.push(c.ans);
  return bits.filter(Boolean).join(' ');
}
function assignBlocks(cards, tt) {
  const parsed = {}, byMod = {};
  for (const c of cards) (byMod[c.m] = byMod[c.m] || []).push(c);
  for (const mStr in byMod) {
    const m = Number(mStr), list = byMod[m], pt = parseTheory(tt[m]);
    parsed[m] = pt;
    const bs = pt.blocks;
    if (!bs.length) { for (const c of list) c.blk = 0; continue; }
    const df = {}, bToks = bs.map(b => {
      const ts = tokSet(b.title), bsSet = tokSet(b.raw);
      const union = new Set([...ts, ...bsSet]);
      for (const w of union) df[w] = (df[w] || 0) + 1;
      return { ts, bs: bsSet };
    });
    const N = bs.length;
    list.forEach((c, pos) => {
      if (c.t === 'g' && GEN_BLK[c.gen] != null && GEN_BLK[c.gen] < N) { c.blk = GEN_BLK[c.gen]; return; }
      const ct = tokSet(cardText(c));
      const approx = Math.min(N - 1, Math.floor(pos * N / list.length));
      let best = approx, bestSc = -1;
      for (let i = 0; i < N; i++) {
        let sc = 0;
        for (const w of ct) {
          const d = df[w];
          if (!d) continue;
          const idf = Math.log((N + 1) / d) + 0.4;
          if (bToks[i].ts.has(w)) sc += 3.2 * idf;
          if (bToks[i].bs.has(w)) sc += 1.0 * idf;
        }
        // мягкий позиционный приоритет для разрешения ничьих (карточки идут в порядке конспекта)
        const dist = Math.abs(i - approx);
        sc += Math.max(0, 0.45 - dist * 0.15);
        if (sc > bestSc) { bestSc = sc; best = i; }
      }
      c.blk = best;
    });
  }
  return parsed;
}

// ---------- формула интервалов (вариант SM-2 с шагами изучения, как в Anki) ----------
// Состояния: 0 новая, 1 изучение, 2 повторение, 3 переучивание. Оценки: 1 Снова, 2 Трудно, 3 Хорошо, 4 Легко.
const DEFAULTS = { newPerDay: 20, steps: [1, 10], rsteps: [10], maxIv: 365, sessMin: 30, order: 'mod', lvls: ['J', 'C', 'E'],
  mods: ORDER.slice(), mv: 4, gens: Object.keys(GEN), theme: '' };
const blank = now => ({ s: 0, st: 0, e: 2.5, iv: 0, due: now, r: 0, l: 0, t: 0 });
function sched(p, g, now, set, fuzz) {
  const L = set.steps && set.steps.length ? set.steps : [1], RL = set.rsteps || [];
  const c = Object.assign(blank(now), p || {});
  c.r++; c.t = now;
  const grad = iv => { c.s = 2; c.st = 0; c.iv = iv; c.due = now + iv * DAY; };
  if (c.s === 0) { c.s = 1; c.st = 0; }
  if (c.s === 1) {
    if (g === 1) { c.st = 0; c.due = now + L[0] * MIN; }
    else if (g === 2) { const d = c.st === 0 && L.length > 1 ? (L[0] + L[1]) / 2 : L[Math.min(c.st, L.length - 1)] * 1.5; c.due = now + d * MIN; }
    else if (g === 3) { c.st++; if (c.st >= L.length) grad(1); else c.due = now + L[c.st] * MIN; }
    else grad(4);
    return c;
  }
  if (c.s === 3) {
    if (!RL.length || g === 4) { grad(g === 4 ? c.iv + 1 : c.iv); return c; }
    if (g === 1) { c.st = 0; c.due = now + RL[0] * MIN; }
    else if (g === 2) c.due = now + RL[Math.min(c.st, RL.length - 1)] * 1.5 * MIN;
    else { c.st++; if (c.st >= RL.length) grad(c.iv); else c.due = now + RL[c.st] * MIN; }
    return c;
  }
  // повторение
  const late = Math.max(0, (now - c.due) / DAY), e0 = c.e;
  if (g === 1) {
    c.l++; c.e = Math.max(1.3, e0 - 0.2); c.iv = Math.max(1, Math.round(c.iv * 0.2));
    if (RL.length) { c.s = 3; c.st = 0; c.due = now + RL[0] * MIN; } else c.due = now + c.iv * DAY;
    return c;
  }
  let iv;
  if (g === 2) { iv = Math.max(c.iv + 1, Math.round(c.iv * 1.2)); c.e = Math.max(1.3, e0 - 0.15); }
  else if (g === 3) iv = Math.max(c.iv + 1, Math.round((c.iv + late / 2) * e0));
  else { iv = Math.max(c.iv + 2, Math.round((c.iv + late) * e0 * 1.3)); c.e = e0 + 0.15; }
  if (fuzz && iv >= 3) iv = Math.max(c.iv + 1, Math.round(iv * (0.95 + Math.random() * 0.1)));
  c.iv = Math.min(set.maxIv || 365, iv); c.due = now + c.iv * DAY;
  return c;
}

// ---------- план подготовки на 14 дней ----------
const PLAN14 = [
  { d: 1, title: 'Моё CV · Стажировка ENVEA (блоки 1–2)', desc: 'Разбираем до автоматизма все слова ENVEA (Windows 11 IoT, UAC, NIS2, Manifest, SCM, PowerShell, Sysprep, Clonezilla) + 2 личных кейса.', acts: [
    { l: 'CV · Блок 1 (ENVEA)', t: 'blk', m: 31, b: 0 }, { l: 'CV · Блок 2 (Sysprep/PS)', t: 'blk', m: 31, b: 1 }, { l: 'Кейс #7 ENVEA', t: 'case', id: 'c07' }, { l: 'Кейс #8 RDP/PS', t: 'case', id: 'c08' }
  ] },
  { d: 2, title: 'Моё CV · Проекты и все 5 строк Compétences (блоки 3–7)', desc: 'INTEK, LDS, 3 учебных проекта (BloodHound, Stormshield, RODC, ALB/RDS/ElastiCache) и все инструменты (Nagios, Rsyslog, Ansible, GLPI).', acts: [
    { l: 'CV · Блок 3 (INTEK/LDS)', t: 'blk', m: 31, b: 2 }, { l: 'CV · Блок 4 (Проекты)', t: 'blk', m: 31, b: 3 }, { l: 'CV · Блок 7 (Nagios/GLPI)', t: 'blk', m: 31, b: 6 }, { l: 'Кейс #9 Sysprep', t: 'case', id: 'c09' }
  ] },
  { d: 3, title: 'Ответы RH и рассказ о себе по-французски', desc: 'Репетируй вслух с кнопкой 🔊 FR и таймером 45 сек: презентация, «дырки» 2019–2025, почему не взяли в ENVEA, зарплата.', acts: [
    { l: 'Модуль: Ответы RH (FR)', t: 'blk', m: 30, b: 0 }, { l: '15 мин повторение SM-2', t: 'srs' }
  ] },
  { d: 4, title: 'Сети · База: OSI, MAC, Switch, ARP и путь пакета', desc: 'Уровни OSI, обучение коммутатора, ARP (посылка IP vs грузовики MAC) + диагностика MTU/VPN.', acts: [
    { l: 'Модуль: Основы сетей', t: 'blk', m: 1, b: 0 }, { l: 'Кейс #14 VPN/MTU', t: 'case', id: 'c14' }, { l: 'Блиц: порты (5 мин)', t: 'blitz', cat: 'port' }
  ] },
  { d: 5, title: 'Сети · IPv4, подсети, NAT/PAT и IPv6', desc: 'Метод шага блока (/24–/30), RFC 1918, APIPA и 10 минут живого генератора подсетей до уверенности.', acts: [
    { l: 'Модуль: Подсети и NAT', t: 'blk', m: 2, b: 0 }, { l: 'Генератор подсетей', t: 'subnet' }, { l: 'Кейс #1 APIPA/DHCP', t: 'case', id: 'c01' }
  ] },
  { d: 6, title: 'Сети · TCP/UDP, порты, DHCP, DNS, HTTPS', desc: 'Рукопожатие TCP, DORA, главные записи DNS (A, MX, TXT, SRV) + доводим 16 портов до рефлекса.', acts: [
    { l: 'Модуль: TCP/UDP/DNS', t: 'blk', m: 3, b: 0 }, { l: 'Блиц: все 16 портов', t: 'blitz', cat: 'port' }, { l: 'Кейс #2 DNS', t: 'case', id: 'c02' }
  ] },
  { d: 7, title: 'Сети · Коммутация, VLAN, Trunk и STP + повторение', desc: 'Access vs Trunk 802.1Q, защита портов и ловушка «allowed vlan add» + повторение недели (SM-2).', acts: [
    { l: 'Модуль: VLAN и STP', t: 'blk', m: 4, b: 0 }, { l: 'Кейс #3 Trunk VLAN', t: 'case', id: 'c03' }, { l: 'Блиц: Cisco IOS', t: 'blitz', cat: 'cisco' }, { l: 'Повторение SM-2', t: 'srs' }
  ] },
  { d: 8, title: 'Сети · OSPF, HSRP, Firewall, DMZ и VPN', desc: 'Объезд аварии OSPF, виртуальный шлюз HSRP/VRRP, DMZ и VPN IPsec/SSL (плюс 802.1X/RADIUS).', acts: [
    { l: 'Модуль: Маршрутизация', t: 'blk', m: 5, b: 0 }, { l: 'Модуль: Периметр и VPN', t: 'blk', m: 6, b: 0 }, { l: 'Кейс #16 OSPF ExStart', t: 'case', id: 'c16' }
  ] },
  { d: 9, title: 'Системы · Windows Server, Active Directory, GPO, AGDLP', desc: 'Лес/домен/OU, LSDOU, Share vs NTFS, 5 ролей FSMO и главные Event ID Windows.', acts: [
    { l: 'Модуль: Windows и AD', t: 'blk', m: 8, b: 0 }, { l: 'Кейс #4 Share/NTFS', t: 'case', id: 'c04' }, { l: 'Кейс #5 GPO', t: 'case', id: 'c05' }, { l: 'Кейс #6 Блокировка 4740', t: 'case', id: 'c06' }
  ] },
  { d: 10, title: 'Системы · Linux, службы systemd и команды', desc: 'Права chmod 600/640/755, ip a, ss -tulpn, systemctl, journalctl, df/du и ключи SSH (плюс 15 мин в WSL2 руками!).', acts: [
    { l: 'Модуль: Linux', t: 'blk', m: 9, b: 0 }, { l: 'Блиц: команды Linux', t: 'blitz', cat: 'lin' }, { l: 'Кейс #10 df vs du', t: 'case', id: 'c10' }, { l: 'Кейс #11 Nginx 443', t: 'case', id: 'c11' }
  ] },
  { d: 11, title: 'Инфраструктура · Виртуализация, RAID, Бэкапы 3-2-1-1-0 и Veeam', desc: 'ESXi/Hyper-V/vMotion, snapshot ≠ бэкап, RAID 1/5/6/10, RPO/RTO и Veeam Instant Recovery / Hardened repo.', acts: [
    { l: 'Модуль: Виртуализация', t: 'blk', m: 10, b: 0 }, { l: 'Модуль: HA и бэкапы', t: 'blk', m: 11, b: 0 }, { l: 'Блиц: команды Windows', t: 'blitz', cat: 'win' }
  ] },
  { d: 12, title: 'Безопасность · Microsoft 365, Entra ID и Почта (SPF/DKIM/DMARC)', desc: 'Гибрид Entra Connect, Conditional Access, фишинг AiTM, FOVI и жёсткий DMARC p=reject.', acts: [
    { l: 'Модуль: M365 и Entra ID', t: 'blk', m: 22, b: 0 }, { l: 'Модуль: Почта', t: 'blk', m: 23, b: 0 }, { l: 'Кейс #12 Фишинг AiTM', t: 'case', id: 'c12' }, { l: 'Кейс #15 FOVI', t: 'case', id: 'c15' }
  ] },
  { d: 13, title: 'Эксплуатация · ITIL/GLPI, Логи/Event ID и Траблшутинг', desc: 'Incident vs Request vs Problem vs Change, SLA, Event ID 4624/4625/4740/4688/7045/1102 и диагностика снизу вверх.', acts: [
    { l: 'Модуль: ITIL и GLPI', t: 'blk', m: 28, b: 0 }, { l: 'Модуль: Траблшутинг', t: 'blk', m: 19, b: 0 }, { l: 'Блиц: Event ID', t: 'blitz', cat: 'ev' }
  ] },
  { d: 14, title: 'Генеральная репетиция собеседования (FR)', desc: 'Закрываем слабые места, прогоняем 10 устных вопросов по-французски с таймером 45 сек и решаем 3 кейса подряд!', acts: [
    { l: 'Пробное собеседование (FR)', t: 'oral' }, { l: 'Разобрать слабые места', t: 'weak' }, { l: 'Кейс #13 Увольнение M365', t: 'case', id: 'c13' }, { l: 'Блиц: всё подряд', t: 'blitz', cat: 'all' }
  ] }
];

// ---------- 10 коротких практик руками (вне тренажёра, бесплатно на одном ноутбуке) ----------
const LABS10 = [
  { id: 'l01', grp: 'Cisco Packet Tracer (бесплатно)', time: '20 мин', title: 'ARP и смена MAC на маршрутизаторе',
    goal: 'Глазами увидеть, почему IP-адрес не меняется всю дорогу, а MAC-адрес меняется на маршрутизаторе.',
    steps: [
      'Собери схему: PC1 (10.1.1.10/24, шлюз 10.1.1.1) → Switch → Router (Gi0/0 = 10.1.1.1/24, Gi0/1 = 10.2.2.1/24) → Server (10.2.2.20/24, шлюз 10.2.2.1).',
      'Переключись в режим Simulation (внизу справа), в Edit Filters оставь только ARP и ICMP.',
      'С PC1 запусти `ping 10.2.2.20` и нажимай Capture/Forward по шагам: увидишь сначала broadcast ARP к роутеру, затем ICMP.',
      'Кликни на пакет до роутера и после роутера (Inbound / Outbound PDU): проверь, что IP остался 10.1.1.10 → 10.2.2.20, а MAC сменился!',
      'Закрепи: на свитче введи `show mac address-table`, на PC1 — `arp -a`.'
    ] },
  { id: 'l02', grp: 'Cisco Packet Tracer (бесплатно)', time: '30 мин', title: 'VLAN 10 / 20 + Trunk 802.1Q + Router-on-a-Stick + DHCP',
    goal: 'Собрать классическую офисную сеть с нуля и увидеть, зачем нужен Trunk и маршрутизация между VLAN.',
    steps: [
      'Собери: PC1 (VLAN 10) и PC2 (VLAN 20) → Switch → 1 кабель на Router (Gi0/0).',
      'На свитче создай `vlan 10` и `vlan 20`, назначь access-порты (`switchport mode access`, `switchport access vlan 10`), а на порту к роутеру включи `switchport mode trunk`.',
      'На роутере подними Gi0/0 (`no shutdown`) и создай подынтерфейсы `Gi0/0.10` (`encapsulation dot1Q 10`, `ip address 10.10.10.1 255.255.255.0`) и `Gi0/0.20` (`10.10.20.1`).',
      'Настрой на роутере 2 пула DHCP (`ip dhcp pool V10` / `V20` с `network` и `default-router`).',
      'Переведи PC1 и PC2 на DHCP: оба должны получить адреса и пинговать друг друга. Проверь `show vlan brief` и `show interfaces trunk`.'
    ] },
  { id: 'l03', grp: 'Cisco Packet Tracer (бесплатно)', time: '30 мин', title: 'OSPF: автоматический объезд обрыва + базовый ACL',
    goal: 'Увидеть, как динамическая маршрутизация сама чинит сеть при обрыве кабеля.',
    steps: [
      'Собери треугольник из 3 роутеров (R1 — R2 — R3) с подсетями `/30` между ними и двумя ПК за R1 и R2.',
      'На всех 3 роутерах включи OSPF: `router ospf 1` → добавь свои сети командой `network <сеть> <wildcard> area 0`.',
      'Проверь `show ip ospf neighbor` (увидеть состояние FULL) и `show ip route` (маршруты с буквой O).',
      'Удали прямой кабель между R1 и R2 и запусти `ping` и `tracert` с ПК1 на ПК2 — трафик сам уйдёт в объезд через R3!',
      'Бонус: добавь на R1 правило `access-list 100 deny icmp any any` + `permit ip any any`, повесь на интерфейс (`ip access-group 100 in`) и проверь, что ping заблокирован.'
    ] },
  { id: 'l04', grp: 'Windows и PowerShell (прямо на твоём ПК)', time: '15 мин', title: 'Разведка своей сети и проверка MTU руками',
    goal: 'Довести базовые сетевые команды Windows до рефлекса на собственной домашней сети.',
    steps: [
      'Открой PowerShell и выполни `ipconfig /all` — найди глазами свой IPv4, маску, шлюз по умолчанию, DNS, DHCP-сервер и MAC-адрес.',
      'Выполни `arp -a` (найди MAC своего роутера) и `route print -4` (найди маршрут по умолчанию `0.0.0.0`).',
      'Проверь путь и DNS: `nslookup google.fr` и `tracert -d 8.8.8.8`.',
      'Поймай границу MTU: `ping -f -l 1472 8.8.8.8` (пройдёт) → `ping -f -l 1473 8.8.8.8` (ошибка фрагментации: 1472 + 28 = 1500 байт!).',
      'Проверь открытый и закрытый TCP-порт: `Test-NetConnection google.fr -Port 443` (True) и `-Port 23` (False).'
    ] },
  { id: 'l05', grp: 'Windows и PowerShell (прямо на твоём ПК)', time: '20 мин', title: 'PowerShell из твоего CV: ACL NTFS, -WhatIf и тот самый баг Enum',
    goal: 'Повторить руками ключевые приёмы из стажировки ENVEA, чтобы рассказывать о них с полной уверенностью.',
    steps: [
      'Создай тестовую папку `New-Item C:\\Lab_CV -ItemType Directory` и файл внутри.',
      'Потренируй «сухой прогон» (mode simulation): `New-Item C:\\Lab_CV\\demo.txt -WhatIf` — PowerShell опишет действие, но файл не создаст.',
      'Посмотри права NTFS двумя способами: `icacls C:\\Lab_CV` и `(Get-Acl C:\\Lab_CV).Access | Format-Table IdentityReference, FileSystemRights`.',
      'Проверь вживую баг из твоей истории ENVEA: выполни `(Get-NetFirewallRule | Select-Object -First 1).Enabled.GetType().FullName` — увидишь, что Enabled это Enum, а не Boolean!',
      'Удали тестовую папку после практики: `Remove-Item C:\\Lab_CV -Recurse -Force`.'
    ] },
  { id: 'l06', grp: 'Windows и PowerShell (прямо на твоём ПК)', time: '15 мин', title: 'Заголовки писем + живые DNS-записи SPF / DMARC / MX',
    goal: 'Научиться за 2 минуты отличать поддельное письмо (FOVI/фишинг) и читать DNS почты.',
    steps: [
      'Открой любое входящее письмо в Gmail/Outlook → «Показать оригинал / Afficher l’original».',
      'Найди 4 вещи: 1) цепочку `Received:` (прочитай её снизу вверх — от отправителя к тебе), 2) `Authentication-Results:` (`spf=pass`, `dkim=pass`, `dmarc=pass`), 3) `Return-Path`, 4) `From:` и `Reply-To:`.',
      'В PowerShell посмотри реальный SPF: `Resolve-DnsName -Type TXT google.fr` (найди строку `v=spf1 ...`).',
      'Посмотри политику DMARC: `Resolve-DnsName -Type TXT _dmarc.google.fr` (увидишь `v=DMARC1; p=reject; rua=...`).',
      'Посмотри почтовые серверы: `Resolve-DnsName -Type MX google.fr` (чем меньше Preference, тем выше приоритет).'
    ] },
  { id: 'l07', grp: 'Linux в WSL2 и Wireshark (бесплатно)', time: '20 мин', title: 'База Linux руками: сеть, права chmod 600, SSH-ключи и конвейер',
    goal: 'Чтобы пальцы сами набирали главные команды Linux, которые спрашивают на собеседовании.',
    steps: [
      'Открой Ubuntu в WSL2 (если ещё не стоит: `wsl --install` в PowerShell от админа) и выполни: `ip a`, `ip r`, `ss -tulpn`, `df -h`, `du -sh ~/*`.',
      'Потренируй права: `touch /tmp/key.pem && chmod 600 /tmp/key.pem && ls -l /tmp/key.pem` (проверь `-rw-------`).',
      'Создай пару SSH-ключей: `ssh-keygen -t ed25519 -f /tmp/lab_ed25519 -N ""` и сравни `cat /tmp/lab_ed25519.pub` (открытый — отдаём на сервер) и `lab_ed25519` (закрытый — храним в секрете!).',
      'Прогони классический конвейер анализа лога: `printf "10.0.0.1\\n10.0.0.2\\n10.0.0.1\\n10.0.0.1\\n" > /tmp/a.log && awk \'{print $1}\' /tmp/a.log | sort | uniq -c | sort -rn`.',
      'Убери временные файлы: `rm -f /tmp/key.pem /tmp/lab_ed25519* /tmp/a.log`.'
    ] },
  { id: 'l08', grp: 'Linux в WSL2 и Wireshark (бесплатно)', time: '20 мин', title: 'Загадка «удалённого файла» (lsof +L1) + захват TCP/DNS в Wireshark',
    goal: 'Увидеть своими глазами два классических явления из реальных интервью.',
    steps: [
      'В WSL2 открой 2 окна терминала. В 1-м запусти процесс, пишущий и держащий файл: `python3 -c "f=open(\'/tmp/ghost.log\',\'w\'); f.write(\'A\'*20000000); import time; time.sleep(90)"`.',
      'Во 2-м окне удали файл `rm /tmp/ghost.log` и запусти `lsof +L1` — увидишь `/tmp/ghost.log (deleted)`, который всё ещё занимает место, пока процесс жив!',
      'Установи/открой бесплатный Wireshark на Windows, выбери активный Wi-Fi/Ethernet интерфейс.',
      'В строке фильтра введи `dns || tcp.flags.syn == 1`, открой любой сайт в браузере и нажми «Стоп».',
      'Найди глазами DNS Query → DNS Response и три пакета рукопожатия: SYN → SYN-ACK → ACK!'
    ] },
  { id: 'l09', grp: 'Устная практика под собеседование (FR)', time: '10 мин / день', title: 'Метод Фейнмана вслух на диктофон (30–45 сек)',
    goal: 'Перевести знания из «вроде понимаю глазами» в уверенную устную речь без ступора.',
    steps: [
      'Выбери 2 темы из сегодняшнего дня (например: «что такое NAT/PAT» и «как работает Kerberos в AD»).',
      'Закрой экран, включи диктофон на телефоне (или таймер 45 сек в карточках собеседования) и объясни тему вслух за 30–45 секунд простыми словами — сначала по-русски.',
      'Сразу повтори 2–3 главные фразы по-французски (прослушай кнопку 🔊 FR в конце модуля, если сомневаешься в произношении).',
      'Прослушай запись 1 раз: место, где ты замялся или сказал «ну это типа...» — это точный сигнал, какой мини-блок перечитать завтра.'
    ] },
  { id: 'l10', grp: 'Устная практика под собеседование (FR)', time: '15 мин', title: 'Слепой тест «Пальцем по моему CV»',
    goal: 'Гарантировать, что ни одно слово в твоём резюме не застанет тебя врасплох на собеседовании.',
    steps: [
      'Открой свой PDF-файл CV (Anglet или Île-de-France) и выбери наугад 5 разных технических слов (например: Windows 11 IoT, Sysprep, RODC, ElastiCache, Nagios).',
      'На каждое слово вслух за 20 секунд скажи: 1) что это простыми словами, 2) зачем нужно, 3) честно — где ты это делал (ENVEA / проект / лаба).',
      'Назови по памяти 5 цифр из ENVEA: 616 → 0 файлов, 5/5 приложений, 20/20 тестов, 19 скриптов, 17 минут клонирование, 5/7 EC2 без бэкапа.',
      'Если на каком-то термине запнулся — сразу открой нужный блок в Модуле 1 «Моё CV: каждое слово и технология» и пробей его карточками.'
    ] }
];

G.CORE = { MIN, HOUR, DAY, SHIFT, MODS, PARTS, CV_MODS, JOB_MODS, ORDER, NO, NEWMODS, TYPES, PLAN14, LABS10, esc, fmt, frOnly, md, norm, loose, shuffle, hash, pad, dayKey, addDays, fmtIv,
  ip2n, n2ip, maskOf, netOf, bcOf, v6expand, v6compress, GEN, GEN_TITLES, parseCard, parseKp, accepted, kpHit, parseTheory, assignBlocks, DEFAULTS, blank, sched };
})(typeof globalThis !== 'undefined' ? globalThis : window);
