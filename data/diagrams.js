/* Адаптивные SVG-схемы с классическими сетевыми иконками (в стиле Cisco / Lucide, 100% офлайн и под светлую/тёмную тему). */
(function (G) {
'use strict';

// Векторные иконки на сетке 24×24: цвет задаётся через style="color:..." (работают CSS-переменные темы).
const IC = {
  pc: '<rect x="2" y="3" width="20" height="13.5" rx="2" fill="color-mix(in srgb,currentColor 14%,var(--card))" stroke="currentColor" stroke-width="1.8"/><path d="M8 21h8M12 16.5V21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  laptop: '<rect x="4" y="4" width="16" height="11.5" rx="1.6" fill="color-mix(in srgb,currentColor 14%,var(--card))" stroke="currentColor" stroke-width="1.8"/><path d="M1.8 18.8h20.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  hub: '<rect x="2" y="6" width="20" height="12" rx="2" fill="color-mix(in srgb,currentColor 14%,var(--card))" stroke="currentColor" stroke-width="1.8"/><path d="M6 12h12M8.6 9.4L6 12l2.6 2.6M15.4 9.4L18 12l-2.6 2.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  sw: '<rect x="1.5" y="3" width="21" height="18" rx="2.5" fill="color-mix(in srgb,currentColor 14%,var(--card))" stroke="currentColor" stroke-width="1.7"/><path d="M5 8.5h10.5M13 6.2L15.5 8.5 13 10.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M19 13.8H8.5M11 11.5L8.5 13.8 11 16.1" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6" cy="18.2" r="1" fill="currentColor"/><circle cx="9.5" cy="18.2" r="1" fill="currentColor"/><circle cx="13" cy="18.2" r="1" fill="currentColor"/><circle cx="16.5" cy="18.2" r="1" fill="currentColor"/>',
  router: '<circle cx="12" cy="12" r="10" fill="color-mix(in srgb,currentColor 15%,var(--card))" stroke="currentColor" stroke-width="1.8"/><path d="M12 9.6V5M9.8 7.2L12 5l2.2 2.2" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 14.4V19M9.8 16.8L12 19l2.2-2.2" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.8 12h4.6M7.3 9.8L9.4 12l-2.1 2.2" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/><path d="M19.2 12h-4.6M16.7 9.8L14.6 12l2.1 2.2" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>',
  server: '<rect x="3" y="2.8" width="18" height="7.6" rx="2" fill="color-mix(in srgb,currentColor 14%,var(--card))" stroke="currentColor" stroke-width="1.7"/><rect x="3" y="13.6" width="18" height="7.6" rx="2" fill="color-mix(in srgb,currentColor 14%,var(--card))" stroke="currentColor" stroke-width="1.7"/><circle cx="7" cy="6.6" r="1.15" fill="currentColor"/><line x1="11" y1="6.6" x2="17.5" y2="6.6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="7" cy="17.4" r="1.15" fill="currentColor"/><line x1="11" y1="17.4" x2="17.5" y2="17.4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
  fw: '<rect x="2" y="4" width="20" height="16" rx="2" fill="color-mix(in srgb,currentColor 16%,var(--card))" stroke="currentColor" stroke-width="1.7"/><path d="M2 9.3h20M2 14.7h20M9 4v5.3M15 4v5.3M6 9.3v5.4M12 9.3v5.4M18 9.3v5.4M9 14.7V20M15 14.7V20" fill="none" stroke="currentColor" stroke-width="1.45"/>',
  cloud: '<path d="M17.5 19H7a4.4 4.4 0 0 1-.5-8.77A5.8 5.8 0 0 1 18 9.2a3.9 3.9 0 0 1-.5 9.8Z" fill="color-mix(in srgb,currentColor 14%,var(--card))" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/>',
  shield: '<path d="M12 2.5l7.5 3v6c0 4.6-3.2 8.4-7.5 10-4.3-1.6-7.5-5.4-7.5-10v-6l7.5-3z" fill="color-mix(in srgb,currentColor 15%,var(--card))" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8.8 12.2l2.2 2.2 4.3-4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10.5" rx="2.2" fill="color-mix(in srgb,currentColor 15%,var(--card))" stroke="currentColor" stroke-width="1.7"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="12" cy="15.6" r="1.4" fill="currentColor"/>',
  user: '<circle cx="12" cy="7.5" r="3.6" fill="color-mix(in srgb,currentColor 14%,var(--card))" stroke="currentColor" stroke-width="1.7"/><path d="M4.5 20c.8-3.8 3.6-5.8 7.5-5.8s6.7 2 7.5 5.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
  users: '<circle cx="9.2" cy="8" r="3.1" fill="color-mix(in srgb,currentColor 14%,var(--card))" stroke="currentColor" stroke-width="1.7"/><path d="M3 19.5c.6-3.2 2.9-4.8 6.2-4.8s5.6 1.6 6.2 4.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="16.6" cy="9" r="2.3" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M17.2 14.5c2 .4 3.4 1.8 3.8 4.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
  folder: '<path d="M3 6.5a2 2 0 0 1 2-2h4.6l2 2.3H19a2 2 0 0 1 2 2v8.7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6.5z" fill="color-mix(in srgb,currentColor 15%,var(--card))" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
  sync: '<path d="M4.5 11a7.5 7.5 0 0 1 13-4.5L19.5 8.5M19.5 4.5v4h-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M19.5 13a7.5 7.5 0 0 1-13 4.5L4.5 15.5M4.5 19.5v-4h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  cube: '<path d="M12 2.8l8 4.4v9.6l-8 4.4-8-4.4V7.2l8-4.4z" fill="color-mix(in srgb,currentColor 14%,var(--card))" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 11.6l8-4.4M12 11.6L4 7.2M12 11.6v9.6" fill="none" stroke="currentColor" stroke-width="1.5"/>',
  plc: '<rect x="6" y="6" width="12" height="12" rx="2" fill="color-mix(in srgb,currentColor 14%,var(--card))" stroke="currentColor" stroke-width="1.7"/><rect x="9.5" y="9.5" width="5" height="5" rx="0.8" fill="currentColor" opacity="0.55"/><path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>'
};

// Вставка иконки: (x, y) — левый верхний угол, sz — размер в px, col — CSS-переменная цвета
const ic = (name, x, y, sz, col) =>
  `<g transform="translate(${x},${y}) scale(${(sz / 24).toFixed(3)})" style="color:${col || 'var(--ink)'}">${IC[name]}</g>`;

G.TD = {
net_devices: {
  cap: 'Главные устройства сети и их стандартные обозначения на схемах (от кабеля до интернета)',
  svg: `<svg viewBox="0 0 680 206" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="10" width="154" height="114" rx="10" fill="var(--soft)" stroke="var(--line)"/>
    ${ic('hub', 67, 20, 40, 'var(--mute)')}
    <text x="87" y="78" text-anchor="middle" class="t">Hub (L1)</text>
    <text x="87" y="96" text-anchor="middle" class="s">Только сигнал</text>
    <text x="87" y="113" text-anchor="middle" class="s">шлёт всем сразу</text>

    <rect x="176" y="10" width="156" height="114" rx="10" fill="var(--card)" stroke="var(--blue)" stroke-width="1.5"/>
    ${ic('sw', 234, 20, 40, 'var(--blue)')}
    <text x="254" y="78" text-anchor="middle" class="b">Switch · Свитч (L2)</text>
    <text x="254" y="96" text-anchor="middle" class="t">Смотрит на MAC</text>
    <text x="254" y="113" text-anchor="middle" class="s">внутри одной сети</text>

    <rect x="344" y="10" width="160" height="114" rx="10" fill="var(--card)" stroke="var(--ok)" stroke-width="1.5"/>
    ${ic('router', 404, 20, 40, 'var(--ok)')}
    <text x="424" y="78" text-anchor="middle" class="g">Router · Роутер (L3)</text>
    <text x="424" y="96" text-anchor="middle" class="t">Смотрит на IP</text>
    <text x="424" y="113" text-anchor="middle" class="s">соединяет РАЗНЫЕ сети</text>

    <rect x="516" y="10" width="154" height="114" rx="10" fill="var(--card)" stroke="var(--red)" stroke-width="1.5"/>
    ${ic('fw', 573, 20, 40, 'var(--red)')}
    <text x="593" y="78" text-anchor="middle" class="r">Firewall (L3–L7)</text>
    <text x="593" y="96" text-anchor="middle" class="t">Правила и защита</text>
    <text x="593" y="113" text-anchor="middle" class="s">блокирует лишнее</text>

    <rect x="10" y="138" width="660" height="58" rx="10" fill="var(--soft)" stroke="var(--line)"/>
    <text x="24" y="156" class="s">Типовая цепочка в офисе:</text>
    ${ic('pc', 48, 162, 26, 'var(--ink)')}<text x="80" y="180" class="t">ПК</text>
    <line x1="106" y1="175" x2="148" y2="175" stroke="var(--mute)" stroke-width="1.8"/>
    ${ic('sw', 154, 162, 26, 'var(--blue)')}<text x="186" y="180" class="b">Switch</text>
    <line x1="234" y1="175" x2="276" y2="175" stroke="var(--mute)" stroke-width="1.8"/>
    ${ic('router', 282, 162, 26, 'var(--ok)')}<text x="314" y="180" class="g">Router</text>
    <line x1="364" y1="175" x2="406" y2="175" stroke="var(--mute)" stroke-width="1.8"/>
    ${ic('fw', 412, 162, 26, 'var(--red)')}<text x="444" y="180" class="r">Firewall</text>
    <line x1="502" y1="175" x2="544" y2="175" stroke="var(--mute)" stroke-width="1.8"/>
    ${ic('cloud', 550, 162, 26, 'var(--mute)')}<text x="582" y="180" class="t">Интернет</text>
  </svg>`
},

encap: {
  cap: 'Инкапсуляция («матрёшка»): каждый уровень добавляет свой заголовок',
  svg: `<svg viewBox="0 0 680 228" xmlns="http://www.w3.org/2000/svg">
    <text x="10" y="28" class="s">L7 Данные</text>
    <rect x="268" y="10" width="212" height="28" rx="6" fill="var(--soft)" stroke="var(--line)"/>
    <text x="374" y="28" text-anchor="middle" class="t">GET /index.html (данные)</text>

    <text x="10" y="72" class="s">L4 Сегмент</text>
    <rect x="200" y="52" width="68" height="30" rx="6" fill="color-mix(in srgb,var(--blue) 18%,var(--card))" stroke="var(--blue)"/>
    <text x="234" y="71" text-anchor="middle" class="b">Порт</text>
    <rect x="268" y="52" width="212" height="30" rx="6" fill="var(--soft)" stroke="var(--line)"/>
    <text x="374" y="71" text-anchor="middle" class="t">Данные</text>
    <text x="494" y="71" class="s">51200 → 443</text>

    <text x="10" y="116" class="s">L3 Пакет</text>
    <rect x="134" y="96" width="66" height="30" rx="6" fill="color-mix(in srgb,var(--ok) 18%,var(--card))" stroke="var(--ok)"/>
    <text x="167" y="115" text-anchor="middle" class="g">IP</text>
    <rect x="200" y="96" width="68" height="30" rx="6" fill="color-mix(in srgb,var(--blue) 18%,var(--card))" stroke="var(--blue)"/>
    <text x="234" y="115" text-anchor="middle" class="b">TCP</text>
    <rect x="268" y="96" width="212" height="30" rx="6" fill="var(--soft)" stroke="var(--line)"/>
    <text x="374" y="115" text-anchor="middle" class="t">Данные</text>
    <text x="494" y="115" class="s">IP ПК → IP сервера</text>

    <text x="10" y="160" class="s">L2 Кадр</text>
    <rect x="72" y="140" width="62" height="30" rx="6" fill="color-mix(in srgb,var(--acc) 20%,var(--card))" stroke="var(--acc)"/>
    <text x="103" y="159" text-anchor="middle" class="a">MAC</text>
    <rect x="134" y="140" width="66" height="30" rx="6" fill="color-mix(in srgb,var(--ok) 18%,var(--card))" stroke="var(--ok)"/>
    <text x="167" y="159" text-anchor="middle" class="g">IP</text>
    <rect x="200" y="140" width="68" height="30" rx="6" fill="color-mix(in srgb,var(--blue) 18%,var(--card))" stroke="var(--blue)"/>
    <text x="234" y="159" text-anchor="middle" class="b">TCP</text>
    <rect x="268" y="140" width="212" height="30" rx="6" fill="var(--soft)" stroke="var(--line)"/>
    <text x="374" y="159" text-anchor="middle" class="t">Данные</text>
    <rect x="480" y="140" width="52" height="30" rx="6" fill="color-mix(in srgb,var(--acc) 20%,var(--card))" stroke="var(--acc)"/>
    <text x="506" y="159" text-anchor="middle" class="a">FCS</text>
    <text x="544" y="159" class="s">MAC ПК → шлюз</text>

    <text x="10" y="206" class="s">L1 Биты</text>
    <rect x="72" y="186" width="460" height="28" rx="6" fill="var(--soft)" stroke="var(--line)" stroke-dasharray="4 3"/>
    <text x="302" y="205" text-anchor="middle" class="s">01001011 11010010 00110101 … электрический сигнал / свет / Wi-Fi</text>
  </svg>`
},

switch_mac: {
  cap: 'Коммутатор (свитч) учится по MAC источника и пересылает по MAC назначения',
  svg: `<svg viewBox="0 0 680 236" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="34" width="132" height="92" rx="10" fill="var(--card)" stroke="var(--blue)" stroke-width="1.5"/>
    ${ic('pc', 62, 42, 36, 'var(--blue)')}
    <text x="80" y="96" text-anchor="middle" class="t">ПК-А (порт 1)</text>
    <text x="80" y="114" text-anchor="middle" class="b">MAC: AA:AA</text>

    <rect x="234" y="12" width="212" height="148" rx="12" fill="var(--soft)" stroke="var(--ink)" stroke-width="1.5"/>
    ${ic('sw', 322, 18, 36, 'var(--blue)')}
    <text x="340" y="70" text-anchor="middle" class="t">Коммутатор (Switch)</text>
    <rect x="248" y="80" width="184" height="68" rx="7" fill="var(--card)" stroke="var(--line)"/>
    <text x="340" y="98" text-anchor="middle" class="s">Таблица MAC (память):</text>
    <text x="340" y="118" text-anchor="middle" class="g">1) AA:AA → порт 1 (выучил!)</text>
    <text x="340" y="136" text-anchor="middle" class="s">2) BB:BB → ? (неизвестен)</text>

    <rect x="534" y="12" width="132" height="68" rx="10" fill="var(--card)" stroke="var(--ok)" stroke-width="1.5"/>
    ${ic('pc', 544, 24, 28, 'var(--ok)')}
    <text x="616" y="42" text-anchor="middle" class="t">ПК-Б (п. 2)</text>
    <text x="616" y="61" text-anchor="middle" class="g">MAC: BB:BB</text>

    <rect x="534" y="92" width="132" height="68" rx="10" fill="var(--card)" stroke="var(--line)" stroke-width="1.5"/>
    ${ic('pc', 544, 104, 28, 'var(--mute)')}
    <text x="616" y="122" text-anchor="middle" class="t">ПК-В (п. 3)</text>
    <text x="616" y="141" text-anchor="middle" class="s">MAC: CC:CC</text>

    <line x1="146" y1="80" x2="234" y2="80" stroke="var(--blue)" stroke-width="2.2"/>
    <text x="190" y="71" text-anchor="middle" class="b">AA → BB</text>
    <line x1="446" y1="54" x2="534" y2="46" stroke="var(--acc)" stroke-width="2" stroke-dasharray="5 3"/>
    <line x1="446" y1="114" x2="534" y2="124" stroke="var(--acc)" stroke-width="2" stroke-dasharray="5 3"/>
    <text x="490" y="94" text-anchor="middle" class="a">flooding</text>

    <rect x="14" y="176" width="652" height="48" rx="8" fill="color-mix(in srgb,var(--ok) 9%,var(--card))" stroke="var(--ok)"/>
    <text x="28" y="196" class="t">Шаг 1: записал «AA:AA = порт 1» (по источнику). BB:BB нет в таблице → разослал во все порты (flooding).</text>
    <text x="28" y="214" class="s">Шаг 2: когда ПК-Б ответит с порта 2, коммутатор запишет «BB:BB = порт 2» и дальше будет слать строго адресно.</text>
  </svg>`
},

packet_path: {
  cap: 'Путь пакета через маршрутизатор: IP не меняется всю дорогу, MAC меняется на каждом участке',
  svg: `<svg viewBox="0 0 680 218" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="14" width="144" height="106" rx="10" fill="var(--card)" stroke="var(--blue)" stroke-width="1.5"/>
    ${ic('pc', 68, 22, 36, 'var(--blue)')}
    <text x="86" y="76" text-anchor="middle" class="t">Твой ПК</text>
    <text x="86" y="94" text-anchor="middle" class="g">IP: 10.1.1.10</text>
    <text x="86" y="110" text-anchor="middle" class="a">MAC: AA:AA</text>

    <rect x="262" y="10" width="156" height="114" rx="12" fill="var(--soft)" stroke="var(--ink)" stroke-width="1.5"/>
    ${ic('router', 320, 18, 40, 'var(--ok)')}
    <text x="340" y="76" text-anchor="middle" class="t">Маршрутизатор</text>
    <text x="340" y="94" text-anchor="middle" class="a">11:11 | 22:22</text>
    <text x="340" y="112" text-anchor="middle" class="s">меняет MAC · TTL −1</text>

    <rect x="522" y="14" width="144" height="106" rx="10" fill="var(--card)" stroke="var(--ok)" stroke-width="1.5"/>
    ${ic('server', 576, 22, 36, 'var(--ok)')}
    <text x="594" y="76" text-anchor="middle" class="t">Сервер</text>
    <text x="594" y="94" text-anchor="middle" class="g">IP: 10.2.2.20</text>
    <text x="594" y="110" text-anchor="middle" class="a">MAC: BB:BB</text>

    <line x1="158" y1="67" x2="262" y2="67" stroke="var(--blue)" stroke-width="2.2"/>
    <text x="210" y="58" text-anchor="middle" class="s">сеть 10.1.1.0</text>
    <line x1="418" y1="67" x2="522" y2="67" stroke="var(--ok)" stroke-width="2.2"/>
    <text x="470" y="58" text-anchor="middle" class="s">сеть 10.2.2.0</text>

    <rect x="14" y="138" width="308" height="66" rx="8" fill="var(--card)" stroke="var(--line)"/>
    <text x="26" y="158" class="b">Участок 1 (ПК → Шлюз):</text>
    <text x="26" y="177" class="a">MAC: AA:AA → 11:11 (шлюз!)</text>
    <text x="26" y="195" class="g">IP: 10.1.1.10 → 10.2.2.20 · TTL 128</text>

    <rect x="358" y="138" width="308" height="66" rx="8" fill="var(--card)" stroke="var(--line)"/>
    <text x="370" y="158" class="b">Участок 2 (Шлюз → Сервер):</text>
    <text x="370" y="177" class="a">MAC: 22:22 → BB:BB (новый кадр!)</text>
    <text x="370" y="195" class="g">IP: 10.1.1.10 → 10.2.2.20 · TTL 127</text>
  </svg>`
},

subnet_step: {
  cap: 'Метод шага блока на примере 10.10.10.77/26 (маска .192 → шаг 256 − 192 = 64)',
  svg: `<svg viewBox="0 0 680 148" xmlns="http://www.w3.org/2000/svg">
    <rect x="16" y="24" width="150" height="54" rx="8" fill="var(--soft)" stroke="var(--line)"/>
    <text x="91" y="48" text-anchor="middle" class="s">Блок 1</text>
    <text x="91" y="66" text-anchor="middle" class="t">.0 — .63</text>

    <rect x="176" y="16" width="174" height="70" rx="10" fill="color-mix(in srgb,var(--blue) 14%,var(--card))" stroke="var(--blue)" stroke-width="2"/>
    <text x="263" y="38" text-anchor="middle" class="b">Наш блок (.77 здесь!)</text>
    <text x="263" y="58" text-anchor="middle" class="t">.64 — .127</text>
    <text x="263" y="76" text-anchor="middle" class="g">хосты: .65 … .126 (62 шт.)</text>

    <rect x="360" y="24" width="150" height="54" rx="8" fill="var(--soft)" stroke="var(--line)"/>
    <text x="435" y="48" text-anchor="middle" class="s">Блок 3</text>
    <text x="435" y="66" text-anchor="middle" class="t">.128 — .191</text>

    <rect x="520" y="24" width="144" height="54" rx="8" fill="var(--soft)" stroke="var(--line)"/>
    <text x="592" y="48" text-anchor="middle" class="s">Блок 4</text>
    <text x="592" y="66" text-anchor="middle" class="t">.192 — .255</text>

    <text x="72" y="114" class="g">▲ Сеть = .64 (начало блока)</text>
    <text x="330" y="114" class="a">▲ Broadcast = .127 (следующий − 1)</text>
    <text x="16" y="138" class="s">Правило: /26 → 2 единицы в 4-м октете = 192 → шаг 64 → делим 0..255 на 4 куска по 64 адреса.</text>
  </svg>`
},

tcp_dora: {
  cap: 'Два главных диалога сети: рукопожатие TCP (слева) и получение IP по DHCP DORA (справа)',
  svg: `<svg viewBox="0 0 680 218" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="8" width="320" height="202" rx="10" fill="var(--card)" stroke="var(--line)"/>
    <text x="170" y="29" text-anchor="middle" class="t">TCP: 3-way handshake</text>
    ${ic('pc', 43, 36, 26, 'var(--blue)')}<text x="56" y="75" text-anchor="middle" class="s">Клиент</text>
    ${ic('server', 271, 36, 26, 'var(--ok)')}<text x="284" y="75" text-anchor="middle" class="s">Сервер</text>
    <line x1="56" y1="81" x2="56" y2="196" stroke="var(--line)" stroke-width="2"/><line x1="284" y1="81" x2="284" y2="196" stroke="var(--line)" stroke-width="2"/>
    <line x1="60" y1="102" x2="278" y2="114" stroke="var(--blue)" stroke-width="2"/><text x="170" y="101" text-anchor="middle" class="b">1. SYN (привет, откроем связь?)</text>
    <line x1="278" y1="136" x2="60" y2="148" stroke="var(--ok)" stroke-width="2"/><text x="170" y="135" text-anchor="middle" class="g">2. SYN-ACK (да, готов!)</text>
    <line x1="60" y1="170" x2="278" y2="182" stroke="var(--blue)" stroke-width="2"/><text x="170" y="169" text-anchor="middle" class="b">3. ACK (договорились → данные)</text>

    <rect x="350" y="8" width="320" height="202" rx="10" fill="var(--card)" stroke="var(--line)"/>
    <text x="510" y="29" text-anchor="middle" class="t">DHCP: 4 шага DORA</text>
    ${ic('pc', 383, 36, 26, 'var(--blue)')}<text x="396" y="75" text-anchor="middle" class="s">Новый ПК</text>
    ${ic('server', 611, 36, 26, 'var(--ok)')}<text x="624" y="75" text-anchor="middle" class="s">DHCP</text>
    <line x1="396" y1="81" x2="396" y2="196" stroke="var(--line)" stroke-width="2"/><line x1="624" y1="81" x2="624" y2="196" stroke="var(--line)" stroke-width="2"/>
    <line x1="400" y1="96" x2="618" y2="104" stroke="var(--blue)" stroke-width="2"/><text x="510" y="95" text-anchor="middle" class="b">D · Discover (broadcast: дайте IP!)</text>
    <line x1="618" y1="124" x2="400" y2="132" stroke="var(--ok)" stroke-width="2"/><text x="510" y="123" text-anchor="middle" class="g">O · Offer (вот 10.10.10.55)</text>
    <line x1="400" y1="152" x2="618" y2="160" stroke="var(--blue)" stroke-width="2"/><text x="510" y="151" text-anchor="middle" class="b">R · Request (беру .55!)</text>
    <line x1="618" y1="180" x2="400" y2="188" stroke="var(--ok)" stroke-width="2"/><text x="510" y="179" text-anchor="middle" class="g">A · Ack (записал аренду / bail)</text>
  </svg>`
},

vlan_trunk: {
  cap: 'Access-порт несёт 1 VLAN без тега; Trunk (802.1Q) переносит много VLAN с цветными бирками-тегами',
  svg: `<svg viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="14" width="134" height="54" rx="8" fill="color-mix(in srgb,var(--blue) 12%,var(--card))" stroke="var(--blue)"/>
    ${ic('pc', 18, 27, 26, 'var(--blue)')}
    <text x="94" y="38" text-anchor="middle" class="b">VLAN 10</text><text x="94" y="55" text-anchor="middle" class="s">без тега</text>

    <rect x="10" y="84" width="134" height="54" rx="8" fill="color-mix(in srgb,var(--ok) 12%,var(--card))" stroke="var(--ok)"/>
    ${ic('pc', 18, 97, 26, 'var(--ok)')}
    <text x="94" y="108" text-anchor="middle" class="g">VLAN 20</text><text x="94" y="125" text-anchor="middle" class="s">без тега</text>

    <rect x="184" y="24" width="108" height="104" rx="10" fill="var(--soft)" stroke="var(--ink)" stroke-width="1.5"/>
    ${ic('sw', 220, 34, 36, 'var(--blue)')}
    <text x="238" y="92" text-anchor="middle" class="t">Switch 1</text>
    <text x="238" y="110" text-anchor="middle" class="s">Access / Trunk</text>

    <rect x="388" y="24" width="108" height="104" rx="10" fill="var(--soft)" stroke="var(--ink)" stroke-width="1.5"/>
    ${ic('sw', 424, 34, 36, 'var(--blue)')}
    <text x="442" y="92" text-anchor="middle" class="t">Switch 2</text>
    <text x="442" y="110" text-anchor="middle" class="s">Trunk / Access</text>

    <rect x="536" y="14" width="134" height="54" rx="8" fill="color-mix(in srgb,var(--blue) 12%,var(--card))" stroke="var(--blue)"/>
    ${ic('pc', 544, 27, 26, 'var(--blue)')}
    <text x="620" y="38" text-anchor="middle" class="b">VLAN 10</text><text x="620" y="55" text-anchor="middle" class="s">видит VLAN 10</text>

    <rect x="536" y="84" width="134" height="54" rx="8" fill="color-mix(in srgb,var(--ok) 12%,var(--card))" stroke="var(--ok)"/>
    ${ic('pc', 544, 97, 26, 'var(--ok)')}
    <text x="620" y="108" text-anchor="middle" class="g">VLAN 20</text><text x="620" y="125" text-anchor="middle" class="s">видит VLAN 20</text>

    <line x1="144" y1="41" x2="184" y2="56" stroke="var(--blue)" stroke-width="2"/>
    <line x1="144" y1="111" x2="184" y2="96" stroke="var(--ok)" stroke-width="2"/>
    <line x1="496" y1="56" x2="536" y2="41" stroke="var(--blue)" stroke-width="2"/>
    <line x1="496" y1="96" x2="536" y2="111" stroke="var(--ok)" stroke-width="2"/>

    <line x1="292" y1="76" x2="388" y2="76" stroke="var(--ink)" stroke-width="4"/>
    <text x="340" y="60" text-anchor="middle" class="t">TRUNK 802.1Q</text>
    <text x="340" y="96" text-anchor="middle" class="s">[тег 10] + [тег 20]</text>
    <text x="340" y="168" text-anchor="middle" class="s">Чтобы VLAN 10 пообщался с VLAN 20, трафик должен пройти через маршрутизатор (Router) или L3-коммутатор.</text>
  </svg>`
},

ospf_reroute: {
  cap: 'OSPF: все роутеры знают карту сети — при обрыве прямого кабеля трафик сам уходит в объезд',
  svg: `<svg viewBox="0 0 680 198" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="54" width="114" height="86" rx="10" fill="var(--card)" stroke="var(--blue)" stroke-width="1.5"/>
    ${ic('pc', 55, 62, 32, 'var(--blue)')}
    <text x="71" y="112" text-anchor="middle" class="t">Офис (ПК)</text>
    <text x="71" y="129" text-anchor="middle" class="s">10.1.0.0/24</text>

    <rect x="174" y="54" width="104" height="86" rx="10" fill="var(--soft)" stroke="var(--blue)" stroke-width="1.5"/>
    ${ic('router', 208, 62, 36, 'var(--blue)')}
    <text x="226" y="114" text-anchor="middle" class="t">Router A</text>
    <text x="226" y="130" text-anchor="middle" class="s">Area 0</text>

    <rect x="404" y="54" width="104" height="86" rx="10" fill="var(--soft)" stroke="var(--ok)" stroke-width="1.5"/>
    ${ic('router', 438, 62, 36, 'var(--ok)')}
    <text x="456" y="114" text-anchor="middle" class="t">Router B</text>
    <text x="456" y="130" text-anchor="middle" class="s">Area 0</text>

    <rect x="289" y="116" width="104" height="72" rx="10" fill="color-mix(in srgb,var(--blue) 12%,var(--card))" stroke="var(--blue)" stroke-width="1.6"/>
    ${ic('router', 325, 122, 32, 'var(--blue)')}
    <text x="341" y="168" text-anchor="middle" class="b">Router C</text>
    <text x="341" y="182" text-anchor="middle" class="s">резервный путь</text>

    <rect x="552" y="54" width="114" height="86" rx="10" fill="var(--card)" stroke="var(--ok)" stroke-width="1.5"/>
    ${ic('server', 593, 62, 32, 'var(--ok)')}
    <text x="609" y="112" text-anchor="middle" class="t">Сервер ЦОД</text>
    <text x="609" y="129" text-anchor="middle" class="s">10.2.0.0/24</text>

    <line x1="128" y1="97" x2="174" y2="97" stroke="var(--blue)" stroke-width="2.2"/>
    <line x1="508" y1="97" x2="552" y2="97" stroke="var(--ok)" stroke-width="2.2"/>

    <!-- Прямой оборванный линк -->
    <line x1="278" y1="74" x2="404" y2="74" stroke="var(--red)" stroke-width="2" stroke-dasharray="5 4"/>
    <circle cx="341" cy="74" r="13" fill="var(--card)" stroke="var(--red)" stroke-width="2"/>
    <text x="341" y="79" text-anchor="middle" class="r">✕</text>
    <text x="341" y="42" text-anchor="middle" class="r">обрыв основного кабеля</text>

    <!-- Живой обходной маршрут OSPF -->
    <path d="M 226 140 L 226 154 L 289 154" fill="none" stroke="var(--blue)" stroke-width="2.6"/>
    <path d="M 393 154 L 456 154 L 456 140" fill="none" stroke="var(--blue)" stroke-width="2.6"/>
    <text x="341" y="20" text-anchor="middle" class="b">OSPF (протокол 89) пересчитывает кратчайший путь по Дейкстре за секунды</text>
  </svg>`
},

hsrp_vip: {
  cap: 'HSRP / VRRP: два роутера делят один виртуальный шлюз (VIP) — при поломке R1 трафик подхватывает R2',
  svg: `<svg viewBox="0 0 680 198" xmlns="http://www.w3.org/2000/svg">
    <rect x="12" y="54" width="118" height="90" rx="10" fill="var(--card)" stroke="var(--blue)" stroke-width="1.5"/>
    ${ic('pc', 53, 62, 36, 'var(--blue)')}
    <text x="71" y="114" text-anchor="middle" class="t">ПК офиса</text>
    <text x="71" y="132" text-anchor="middle" class="s">шлюз: .1 (VIP)</text>

    <rect x="166" y="64" width="122" height="70" rx="10" fill="color-mix(in srgb,var(--ok) 14%,var(--card))" stroke="var(--ok)" stroke-width="1.8" stroke-dasharray="5 3"/>
    <text x="227" y="90" text-anchor="middle" class="g">Виртуальный</text>
    <text x="227" y="109" text-anchor="middle" class="t">VIP 10.1.1.1</text>
    <text x="227" y="125" text-anchor="middle" class="s">общий IP и MAC</text>

    <rect x="336" y="12" width="194" height="78" rx="10" fill="color-mix(in srgb,var(--red) 9%,var(--card))" stroke="var(--red)" stroke-width="1.5" stroke-dasharray="4 3"/>
    ${ic('router', 348, 34, 32, 'var(--red)')}
    <text x="392" y="39" class="r">R1 · УПАЛ ✕</text>
    <text x="392" y="57" class="s">10.1.1.2 (был Active)</text>
    <text x="392" y="74" class="s">нет Hello-ответов</text>

    <rect x="336" y="108" width="194" height="78" rx="10" fill="color-mix(in srgb,var(--ok) 13%,var(--card))" stroke="var(--ok)" stroke-width="2"/>
    ${ic('router', 348, 130, 32, 'var(--ok)')}
    <text x="392" y="135" class="g">R2 · ACTIVE ✓</text>
    <text x="392" y="153" class="t">10.1.1.3 взял VIP .1</text>
    <text x="392" y="170" class="s">шлёт gratuitous ARP</text>

    <rect x="568" y="56" width="100" height="86" rx="10" fill="var(--soft)" stroke="var(--line)"/>
    ${ic('cloud', 600, 66, 36, 'var(--mute)')}
    <text x="618" y="118" text-anchor="middle" class="t">Интернет</text>
    <text x="618" y="134" text-anchor="middle" class="s">работает!</text>

    <line x1="130" y1="99" x2="166" y2="99" stroke="var(--ok)" stroke-width="2.4"/>
    <line x1="288" y1="84" x2="336" y2="54" stroke="var(--red)" stroke-width="1.8" stroke-dasharray="4 3"/>
    <line x1="288" y1="114" x2="336" y2="146" stroke="var(--ok)" stroke-width="2.8"/>
    <line x1="530" y1="146" x2="568" y2="108" stroke="var(--ok)" stroke-width="2.6"/>
  </svg>`
},

dmz: {
  cap: 'DMZ («тамбур»): снаружи пускают только в DMZ, а из DMZ внутрь офиса — запрещено по умолчанию',
  svg: `<svg viewBox="0 0 680 188" xmlns="http://www.w3.org/2000/svg">
    <rect x="12" y="42" width="116" height="96" rx="10" fill="var(--soft)" stroke="var(--line)"/>
    ${ic('cloud', 50, 52, 40, 'var(--mute)')}
    <text x="70" y="110" text-anchor="middle" class="t">Интернет</text>
    <text x="70" y="126" text-anchor="middle" class="s">внешний мир</text>

    <rect x="176" y="32" width="136" height="116" rx="12" fill="color-mix(in srgb,var(--red) 10%,var(--card))" stroke="var(--red)" stroke-width="1.8"/>
    ${ic('fw', 224, 42, 40, 'var(--red)')}
    <text x="244" y="102" text-anchor="middle" class="t">Файрвол</text>
    <text x="244" y="120" text-anchor="middle" class="r">NGFW / Stormshield</text>
    <text x="244" y="137" text-anchor="middle" class="s">deny all по умолч.</text>

    <rect x="386" y="14" width="282" height="66" rx="10" fill="color-mix(in srgb,var(--acc) 12%,var(--card))" stroke="var(--acc)" stroke-width="1.5"/>
    ${ic('server', 398, 29, 34, 'var(--acc)')}
    <text x="550" y="40" text-anchor="middle" class="t">DMZ (публичная зона)</text>
    <text x="550" y="60" text-anchor="middle" class="s">Reverse proxy · Web · Почта</text>

    <rect x="386" y="110" width="282" height="66" rx="10" fill="color-mix(in srgb,var(--ok) 10%,var(--card))" stroke="var(--ok)" stroke-width="1.5"/>
    ${ic('server', 398, 125, 32, 'var(--ok)')}
    ${ic('pc', 434, 126, 30, 'var(--ok)')}
    <text x="566" y="136" text-anchor="middle" class="t">LAN (офисная сеть)</text>
    <text x="566" y="156" text-anchor="middle" class="s">Active Directory · Файлы · ПК</text>

    <line x1="128" y1="90" x2="176" y2="90" stroke="var(--ink)" stroke-width="2.2"/>
    <line x1="312" y1="70" x2="386" y2="47" stroke="var(--ok)" stroke-width="2.2"/>
    <text x="346" y="46" text-anchor="middle" class="g">443 OK</text>
    <line x1="312" y1="112" x2="386" y2="143" stroke="var(--blue)" stroke-width="2.2"/>
    <line x1="527" y1="80" x2="527" y2="110" stroke="var(--red)" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="600" y="99" text-anchor="middle" class="r">✕ DMZ → LAN блок</text>
  </svg>`
},

ad_agdlp: {
  cap: 'Модель AGDLP: права никогда не вешают на человека напрямую — только через 2 уровня групп',
  svg: `<svg viewBox="0 0 680 144" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="12" width="142" height="118" rx="10" fill="var(--card)" stroke="var(--blue)" stroke-width="1.5"/>
    ${ic('user', 65, 22, 32, 'var(--blue)')}
    <text x="81" y="72" text-anchor="middle" class="b">A · Account</text>
    <text x="81" y="93" text-anchor="middle" class="t">Учётка юзера</text>
    <text x="81" y="112" text-anchor="middle" class="s">g.gulua</text>

    <text x="167" y="76" text-anchor="middle" class="t">→</text>

    <rect x="182" y="12" width="146" height="118" rx="10" fill="var(--card)" stroke="var(--blue)" stroke-width="1.5"/>
    ${ic('users', 239, 22, 32, 'var(--blue)')}
    <text x="255" y="72" text-anchor="middle" class="b">G · Global</text>
    <text x="255" y="93" text-anchor="middle" class="t">Группа отдела</text>
    <text x="255" y="112" text-anchor="middle" class="s">GG_Compta</text>

    <text x="343" y="76" text-anchor="middle" class="t">→</text>

    <rect x="358" y="12" width="152" height="118" rx="10" fill="var(--card)" stroke="var(--ok)" stroke-width="1.5"/>
    ${ic('users', 418, 22, 32, 'var(--ok)')}
    <text x="434" y="72" text-anchor="middle" class="g">DL · Domain Local</text>
    <text x="434" y="93" text-anchor="middle" class="t">Группа ресурса</text>
    <text x="434" y="112" text-anchor="middle" class="s">DL_Factures_RW</text>

    <text x="525" y="76" text-anchor="middle" class="t">→</text>

    <rect x="540" y="12" width="130" height="118" rx="10" fill="color-mix(in srgb,var(--ok) 12%,var(--card))" stroke="var(--ok)" stroke-width="1.5"/>
    ${ic('folder', 589, 22, 32, 'var(--ok)')}
    <text x="605" y="72" text-anchor="middle" class="g">P · Permissions</text>
    <text x="605" y="93" text-anchor="middle" class="t">Права NTFS</text>
    <text x="605" y="112" text-anchor="middle" class="s">Modify на папку</text>
  </svg>`
},

hypervisor: {
  cap: 'Гипервизор Типа 1 (продакшн) vs Типа 2 (лаборатория) vs Контейнеры',
  svg: `<svg viewBox="0 0 680 194" xmlns="http://www.w3.org/2000/svg">
    <text x="111" y="18" text-anchor="middle" class="g">Тип 1 (Bare-Metal · Прод)</text>
    <rect x="16" y="28" width="90" height="58" rx="6" fill="var(--soft)" stroke="var(--line)"/><text x="61" y="53" text-anchor="middle" class="t">VM 1</text><text x="61" y="71" text-anchor="middle" class="s">своя ОС</text>
    <rect x="116" y="28" width="90" height="58" rx="6" fill="var(--soft)" stroke="var(--line)"/><text x="161" y="53" text-anchor="middle" class="t">VM 2</text><text x="161" y="71" text-anchor="middle" class="s">своя ОС</text>
    <rect x="16" y="94" width="190" height="34" rx="6" fill="color-mix(in srgb,var(--ok) 18%,var(--card))" stroke="var(--ok)"/><text x="111" y="115" text-anchor="middle" class="g">ESXi / Hyper-V / Proxmox</text>
    <rect x="16" y="136" width="190" height="44" rx="6" fill="var(--card)" stroke="var(--ink)"/>
    ${ic('server', 24, 145, 26, 'var(--ok)')}<text x="122" y="162" text-anchor="middle" class="t">Физический сервер</text>

    <text x="340" y="18" text-anchor="middle" class="a">Тип 2 (Hosted · Лаба)</text>
    <rect x="245" y="28" width="90" height="38" rx="6" fill="var(--soft)" stroke="var(--line)"/><text x="290" y="51" text-anchor="middle" class="t">VM 1</text>
    <rect x="345" y="28" width="90" height="38" rx="6" fill="var(--soft)" stroke="var(--line)"/><text x="390" y="51" text-anchor="middle" class="t">VM 2</text>
    <rect x="245" y="72" width="190" height="28" rx="6" fill="color-mix(in srgb,var(--acc) 18%,var(--card))" stroke="var(--acc)"/><text x="340" y="90" text-anchor="middle" class="a">VirtualBox / Workstation</text>
    <rect x="245" y="106" width="190" height="26" rx="6" fill="var(--soft)" stroke="var(--line)"/><text x="340" y="123" text-anchor="middle" class="s">ОС хоста (Windows/Linux)</text>
    <rect x="245" y="138" width="190" height="42" rx="6" fill="var(--card)" stroke="var(--ink)"/>
    ${ic('laptop', 256, 146, 26, 'var(--acc)')}<text x="352" y="163" text-anchor="middle" class="t">ПК / Ноутбук</text>

    <text x="569" y="18" text-anchor="middle" class="b">Контейнеры (Docker)</text>
    <rect x="474" y="28" width="60" height="58" rx="6" fill="var(--soft)" stroke="var(--blue)"/>${ic('cube', 494, 34, 20, 'var(--blue)')}<text x="504" y="74" text-anchor="middle" class="b">App 1</text>
    <rect x="539" y="28" width="60" height="58" rx="6" fill="var(--soft)" stroke="var(--blue)"/>${ic('cube', 559, 34, 20, 'var(--blue)')}<text x="569" y="74" text-anchor="middle" class="b">App 2</text>
    <rect x="604" y="28" width="60" height="58" rx="6" fill="var(--soft)" stroke="var(--blue)"/>${ic('cube', 624, 34, 20, 'var(--blue)')}<text x="634" y="74" text-anchor="middle" class="b">App 3</text>
    <rect x="474" y="94" width="190" height="34" rx="6" fill="color-mix(in srgb,var(--blue) 18%,var(--card))" stroke="var(--blue)"/><text x="569" y="115" text-anchor="middle" class="b">Docker · общее ядро ОС</text>
    <rect x="474" y="136" width="190" height="44" rx="6" fill="var(--card)" stroke="var(--ink)"/>
    ${ic('server', 484, 145, 26, 'var(--blue)')}<text x="582" y="162" text-anchor="middle" class="t">Сервер / Linux</text>
  </svg>`
},

cloud_shared: {
  cap: 'Модель разделённой ответственности: синим — всегда зона клиента, серым — провайдера',
  svg: `<svg viewBox="0 0 680 184" xmlns="http://www.w3.org/2000/svg">
    <text x="252" y="20" text-anchor="middle" class="t">IaaS (EC2)</text>
    <text x="412" y="20" text-anchor="middle" class="t">PaaS (RDS)</text>
    <text x="572" y="20" text-anchor="middle" class="t">SaaS (M365)</text>

    <text x="12" y="48" class="t">Данные, учётки, MFA</text>
    <rect x="190" y="30" width="124" height="26" rx="5" fill="var(--blue)"/><text x="252" y="47" text-anchor="middle" class="w">Клиент</text>
    <rect x="350" y="30" width="124" height="26" rx="5" fill="var(--blue)"/><text x="412" y="47" text-anchor="middle" class="w">Клиент</text>
    <rect x="510" y="30" width="124" height="26" rx="5" fill="var(--blue)"/><text x="572" y="47" text-anchor="middle" class="w">Клиент</text>

    <text x="12" y="82" class="t">Приложение</text>
    <rect x="190" y="64" width="124" height="26" rx="5" fill="var(--blue)"/><text x="252" y="81" text-anchor="middle" class="w">Клиент</text>
    <rect x="350" y="64" width="124" height="26" rx="5" fill="var(--blue)"/><text x="412" y="81" text-anchor="middle" class="w">Клиент</text>
    <rect x="510" y="64" width="124" height="26" rx="5" fill="var(--soft)" stroke="var(--line)"/><text x="572" y="81" text-anchor="middle" class="s">Провайдер</text>

    <text x="12" y="116" class="t">ОС, патчи, сеть VPC</text>
    <rect x="190" y="98" width="124" height="26" rx="5" fill="var(--blue)"/><text x="252" y="115" text-anchor="middle" class="w">Клиент</text>
    <rect x="350" y="98" width="124" height="26" rx="5" fill="var(--soft)" stroke="var(--line)"/><text x="412" y="115" text-anchor="middle" class="s">Провайдер</text>
    <rect x="510" y="98" width="124" height="26" rx="5" fill="var(--soft)" stroke="var(--line)"/><text x="572" y="115" text-anchor="middle" class="s">Провайдер</text>

    <text x="12" y="150" class="t">ЦОД, сервер, гипервизор</text>
    <rect x="190" y="132" width="124" height="26" rx="5" fill="var(--soft)" stroke="var(--line)"/><text x="252" y="149" text-anchor="middle" class="s">Провайдер</text>
    <rect x="350" y="132" width="124" height="26" rx="5" fill="var(--soft)" stroke="var(--line)"/><text x="412" y="149" text-anchor="middle" class="s">Провайдер</text>
    <rect x="510" y="132" width="124" height="26" rx="5" fill="var(--soft)" stroke="var(--line)"/><text x="572" y="149" text-anchor="middle" class="s">Провайдер</text>

    <text x="12" y="176" class="s">Запомни: даже в SaaS (Microsoft 365) за утечку данных, слабый пароль и отсутствие MFA отвечает клиент.</text>
  </svg>`
},

pki_chain: {
  cap: 'Цепочка доверия X.509: браузер проверяет подпись от сайта вверх до доверенного корня',
  svg: `<svg viewBox="0 0 680 144" xmlns="http://www.w3.org/2000/svg">
    <rect x="12" y="12" width="184" height="118" rx="10" fill="color-mix(in srgb,var(--ok) 12%,var(--card))" stroke="var(--ok)" stroke-width="1.5"/>
    ${ic('shield', 88, 22, 32, 'var(--ok)')}
    <text x="104" y="72" text-anchor="middle" class="g">1. Корневой CA (Root)</text>
    <text x="104" y="93" text-anchor="middle" class="t">Вшит в ОС / браузер</text>
    <text x="104" y="112" text-anchor="middle" class="s">внутри компании — офлайн</text>

    <text x="218" y="76" text-anchor="middle" class="t">→</text>

    <rect x="240" y="12" width="194" height="118" rx="10" fill="var(--soft)" stroke="var(--ink)" stroke-width="1.5"/>
    ${ic('shield', 321, 22, 32, 'var(--ink)')}
    <text x="337" y="72" text-anchor="middle" class="t">2. Промежуточный CA</text>
    <text x="337" y="93" text-anchor="middle" class="s">выдаёт сертификаты сайтам</text>
    <text x="337" y="112" text-anchor="middle" class="b">сервер обязан отдавать его!</text>

    <text x="456" y="76" text-anchor="middle" class="t">→</text>

    <rect x="478" y="12" width="190" height="118" rx="10" fill="var(--card)" stroke="var(--blue)" stroke-width="1.5"/>
    ${ic('lock', 557, 22, 32, 'var(--blue)')}
    <text x="573" y="72" text-anchor="middle" class="b">3. Сертификат сайта</text>
    <text x="573" y="93" text-anchor="middle" class="t">SAN: www.labcorp.fr</text>
    <text x="573" y="112" text-anchor="middle" class="s">срок + EKU + CRL/OCSP</text>
  </svg>`
},

m365_hybrid: {
  cap: 'Гибридная схема PME: локальный AD → Entra Connect (Tier 0, PHS) → Entra ID → Conditional Access → M365',
  svg: `<svg viewBox="0 0 680 184" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="14" width="128" height="126" rx="10" fill="var(--soft)" stroke="var(--ink)" stroke-width="1.5"/>
    ${ic('server', 56, 24, 32, 'var(--ink)')}
    <text x="72" y="73" text-anchor="middle" class="t">AD on-premise</text>
    <text x="72" y="92" text-anchor="middle" class="s">Kerberos · LDAP</text>
    <text x="72" y="109" text-anchor="middle" class="s">OU · GPO · ПК</text>
    <text x="72" y="126" text-anchor="middle" class="s">офис (локально)</text>

    <line x1="136" y1="77" x2="156" y2="77" stroke="var(--ink)" stroke-width="2"/>

    <rect x="156" y="14" width="154" height="126" rx="10" fill="color-mix(in srgb,var(--red) 10%,var(--card))" stroke="var(--red)" stroke-width="1.5"/>
    ${ic('sync', 217, 24, 32, 'var(--red)')}
    <text x="233" y="73" text-anchor="middle" class="t">Entra Connect</text>
    <text x="233" y="92" text-anchor="middle" class="r">Уровень 0 (Tier 0!)</text>
    <text x="233" y="109" text-anchor="middle" class="s">PHS (хэш раз в 30 мин)</text>
    <text x="233" y="126" text-anchor="middle" class="s">синхронизация в облако</text>

    <line x1="310" y1="77" x2="330" y2="77" stroke="var(--blue)" stroke-width="2"/>

    <rect x="330" y="14" width="174" height="126" rx="10" fill="color-mix(in srgb,var(--blue) 12%,var(--card))" stroke="var(--blue)" stroke-width="1.5"/>
    ${ic('shield', 401, 24, 32, 'var(--blue)')}
    <text x="417" y="73" text-anchor="middle" class="b">Entra ID (облако)</text>
    <text x="417" y="92" text-anchor="middle" class="s">OAuth · OIDC · SAML</text>
    <text x="417" y="109" text-anchor="middle" class="g">MFA + Conditional Access</text>
    <text x="417" y="126" text-anchor="middle" class="s">+ 2 break-glass + Intune</text>

    <line x1="504" y1="77" x2="524" y2="77" stroke="var(--ok)" stroke-width="2"/>

    <rect x="524" y="14" width="148" height="126" rx="10" fill="color-mix(in srgb,var(--ok) 12%,var(--card))" stroke="var(--ok)" stroke-width="1.5"/>
    ${ic('cloud', 582, 24, 32, 'var(--ok)')}
    <text x="598" y="73" text-anchor="middle" class="g">Microsoft 365</text>
    <text x="598" y="92" text-anchor="middle" class="s">Exchange Online</text>
    <text x="598" y="109" text-anchor="middle" class="s">Teams · SharePoint</text>
    <text x="598" y="126" text-anchor="middle" class="s">OneDrive · SaaS</text>

    <text x="340" y="168" text-anchor="middle" class="s">При рискованном увольнении не жди 30 мин синхронизации: сразу блокируй в Entra ID и жми Revoke sessions!</text>
  </svg>`
},

ad_tiering: {
  cap: 'Модель уровней AD (Tiering): админ высшего уровня НИКОГДА не логинится на машину ниже',
  svg: `<svg viewBox="0 0 680 176" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="12" width="480" height="44" rx="8" fill="color-mix(in srgb,var(--red) 12%,var(--card))" stroke="var(--red)" stroke-width="1.5"/>
    ${ic('shield', 22, 22, 24, 'var(--red)')}
    <text x="52" y="38" class="r">Tier 0</text><text x="112" y="38" class="t">Контроллеры AD · Entra Connect · AD CS · Бэкапы · PAW</text>

    <rect x="14" y="66" width="480" height="44" rx="8" fill="color-mix(in srgb,var(--acc) 14%,var(--card))" stroke="var(--acc)" stroke-width="1.5"/>
    ${ic('server', 22, 76, 24, 'var(--acc)')}
    <text x="52" y="92" class="a">Tier 1</text><text x="112" y="92" class="t">Файловые серверы · БД · Веб-серверы · Приложения</text>

    <rect x="14" y="120" width="480" height="44" rx="8" fill="color-mix(in srgb,var(--ok) 12%,var(--card))" stroke="var(--ok)" stroke-width="1.5"/>
    ${ic('pc', 22, 130, 24, 'var(--ok)')}
    <text x="52" y="146" class="g">Tier 2</text><text x="112" y="146" class="t">Рабочие станции сотрудников · Ноутбуки · Поддержка</text>

    <rect x="508" y="12" width="158" height="152" rx="10" fill="var(--soft)" stroke="var(--red)" stroke-dasharray="4 3"/>
    <text x="587" y="48" text-anchor="middle" class="r">✕ ЗАПРЕЩЕНО</text>
    <text x="587" y="74" text-anchor="middle" class="t">Вход Tier 0 → Tier 2</text>
    <text x="587" y="98" text-anchor="middle" class="s">Иначе хэш админа</text>
    <text x="587" y="116" text-anchor="middle" class="s">останется в LSASS</text>
    <text x="587" y="134" text-anchor="middle" class="s">заражённого ПК!</text>
  </svg>`
},

purdue: {
  cap: 'Модель Purdue: жёсткое разделение офиса (IT) и завода (OT) через буферную DMZ 3.5',
  svg: `<svg viewBox="0 0 680 198" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="8" width="652" height="34" rx="7" fill="color-mix(in srgb,var(--blue) 12%,var(--card))" stroke="var(--blue)"/>
    ${ic('cloud', 22, 14, 22, 'var(--blue)')}
    <text x="52" y="30" class="b">Уровни 4–5 · IT</text><text x="200" y="30" class="t">Корпоративная сеть офиса · Почта · ERP · Интернет</text>

    <rect x="14" y="50" width="652" height="36" rx="7" fill="color-mix(in srgb,var(--red) 14%,var(--card))" stroke="var(--red)" stroke-width="1.8"/>
    ${ic('fw', 22, 57, 22, 'var(--red)')}
    <text x="52" y="73" class="r">Уровень 3.5 · DMZ</text><text x="200" y="73" class="t">Граница IT/OT: бастион подрядчика · реплика historian · патчи</text>

    <rect x="14" y="94" width="652" height="30" rx="7" fill="var(--soft)" stroke="var(--line)"/>
    ${ic('server', 22, 99, 20, 'var(--ok)')}
    <text x="52" y="114" class="g">Уровень 3 · OT</text><text x="200" y="114" class="s">Операции площадки: historian, станция инженера</text>

    <rect x="14" y="130" width="652" height="30" rx="7" fill="var(--soft)" stroke="var(--line)"/>
    ${ic('plc', 22, 135, 20, 'var(--ok)')}
    <text x="52" y="150" class="g">Уровни 1–2 · OT</text><text x="200" y="150" class="s">HMI / SCADA (экраны оператора) и PLC / API (контроллеры)</text>

    <rect x="14" y="166" width="652" height="26" rx="7" fill="color-mix(in srgb,var(--ok) 12%,var(--card))" stroke="var(--ok)"/>
    <text x="52" y="183" class="g">Уровень 0 · Физика</text><text x="200" y="183" class="s">Датчики, клапаны, моторы, измерительные приборы</text>
  </svg>`
}
};
})(typeof globalThis !== 'undefined' ? globalThis : window);
