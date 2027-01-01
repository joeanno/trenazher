/* Адаптивные SVG-схемы для теории (цвета и шрифты заданы в index.html под figure.diag svg и сами подстраиваются под светлую/тёмную тему). */
globalThis.TD = {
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
  cap: 'Коммутатор учится по MAC источника и пересылает по MAC назначения',
  svg: `<svg viewBox="0 0 680 215" xmlns="http://www.w3.org/2000/svg">
    <rect x="16" y="34" width="128" height="58" rx="10" fill="var(--card)" stroke="var(--blue)" stroke-width="1.5"/>
    <text x="80" y="58" text-anchor="middle" class="t">ПК-А (порт 1)</text>
    <text x="80" y="77" text-anchor="middle" class="b">MAC: AA:AA</text>

    <rect x="242" y="16" width="196" height="106" rx="12" fill="var(--soft)" stroke="var(--ink)" stroke-width="1.5"/>
    <text x="340" y="38" text-anchor="middle" class="t">Коммутатор (Switch)</text>
    <rect x="256" y="48" width="168" height="62" rx="7" fill="var(--card)" stroke="var(--line)"/>
    <text x="340" y="66" text-anchor="middle" class="s">Таблица MAC (память):</text>
    <text x="340" y="84" text-anchor="middle" class="g">1) AA:AA → порт 1 (выучил!)</text>
    <text x="340" y="101" text-anchor="middle" class="s">2) BB:BB → ? (неизвестен)</text>

    <rect x="536" y="16" width="128" height="54" rx="10" fill="var(--card)" stroke="var(--ok)" stroke-width="1.5"/>
    <text x="600" y="39" text-anchor="middle" class="t">ПК-Б (порт 2)</text>
    <text x="600" y="57" text-anchor="middle" class="g">MAC: BB:BB</text>

    <rect x="536" y="88" width="128" height="54" rx="10" fill="var(--card)" stroke="var(--line)" stroke-width="1.5"/>
    <text x="600" y="111" text-anchor="middle" class="t">ПК-В (порт 3)</text>
    <text x="600" y="129" text-anchor="middle" class="s">MAC: CC:CC</text>

    <line x1="144" y1="63" x2="242" y2="63" stroke="var(--blue)" stroke-width="2"/>
    <text x="193" y="55" text-anchor="middle" class="b">AA → BB</text>
    <line x1="438" y1="45" x2="536" y2="45" stroke="var(--acc)" stroke-width="2" stroke-dasharray="5 3"/>
    <line x1="438" y1="102" x2="536" y2="115" stroke="var(--acc)" stroke-width="2" stroke-dasharray="5 3"/>
    <text x="488" y="82" text-anchor="middle" class="a">flooding</text>

    <rect x="16" y="156" width="648" height="46" rx="8" fill="color-mix(in srgb,var(--ok) 9%,var(--card))" stroke="var(--ok)"/>
    <text x="30" y="176" class="t">Шаг 1: записал «AA:AA = порт 1» (по источнику). BB:BB нет в таблице → разослал во все порты (flooding).</text>
    <text x="30" y="194" class="s">Шаг 2: когда ПК-Б ответит с порта 2, коммутатор запишет «BB:BB = порт 2» и дальше будет слать строго адресно.</text>
  </svg>`
},

packet_path: {
  cap: 'Путь пакета через маршрутизатор: IP не меняется всю дорогу, MAC меняется на каждом участке',
  svg: `<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg">
    <rect x="12" y="20" width="132" height="62" rx="10" fill="var(--card)" stroke="var(--blue)" stroke-width="1.5"/>
    <text x="78" y="42" text-anchor="middle" class="t">Твой ПК</text>
    <text x="78" y="59" text-anchor="middle" class="g">IP: 10.1.1.10</text>
    <text x="78" y="74" text-anchor="middle" class="a">MAC: AA:AA</text>

    <rect x="272" y="16" width="136" height="70" rx="12" fill="var(--soft)" stroke="var(--ink)" stroke-width="1.5"/>
    <text x="340" y="38" text-anchor="middle" class="t">Маршрутизатор</text>
    <text x="340" y="56" text-anchor="middle" class="a">11:11 | 22:22</text>
    <text x="340" y="74" text-anchor="middle" class="s">меняет MAC, TTL −1</text>

    <rect x="536" y="20" width="132" height="62" rx="10" fill="var(--card)" stroke="var(--ok)" stroke-width="1.5"/>
    <text x="602" y="42" text-anchor="middle" class="t">Сервер</text>
    <text x="602" y="59" text-anchor="middle" class="g">IP: 10.2.2.20</text>
    <text x="602" y="74" text-anchor="middle" class="a">MAC: BB:BB</text>

    <line x1="144" y1="51" x2="272" y2="51" stroke="var(--blue)" stroke-width="2"/>
    <line x1="408" y1="51" x2="536" y2="51" stroke="var(--ok)" stroke-width="2"/>

    <rect x="18" y="104" width="298" height="66" rx="8" fill="var(--card)" stroke="var(--line)"/>
    <text x="30" y="124" class="b">Участок 1 (ПК → Шлюз):</text>
    <text x="30" y="143" class="a">MAC: AA:AA → 11:11 (шлюз!)</text>
    <text x="30" y="161" class="g">IP: 10.1.1.10 → 10.2.2.20 · TTL 128</text>

    <rect x="364" y="104" width="304" height="66" rx="8" fill="var(--card)" stroke="var(--line)"/>
    <text x="376" y="124" class="b">Участок 2 (Шлюз → Сервер):</text>
    <text x="376" y="143" class="a">MAC: 22:22 → BB:BB (новый кадр!)</text>
    <text x="376" y="161" class="g">IP: 10.1.1.10 → 10.2.2.20 · TTL 127</text>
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
  svg: `<svg viewBox="0 0 680 198" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="8" width="320" height="182" rx="10" fill="var(--card)" stroke="var(--line)"/>
    <text x="170" y="29" text-anchor="middle" class="t">TCP: 3-way handshake</text>
    <text x="56" y="52" text-anchor="middle" class="s">Клиент</text><text x="284" y="52" text-anchor="middle" class="s">Сервер</text>
    <line x1="56" y1="58" x2="56" y2="176" stroke="var(--line)" stroke-width="2"/><line x1="284" y1="58" x2="284" y2="176" stroke="var(--line)" stroke-width="2"/>
    <line x1="60" y1="80" x2="278" y2="92" stroke="var(--blue)" stroke-width="2"/><text x="170" y="79" text-anchor="middle" class="b">1. SYN (привет, откроем связь?)</text>
    <line x1="278" y1="114" x2="60" y2="126" stroke="var(--ok)" stroke-width="2"/><text x="170" y="113" text-anchor="middle" class="g">2. SYN-ACK (да, готов!)</text>
    <line x1="60" y1="148" x2="278" y2="160" stroke="var(--blue)" stroke-width="2"/><text x="170" y="147" text-anchor="middle" class="b">3. ACK (договорились → данные)</text>

    <rect x="350" y="8" width="320" height="182" rx="10" fill="var(--card)" stroke="var(--line)"/>
    <text x="510" y="29" text-anchor="middle" class="t">DHCP: 4 шага DORA</text>
    <text x="396" y="52" text-anchor="middle" class="s">Новый ПК</text><text x="624" y="52" text-anchor="middle" class="s">DHCP-сервер</text>
    <line x1="396" y1="58" x2="396" y2="176" stroke="var(--line)" stroke-width="2"/><line x1="624" y1="58" x2="624" y2="176" stroke="var(--line)" stroke-width="2"/>
    <line x1="400" y1="74" x2="618" y2="82" stroke="var(--blue)" stroke-width="2"/><text x="510" y="73" text-anchor="middle" class="b">D · Discover (broadcast: дайте IP!)</text>
    <line x1="618" y1="102" x2="400" y2="110" stroke="var(--ok)" stroke-width="2"/><text x="510" y="101" text-anchor="middle" class="g">O · Offer (вот 10.10.10.55)</text>
    <line x1="400" y1="130" x2="618" y2="138" stroke="var(--blue)" stroke-width="2"/><text x="510" y="129" text-anchor="middle" class="b">R · Request (беру .55!)</text>
    <line x1="618" y1="158" x2="400" y2="166" stroke="var(--ok)" stroke-width="2"/><text x="510" y="157" text-anchor="middle" class="g">A · Ack (записал аренду / bail)</text>
  </svg>`
},

vlan_trunk: {
  cap: 'Access-порт несёт 1 VLAN без тега; Trunk (802.1Q) переносит много VLAN с цветными бирками-тегами',
  svg: `<svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="16" width="118" height="44" rx="8" fill="color-mix(in srgb,var(--blue) 14%,var(--card))" stroke="var(--blue)"/>
    <text x="73" y="36" text-anchor="middle" class="b">ПК · VLAN 10</text><text x="73" y="52" text-anchor="middle" class="s">без тега</text>
    <rect x="14" y="80" width="118" height="44" rx="8" fill="color-mix(in srgb,var(--ok) 14%,var(--card))" stroke="var(--ok)"/>
    <text x="73" y="100" text-anchor="middle" class="g">ПК · VLAN 20</text><text x="73" y="116" text-anchor="middle" class="s">без тега</text>

    <rect x="184" y="28" width="106" height="84" rx="10" fill="var(--soft)" stroke="var(--ink)" stroke-width="1.5"/>
    <text x="237" y="65" text-anchor="middle" class="t">Switch 1</text>
    <text x="237" y="84" text-anchor="middle" class="s">Access / Trunk</text>

    <rect x="390" y="28" width="106" height="84" rx="10" fill="var(--soft)" stroke="var(--ink)" stroke-width="1.5"/>
    <text x="443" y="65" text-anchor="middle" class="t">Switch 2</text>
    <text x="443" y="84" text-anchor="middle" class="s">Trunk / Access</text>

    <rect x="548" y="16" width="118" height="44" rx="8" fill="color-mix(in srgb,var(--blue) 14%,var(--card))" stroke="var(--blue)"/>
    <text x="607" y="36" text-anchor="middle" class="b">ПК · VLAN 10</text><text x="607" y="52" text-anchor="middle" class="s">видит VLAN 10</text>
    <rect x="548" y="80" width="118" height="44" rx="8" fill="color-mix(in srgb,var(--ok) 14%,var(--card))" stroke="var(--ok)"/>
    <text x="607" y="100" text-anchor="middle" class="g">ПК · VLAN 20</text><text x="607" y="116" text-anchor="middle" class="s">видит VLAN 20</text>

    <line x1="132" y1="38" x2="184" y2="54" stroke="var(--blue)" stroke-width="2"/>
    <line x1="132" y1="102" x2="184" y2="88" stroke="var(--ok)" stroke-width="2"/>
    <line x1="496" y1="54" x2="548" y2="38" stroke="var(--blue)" stroke-width="2"/>
    <line x1="496" y1="88" x2="548" y2="102" stroke="var(--ok)" stroke-width="2"/>

    <line x1="290" y1="70" x2="390" y2="70" stroke="var(--ink)" stroke-width="4"/>
    <text x="340" y="54" text-anchor="middle" class="t">TRUNK 802.1Q</text>
    <text x="340" y="90" text-anchor="middle" class="s">[тег 10] + [тег 20]</text>
    <text x="340" y="154" text-anchor="middle" class="s">Чтобы VLAN 10 пообщался с VLAN 20, трафик должен пройти через маршрутизатор или L3-коммутатор.</text>
  </svg>`
},

dmz: {
  cap: 'DMZ («тамбур»): снаружи пускают только в DMZ, а из DMZ внутрь офиса — запрещено по умолчанию',
  svg: `<svg viewBox="0 0 680 176" xmlns="http://www.w3.org/2000/svg">
    <rect x="14" y="52" width="110" height="64" rx="10" fill="var(--soft)" stroke="var(--line)"/>
    <text x="69" y="81" text-anchor="middle" class="t">Интернет</text><text x="69" y="100" text-anchor="middle" class="s">внешний мир</text>

    <rect x="184" y="40" width="124" height="88" rx="12" fill="color-mix(in srgb,var(--red) 12%,var(--card))" stroke="var(--red)" stroke-width="1.8"/>
    <text x="246" y="76" text-anchor="middle" class="t">Файрвол</text>
    <text x="246" y="96" text-anchor="middle" class="r">NGFW / Stormshield</text>
    <text x="246" y="114" text-anchor="middle" class="s">deny all по умолч.</text>

    <rect x="394" y="14" width="270" height="60" rx="10" fill="color-mix(in srgb,var(--acc) 14%,var(--card))" stroke="var(--acc)" stroke-width="1.5"/>
    <text x="529" y="38" text-anchor="middle" class="t">DMZ (публичная зона)</text>
    <text x="529" y="58" text-anchor="middle" class="s">Reverse proxy · Web-сервер · Почтовый шлюз</text>

    <rect x="394" y="102" width="270" height="60" rx="10" fill="color-mix(in srgb,var(--ok) 12%,var(--card))" stroke="var(--ok)" stroke-width="1.5"/>
    <text x="529" y="126" text-anchor="middle" class="t">LAN (внутренняя сеть)</text>
    <text x="529" y="146" text-anchor="middle" class="s">Active Directory · Файловый сервер · ПК</text>

    <line x1="124" y1="84" x2="184" y2="84" stroke="var(--ink)" stroke-width="2"/>
    <line x1="308" y1="64" x2="394" y2="44" stroke="var(--ok)" stroke-width="2"/>
    <text x="348" y="44" text-anchor="middle" class="g">443 OK</text>
    <line x1="308" y1="104" x2="394" y2="132" stroke="var(--blue)" stroke-width="2"/>
    <line x1="529" y1="74" x2="529" y2="102" stroke="var(--red)" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="598" y="92" text-anchor="middle" class="r">✕ DMZ → LAN блок</text>
  </svg>`
},

ad_agdlp: {
  cap: 'Модель AGDLP: права никогда не вешают на человека напрямую — только через 2 уровня групп',
  svg: `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="10" y="18" width="140" height="82" rx="10" fill="var(--card)" stroke="var(--blue)" stroke-width="1.5"/>
    <text x="80" y="42" text-anchor="middle" class="b">A · Account</text>
    <text x="80" y="64" text-anchor="middle" class="t">Учётка юзера</text>
    <text x="80" y="83" text-anchor="middle" class="s">g.gulua</text>

    <text x="166" y="64" text-anchor="middle" class="t">→</text>

    <rect x="182" y="18" width="146" height="82" rx="10" fill="var(--card)" stroke="var(--blue)" stroke-width="1.5"/>
    <text x="255" y="42" text-anchor="middle" class="b">G · Global</text>
    <text x="255" y="64" text-anchor="middle" class="t">Группа отдела</text>
    <text x="255" y="83" text-anchor="middle" class="s">GG_Compta</text>

    <text x="344" y="64" text-anchor="middle" class="t">→</text>

    <rect x="360" y="18" width="150" height="82" rx="10" fill="var(--card)" stroke="var(--ok)" stroke-width="1.5"/>
    <text x="435" y="42" text-anchor="middle" class="g">DL · Domain Local</text>
    <text x="435" y="64" text-anchor="middle" class="t">Группа ресурса</text>
    <text x="435" y="83" text-anchor="middle" class="s">DL_Factures_RW</text>

    <text x="526" y="64" text-anchor="middle" class="t">→</text>

    <rect x="542" y="18" width="128" height="82" rx="10" fill="color-mix(in srgb,var(--ok) 14%,var(--card))" stroke="var(--ok)" stroke-width="1.5"/>
    <text x="606" y="42" text-anchor="middle" class="g">P · Permissions</text>
    <text x="606" y="64" text-anchor="middle" class="t">Права NTFS</text>
    <text x="606" y="83" text-anchor="middle" class="s">Modify на папку</text>
  </svg>`
},

hypervisor: {
  cap: 'Гипервизор Типа 1 (продакшн) vs Типа 2 (лаборатория) vs Контейнеры',
  svg: `<svg viewBox="0 0 680 186" xmlns="http://www.w3.org/2000/svg">
    <text x="112" y="18" text-anchor="middle" class="g">Тип 1 (Bare-Metal · Прод)</text>
    <rect x="16" y="28" width="90" height="58" rx="6" fill="var(--soft)" stroke="var(--line)"/><text x="61" y="53" text-anchor="middle" class="t">VM 1</text><text x="61" y="71" text-anchor="middle" class="s">своя ОС</text>
    <rect x="116" y="28" width="90" height="58" rx="6" fill="var(--soft)" stroke="var(--line)"/><text x="161" y="53" text-anchor="middle" class="t">VM 2</text><text x="161" y="71" text-anchor="middle" class="s">своя ОС</text>
    <rect x="16" y="94" width="190" height="34" rx="6" fill="color-mix(in srgb,var(--ok) 18%,var(--card))" stroke="var(--ok)"/><text x="111" y="115" text-anchor="middle" class="g">ESXi / Hyper-V / Proxmox</text>
    <rect x="16" y="136" width="190" height="34" rx="6" fill="var(--card)" stroke="var(--ink)"/><text x="111" y="157" text-anchor="middle" class="t">Физический сервер</text>

    <text x="340" y="18" text-anchor="middle" class="a">Тип 2 (Hosted · Лаба)</text>
    <rect x="245" y="28" width="90" height="38" rx="6" fill="var(--soft)" stroke="var(--line)"/><text x="290" y="51" text-anchor="middle" class="t">VM 1</text>
    <rect x="345" y="28" width="90" height="38" rx="6" fill="var(--soft)" stroke="var(--line)"/><text x="390" y="51" text-anchor="middle" class="t">VM 2</text>
    <rect x="245" y="72" width="190" height="28" rx="6" fill="color-mix(in srgb,var(--acc) 18%,var(--card))" stroke="var(--acc)"/><text x="340" y="90" text-anchor="middle" class="a">VirtualBox / Workstation</text>
    <rect x="245" y="106" width="190" height="26" rx="6" fill="var(--soft)" stroke="var(--line)"/><text x="340" y="123" text-anchor="middle" class="s">ОС хоста (Windows/Linux)</text>
    <rect x="245" y="138" width="190" height="32" rx="6" fill="var(--card)" stroke="var(--ink)"/><text x="340" y="158" text-anchor="middle" class="t">ПК / Ноутбук</text>

    <text x="568" y="18" text-anchor="middle" class="b">Контейнеры (Docker)</text>
    <rect x="474" y="28" width="60" height="58" rx="6" fill="var(--soft)" stroke="var(--blue)"/><text x="504" y="53" text-anchor="middle" class="b">App 1</text><text x="504" y="71" text-anchor="middle" class="s">libs</text>
    <rect x="539" y="28" width="60" height="58" rx="6" fill="var(--soft)" stroke="var(--blue)"/><text x="569" y="53" text-anchor="middle" class="b">App 2</text><text x="569" y="71" text-anchor="middle" class="s">libs</text>
    <rect x="604" y="28" width="60" height="58" rx="6" fill="var(--soft)" stroke="var(--blue)"/><text x="634" y="53" text-anchor="middle" class="b">App 3</text><text x="634" y="71" text-anchor="middle" class="s">libs</text>
    <rect x="474" y="94" width="190" height="34" rx="6" fill="color-mix(in srgb,var(--blue) 18%,var(--card))" stroke="var(--blue)"/><text x="569" y="115" text-anchor="middle" class="b">Docker · общее ядро ОС</text>
    <rect x="474" y="136" width="190" height="34" rx="6" fill="var(--card)" stroke="var(--ink)"/><text x="569" y="157" text-anchor="middle" class="t">Сервер / VM (Linux)</text>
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
  svg: `<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg">
    <rect x="12" y="18" width="184" height="82" rx="10" fill="color-mix(in srgb,var(--ok) 14%,var(--card))" stroke="var(--ok)" stroke-width="1.5"/>
    <text x="104" y="42" text-anchor="middle" class="g">1. Корневой CA (Root)</text>
    <text x="104" y="63" text-anchor="middle" class="t">Вшит в ОС / браузер</text>
    <text x="104" y="82" text-anchor="middle" class="s">внутри компании — офлайн</text>

    <text x="218" y="64" text-anchor="middle" class="t">→</text>

    <rect x="240" y="18" width="194" height="82" rx="10" fill="var(--soft)" stroke="var(--ink)" stroke-width="1.5"/>
    <text x="337" y="42" text-anchor="middle" class="t">2. Промежуточный CA</text>
    <text x="337" y="63" text-anchor="middle" class="s">выдаёт сертификаты сайтам</text>
    <text x="337" y="82" text-anchor="middle" class="b">сервер обязан отдавать его!</text>

    <text x="456" y="64" text-anchor="middle" class="t">→</text>

    <rect x="478" y="18" width="190" height="82" rx="10" fill="var(--card)" stroke="var(--blue)" stroke-width="1.5"/>
    <text x="573" y="42" text-anchor="middle" class="b">3. Сертификат сайта</text>
    <text x="573" y="63" text-anchor="middle" class="t">SAN: www.labcorp.fr</text>
    <text x="573" y="82" text-anchor="middle" class="s">срок + EKU + CRL/OCSP</text>
  </svg>`
},

m365_hybrid: {
  cap: 'Гибридная схема PME: локальный AD → Entra Connect (Tier 0, PHS) → Entra ID → Conditional Access → M365',
  svg: `<svg viewBox="0 0 680 156" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="24" width="128" height="86" rx="10" fill="var(--soft)" stroke="var(--ink)" stroke-width="1.5"/>
    <text x="72" y="47" text-anchor="middle" class="t">AD on-premise</text>
    <text x="72" y="66" text-anchor="middle" class="s">Kerberos · LDAP</text>
    <text x="72" y="83" text-anchor="middle" class="s">OU · GPO · ПК</text>
    <text x="72" y="100" text-anchor="middle" class="s">офис (локально)</text>

    <line x1="136" y1="67" x2="156" y2="67" stroke="var(--ink)" stroke-width="2"/>

    <rect x="156" y="24" width="154" height="86" rx="10" fill="color-mix(in srgb,var(--red) 10%,var(--card))" stroke="var(--red)" stroke-width="1.5"/>
    <text x="233" y="47" text-anchor="middle" class="t">Entra Connect</text>
    <text x="233" y="66" text-anchor="middle" class="r">Уровень 0 (Tier 0!)</text>
    <text x="233" y="83" text-anchor="middle" class="s">PHS (хэш раз в 30 мин)</text>
    <text x="233" y="100" text-anchor="middle" class="s">синхронизация в облако</text>

    <line x1="310" y1="67" x2="330" y2="67" stroke="var(--blue)" stroke-width="2"/>

    <rect x="330" y="24" width="174" height="86" rx="10" fill="color-mix(in srgb,var(--blue) 12%,var(--card))" stroke="var(--blue)" stroke-width="1.5"/>
    <text x="417" y="47" text-anchor="middle" class="b">Entra ID (облако)</text>
    <text x="417" y="66" text-anchor="middle" class="s">OAuth · OIDC · SAML</text>
    <text x="417" y="83" text-anchor="middle" class="g">MFA + Conditional Access</text>
    <text x="417" y="100" text-anchor="middle" class="s">+ 2 break-glass + Intune</text>

    <line x1="504" y1="67" x2="524" y2="67" stroke="var(--ok)" stroke-width="2"/>

    <rect x="524" y="24" width="148" height="86" rx="10" fill="color-mix(in srgb,var(--ok) 12%,var(--card))" stroke="var(--ok)" stroke-width="1.5"/>
    <text x="598" y="47" text-anchor="middle" class="g">Microsoft 365</text>
    <text x="598" y="66" text-anchor="middle" class="s">Exchange Online</text>
    <text x="598" y="83" text-anchor="middle" class="s">Teams · SharePoint</text>
    <text x="598" y="100" text-anchor="middle" class="s">OneDrive · SaaS</text>

    <text x="340" y="140" text-anchor="middle" class="s">При рискованном увольнении не жди 30 мин синхронизации: сразу блокируй в Entra ID и жми Revoke sessions!</text>
  </svg>`
},

ad_tiering: {
  cap: 'Модель уровней AD (Tiering): админ высшего уровня НИКОГДА не логинится на машину ниже',
  svg: `<svg viewBox="0 0 680 176" xmlns="http://www.w3.org/2000/svg">
    <rect x="16" y="12" width="474" height="44" rx="8" fill="color-mix(in srgb,var(--red) 12%,var(--card))" stroke="var(--red)" stroke-width="1.5"/>
    <text x="28" y="38" class="r">Tier 0 (Ядро)</text><text x="136" y="38" class="t">Контроллеры AD · Entra Connect · AD CS · Бэкапы · PAW</text>

    <rect x="16" y="66" width="474" height="44" rx="8" fill="color-mix(in srgb,var(--acc) 14%,var(--card))" stroke="var(--acc)" stroke-width="1.5"/>
    <text x="28" y="92" class="a">Tier 1 (Серверы)</text><text x="136" y="92" class="t">Файловые серверы · БД · Веб-серверы · Приложения</text>

    <rect x="16" y="120" width="474" height="44" rx="8" fill="color-mix(in srgb,var(--ok) 12%,var(--card))" stroke="var(--ok)" stroke-width="1.5"/>
    <text x="28" y="146" class="g">Tier 2 (ПК)</text><text x="136" y="146" class="t">Рабочие станции сотрудников · Ноутбуки · Поддержка</text>

    <rect x="506" y="12" width="158" height="152" rx="10" fill="var(--soft)" stroke="var(--red)" stroke-dasharray="4 3"/>
    <text x="585" y="48" text-anchor="middle" class="r">✕ ЗАПРЕЩЕНО</text>
    <text x="585" y="74" text-anchor="middle" class="t">Вход Tier 0 → Tier 2</text>
    <text x="585" y="98" text-anchor="middle" class="s">Иначе хэш админа</text>
    <text x="585" y="116" text-anchor="middle" class="s">останется в LSASS</text>
    <text x="585" y="134" text-anchor="middle" class="s">заражённого ПК!</text>
  </svg>`
},

purdue: {
  cap: 'Модель Purdue: жёсткое разделение офиса (IT) и завода (OT) через буферную DMZ 3.5',
  svg: `<svg viewBox="0 0 680 186" xmlns="http://www.w3.org/2000/svg">
    <rect x="16" y="8" width="648" height="32" rx="7" fill="color-mix(in srgb,var(--blue) 12%,var(--card))" stroke="var(--blue)"/>
    <text x="30" y="29" class="b">Уровни 4–5 · IT</text><text x="190" y="29" class="t">Корпоративная сеть офиса · Почта · ERP · Интернет</text>

    <rect x="16" y="48" width="648" height="34" rx="7" fill="color-mix(in srgb,var(--red) 14%,var(--card))" stroke="var(--red)" stroke-width="1.8"/>
    <text x="30" y="70" class="r">Уровень 3.5 · DMZ</text><text x="190" y="70" class="t">Граница IT/OT: бастион подрядчика · реплика historian · патчи</text>

    <rect x="16" y="90" width="648" height="28" rx="7" fill="var(--soft)" stroke="var(--line)"/>
    <text x="30" y="109" class="g">Уровень 3 · OT</text><text x="190" y="109" class="s">Операции площадки: historian, станция инженера</text>

    <rect x="16" y="124" width="648" height="26" rx="7" fill="var(--soft)" stroke="var(--line)"/>
    <text x="30" y="142" class="g">Уровни 1–2 · OT</text><text x="190" y="142" class="s">HMI / SCADA (экраны оператора) и PLC / API (контроллеры)</text>

    <rect x="16" y="156" width="648" height="24" rx="7" fill="color-mix(in srgb,var(--ok) 12%,var(--card))" stroke="var(--ok)"/>
    <text x="30" y="172" class="g">Уровень 0 · Физика</text><text x="190" y="172" class="s">Датчики, клапаны, моторы, измерительные приборы</text>
  </svg>`
}
};