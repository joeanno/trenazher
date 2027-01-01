/* Интерактивные кейсы-тикеты N2 (симулятор реальной диагностики на работе и собеседовании).
   Каждый кейс: id, tag (категория), mod (связанный модуль), title, ticket (жалоба пользователя),
   steps: [{ ask, opts: [правильный первым — перемешивается], out (вывод терминала/лога после шага), why }],
   takeaway (короткий вывод для собеседования FR/RU). */
globalThis.TC = [
{
  id: 'c01', tag: 'Сети · DHCP', mod: 2,
  title: 'У бухгалтера в понедельник нет интернета',
  ticket: 'Тикет GLPI #1042 (N2): «Включила компьютер утром — браузер не открывает ни один сайт, сетевые папки тоже не работают. Кабель воткнут, лампочка на розетке мигает зелёным».',
  steps: [
    {
      ask: 'Шаг 1 (Диагностика): какую команду запускаешь первой на ПК Windows, чтобы проверить сетевые параметры?',
      opts: [
        'ipconfig /all — смотрим IP, маску, шлюз, DNS и DHCP-сервер',
        'gpupdate /force — принудительно обновляем групповые политики',
        'Переустанавливаем браузер и чистим историю',
        'Меняем пароль пользователя в Active Directory'
      ],
      out: 'Carte Ethernet0 :\n   DHCP activé . . . . . . . . . . : Oui\n   Adresse IPv4 d\'autoconfiguration : 169.254.18.42\n   Masque de sous-réseau . . . . . : 255.255.0.0\n   Passerelle par défaut . . . . . : (пусто)',
      why: 'Всегда начинаем проверку с уровня IP (ipconfig /all). И мы сразу видим главную улику!'
    },
    {
      ask: 'Шаг 2 (Диагноз): о чём говорит адрес 169.254.18.42 и пустой шлюз?',
      opts: [
        'Это APIPA: компьютер не получил ответа от DHCP-сервера и назначил адрес сам себе',
        'Компьютер успешно получил публичный IP от провайдера',
        'Закончилась лицензия Microsoft 365',
        'На компьютере сломался жёсткий диск'
      ],
      out: 'Проверка на коммутаторе (show interfaces status / show running-config):\nPort Gi1/0/14 → VLAN 20 (Compta)\nНа шлюзе VLAN 20 забыта команда ip helper-address (DHCP relay), либо пул DHCP переполнен.',
      why: '169.254.0.0/16 = APIPA. Причины: порт в неверном VLAN, нет DHCP relay (ip helper-address), упал/заполнен DHCP-сервер или DHCP snooping заблокировал порт.'
    },
    {
      ask: 'Шаг 3 (Решение): после восстановления DHCP / ip helper-address какой командой на ПК сразу забираем новый IP?',
      opts: [
        'ipconfig /release && ipconfig /renew (и проверяем ping шлюза и DNS)',
        'format C: /q',
        'ipconfig /flushdns — этого достаточно для получения IP',
        'netdom query fsmo'
      ],
      out: 'ipconfig /renew → OK!\nIPv4 : 10.20.0.45 · Masque : 255.255.255.0 · Passerelle : 10.20.0.1\nping 10.20.0.1 → 1 ms · ping google.fr → OK',
      why: 'ipconfig /release + /renew запускает заново процесс DHCP DORA и мгновенно проверяет, что проблема ушла.'
    }
  ],
  takeaway: 'Как сказать на интервью (FR): «Si je vois une adresse APIPA en 169.254.x.x, je sais que le DHCP n’a pas répondu : je vérifie le VLAN du port, le relais DHCP (ip helper-address) et l’étendue DHCP, puis je fais un ipconfig /renew.»'
},
{
  id: 'c02', tag: 'Сети · DNS', mod: 3,
  title: 'Сайты не открываются, но ping 8.8.8.8 работает!',
  ticket: 'Тикет GLPI #1051: «Браузер пишет "DNS_PROBE_FINISHED_NXDOMAIN", корпоративный портал не открывается, но техник N1 проверил — ping 8.8.8.8 отвечает стабильно за 12 мс».',
  steps: [
    {
      ask: 'Шаг 1 (Диагностика): раз ping 8.8.8.8 проходит (L1–L3 работают!), какую команду запускаем следующей?',
      opts: [
        'nslookup intranet.labcorp.fr (и ipconfig /all, чтобы увидеть, какой DNS-сервер прописан)',
        'Меняем патч-корд на новый',
        'Перезагружаем коммутатор на этаже',
        'Запускаем дефрагментацию диска'
      ],
      out: 'nslookup intranet.labcorp.fr\nServeur : UnKnown\nAddress : 10.10.1.10\n*** Le délai d\'attente de la requête sur UnKnown a expiré (DNS request timed out).',
      why: 'Если ping по IP работает, а по имени нет — проблема на уровне разрешения имён (DNS, порт 53)!'
    },
    {
      ask: 'Шаг 2 (Диагноз): на DNS-сервере (контроллере AD 10.10.1.10) проверяем службу и порт. Что может быть причиной?',
      opts: [
        'Упала служба DNS Server на DC, либо файрвол блокирует UDP/TCP 53, либо на ПК прописан неверный DNS (например 8.8.8.8 вместо DC для внутренних имён)',
        'Закончились MAC-адреса в таблице коммутатора',
        'На ПК включён UAC',
        'Слишком маленький размер диска C:'
      ],
      out: 'На сервере DC1:\nGet-Service DNS → Stopped!\nStart-Service DNS → Running · Test-NetConnection 10.10.1.10 -Port 53 → TcpTestSucceeded: True',
      why: 'В домене AD все клиенты обязаны смотреть на внутренний DNS (контроллеры домена), а на самом DC должна работать служба DNS на порту 53.'
    },
    {
      ask: 'Шаг 3 (Решение): служба DNS запущена. Какой командой сбросить старый негативный кэш DNS на ПК пользователя?',
      opts: [
        'ipconfig /flushdns (и повторно проверить nslookup intranet.labcorp.fr)',
        'gpresult /h report.html',
        'arp -a',
        'netstat -an'
      ],
      out: 'Cache de résolution DNS vidé avec succès.\nnslookup intranet.labcorp.fr → 10.10.2.50 (OK!)',
      why: 'Windows кэширует даже неудачные DNS-ответы (negative caching) — ipconfig /flushdns очищает кэш мгновенно.'
    }
  ],
  takeaway: 'Как сказать на интервью (FR): «Si le ping vers 8.8.8.8 fonctionne mais pas les noms de domaine, la couche réseau L3 est bonne : le souci vient du DNS (service DNS, port 53 ou mauvais serveur DNS configuré).»'
},
{
  id: 'c03', tag: 'Сети · VLAN', mod: 4,
  title: 'Новый ПК в VLAN 20 не видит сервер в VLAN 10',
  ticket: 'Тикет GLPI #1063: «Подключили новую рабочую станцию на втором этаже (Switch 2) в VLAN 20. ПК получил правильный IP 10.20.0.15/24, пингует соседа в VLAN 20 на том же свитче, но не пингует даже свой шлюз 10.20.0.1 на Switch 1».',
  steps: [
    {
      ask: 'Шаг 1 (Диагностика): какую команду вводим на Switch 2 (Cisco IOS), чтобы проверить магистральный кабель к Switch 1?',
      opts: [
        'show interfaces trunk — проверяем, какие VLAN разрешены на trunk-порту',
        'show ip ospf neighbor — смотрим соседей OSPF',
        'ipconfig /all на Switch 2',
        'systemctl status network'
      ],
      out: 'Switch2# show interfaces trunk\nPort      Mode   Encapsulation  Status    Native vlan\nGi0/24    on     802.1q         trunking  1\n\nPort      Vlans allowed on trunk\nGi0/24    1,10,30',
      why: 'Сосед на том же свитче пингуется → access-порт в VLAN 20 настроен верно! Значит трафик теряется на межкабельном соединении (Trunk) между свитчами.'
    },
    {
      ask: 'Шаг 2 (Диагноз): посмотри на вывод show interfaces trunk. В чём конкретно ошибка?',
      opts: [
        'VLAN 20 отсутствует в списке разрешённых на trunk-порту Gi0/24 (разрешены только 1, 10, 30)',
        'На порту Gi0/24 не включён Wi-Fi',
        'Неправильная маска /24 на компьютере',
        'Упал сервер Active Directory'
      ],
      out: 'Кадры с тегом 802.1Q VLAN 20 отбрасываются на магистральном порту Gi0/24 и не доходят до шлюза (SVI Vlan20) на Switch 1!',
      why: 'Если на trunk стоит allowed-список и в него забыли добавить новый VLAN, трафик этого VLAN не пройдёт между свитчами.'
    },
    {
      ask: 'Шаг 3 (Решение): какую команду нужно добавить на trunk-порту Gi0/24 (с обеих сторон), чтобы ничего не сломать?',
      opts: [
        'switchport trunk allowed vlan add 20 (обязательно с ключевым словом ADD!)',
        'switchport trunk allowed vlan 20 (без add)',
        'switchport mode access',
        'shutdown'
      ],
      out: 'Switch2(config-if)# switchport trunk allowed vlan add 20\nping 10.20.0.1 → 1 ms · ping 10.10.0.50 (сервер VLAN 10) → 2 ms!',
      why: 'Критическая ловушка Cisco! Команда БЕЗ слова «add» перезаписывает весь список и мгновенно отрубает остальные VLAN (10 и 30)!'
    }
  ],
  takeaway: 'Как сказать на интервью (FR): «Je vérifie le port trunk avec show interfaces trunk et j’ajoute le VLAN manquant avec switchport trunk allowed vlan add 20, jamais sans le mot-clé add pour ne pas couper les autres VLAN.»'
},
{
  id: 'c04', tag: 'Windows · AD / NTFS', mod: 8,
  title: 'Сотрудница в нужной группе AD, но не может сохранить файл в общей папке',
  ticket: 'Тикет GLPI #1077: «Мари из бухгалтерии открывает папку \\\\SRV-FILE\\Factures, видит все PDF, но при попытке сохранить новый счёт получает "Accès refusé". В AD она состоит в группе GG_Compta».',
  steps: [
    {
      ask: 'Шаг 1 (Диагностика): пользовательница ЧИТАЕТ папку, но не может ЗАПИСАТЬ. Что проверяем на сервере \\\\SRV-FILE?',
      opts: [
        'Оба набора прав: разрешения общего доступа (Share / Partage) И права файловой системы (NTFS), плюс членство групп по AGDLP',
        'Скорость интернет-канала у провайдера',
        'Версию BIOS на ноутбуке Мари',
        'Таблицу маршрутизации OSPF'
      ],
      out: 'Свойства папки D:\\Partages\\Factures:\n- Права NTFS: DL_Factures_RW (внутри GG_Compta) → Modify (Чтение + Запись)\n- Права Share (Partage): Utilisateurs authentifiés → Lecture seule (Read)!',
      why: 'При сетевом доступе Windows ВСЕГДА проверяет пересечение Share Permissions и NTFS Permissions.'
    },
    {
      ask: 'Шаг 2 (Диагноз): почему Мари может только читать, если в NTFS ей выдано Modify?',
      opts: [
        'При доступе по сети сравниваются Share и NTFS, и всегда побеждает БОЛЕЕ СТРОГОЕ ограничение (Read на шаре режет Modify из NTFS)',
        'В Windows нельзя выдавать права через группы AGDLP',
        'Файлы PDF в Windows в принципе нельзя сохранять по сети',
        'Не включён DHCP на файловом сервере'
      ],
      out: 'Итоговые эффективные права по сети: min(Share=Read, NTFS=Modify) = Read Only!',
      why: 'Классическая ловушка Windows Server, которую спрашивают почти на каждом интервью N2 во Франции.'
    },
    {
      ask: 'Шаг 3 (Решение): как настраивают права на общую папку по лучшим практикам Microsoft?',
      opts: [
        'В Share ставят Modify (или Full Control) для Authenticated Users, а все тонкие ограничения по отделам задают в NTFS через группы AGDLP',
        'Дают Мари права Domain Admin, чтобы больше не было ошибок',
        'Включают Everyone = Full Control одновременно и в Share, и в NTFS',
        'Просят Мари сохранять бухгалтерские счета на личную флешку'
      ],
      out: 'Share: Authenticated Users = Modify · NTFS: DL_Factures_RW = Modify.\nМари сохранила файл в \\\\SRV-FILE\\Factures без ошибок!',
      why: 'Широкие Share + строгие NTFS по схеме AGDLP (User → Global → Domain Local → NTFS Permissions) = единая точка управления без сюрпризов.'
    }
  ],
  takeaway: 'Как сказать на интервью (FR): «En accès réseau, c’est toujours la permission la plus restrictive entre le partage et le NTFS qui s’applique. En pratique, on ouvre le partage aux utilisateurs authentifiés et on gère finement les droits en NTFS selon AGDLP.»'
},
{
  id: 'c05', tag: 'Windows · GPO', mod: 8,
  title: 'Новая GPO настроена, но на компьютерах не срабатывает',
  ticket: 'Тикет GLPI #1084: «Мы создали GPO "Secu_USB_Block" (в разделе Configuration ordinateur), привязали её к OU "Utilisateurs_Compta", сделали gpupdate /force на ПК — но флешки всё равно работают!».',
  steps: [
    {
      ask: 'Шаг 1 (Диагностика): какой командой на клиентском ПК проверяем, какие GPO реально применились?',
      opts: [
        'gpresult /r (или gpresult /h C:\\temp\\gpo.html для полного отчёта)',
        'ipconfig /displaydns',
        'ping dc01',
        'netsh wlan show profiles'
      ],
      out: 'gpresult /r (Paramètres de l\'ordinateur):\nObjets Stratégie de groupe appliqués :\n  Default Domain Policy\n(Политики Secu_USB_Block в списке применённых НЕТ!)',
      why: 'gpresult /r или /h сразу показывает и применённые, и отклонённые политики и почему они не сработали.'
    },
    {
      ask: 'Шаг 2 (Диагноз): почему GPO с настройками "Configuration ordinateur" не применилась к ПК, хотя привязана к OU "Utilisateurs_Compta"?',
      opts: [
        'Параметры Computer Configuration действуют ТОЛЬКО если GPO привязана к OU, в которой лежат объекты компьютеров (а не пользователей!)',
        'GPO работают только раз в месяц по вторникам',
        'GPO нельзя использовать на Windows 11',
        'На ПК забыли установить Python'
      ],
      out: 'Проверка в AD (dsa.msc):\n- ПК лежат в OU=Postes_Travail\n- GPO была привязана к OU=Utilisateurs_Compta (где нет ни одного объекта ПК!)',
      why: 'Это ошибка №1 у начинающих админов AD: Computer Configuration применяется к объектам-компьютерам, User Configuration — к объектам-пользователям.'
    },
    {
      ask: 'Шаг 3 (Решение): как правильно исправить привязку и проверить результат?',
      opts: [
        'Привязать GPO "Secu_USB_Block" к OU с компьютерами (OU=Postes_Travail), выполнить gpupdate /force (или перезагрузить ПК) и перепроверить gpresult /r',
        'Привязать GPO напрямую к группе безопасности GG_Compta',
        'Отключить файрвол на всех ПК',
        'Удалить Default Domain Policy'
      ],
      out: 'GPO привязана к OU=Postes_Travail → gpupdate /force → gpresult /r показывает Secu_USB_Block → USB-накопители заблокированы!',
      why: 'Помни: GPO привязывают к сайту, домену или OU (но НИКОГДА напрямую к группе — группы используются только для фильтрации безопасности внутри OU).'
    }
  ],
  takeaway: 'Как сказать на интервью (FR): «Je vérifie avec gpresult /r : une GPO en Configuration ordinateur ne s’applique que si elle est liée à l’OU contenant les objets ordinateurs, jamais sur une OU utilisateurs (sauf boucle de rappel / loopback).»'
},
{
  id: 'c06', tag: 'Windows · AD', mod: 29,
  title: 'Учётная запись сотрудника блокируется каждые 15 минут',
  ticket: 'Тикет GLPI #1092: «Пьер сменил пароль сегодня утром, и теперь его аккаунт в AD блокируется каждые 15 минут. Мы разблокируем его в AD, но через четверть часа он снова заблокирован!».',
  steps: [
    {
      ask: 'Шаг 1 (Диагностика): на каком контроллере домена и какой Event ID смотрим в журнале Security, чтобы найти виновное устройство?',
      opts: [
        'На контроллере с ролью PDC Emulator — ищем Event ID 4740 (блокировка учётки) и поле "Nom de l\'ordinateur appelant"',
        'На обычном принтере в коридоре — смотрим Event ID 100',
        'На роутере Cisco — команда show vlan',
        'На ПК Пьера — команда ipconfig /flushdns'
      ],
      out: 'DC01 (PDC Emulator) · Journal Sécurité · Event ID 4740:\nCompte verrouillé : p.martin\nNom de l\'ordinateur appelant (Caller Computer Name) : SRV-APP02',
      why: 'Все блокировки учёток AD всегда фиксируются на владельце роли FSMO PDC Emulator событием 4740 (проверить владельца: netdom query fsmo).'
    },
    {
      ask: 'Шаг 2 (Диагноз): Event ID 4740 указал на сервер SRV-APP02 (или мобильный телефон). Что чаще всего происходит после смены пароля?',
      opts: [
        'Там осталась отключённая сессия RDP, запланированная задача, сохранённый пароль в Диспетчере учётных данных или почта на телефоне со СТАРЫМ паролем, который бьётся в AD каждые 15 минут',
        'Хакер физически украл жёсткий диск из серверной',
        'В сети закончились IPv4-адреса',
        'Сломался кабель Ethernet на ПК Пьера'
      ],
      out: 'На SRV-APP02 (qwinsta / Task Manager): найдена забытая отключённая (Disconnected) RDP-сессия p.martin + старый сетевой диск со старым паролем!',
      why: '90% таких тикетов после смены пароля — забытая RDP-сессия, телефон с почтой или кэш в Windows Credential Manager.'
    },
    {
      ask: 'Шаг 3 (Решение): что делаем, чтобы закрыть инцидент раз и навсегда?',
      opts: [
        'Завершаем забытую сессию на SRV-APP02 (logoff), чистим старый пароль в Credential Manager / на телефоне и разблокируем учётку в AD',
        'Отключаем политику блокировки паролей для всего домена',
        'Удаляем учётку Пьера и создаём новую с нуля',
        'Меняем Пьеру пароль обратно на старый'
      ],
      out: 'Сессия закрыта, учётная запись разблокирована, за 2 часа — 0 событий 4740. Тикет закрыт!',
      why: 'Отключать политику блокировки нельзя (откроет brute force), а найти точный источник через 4740 на PDC занимает 2 минуты.'
    }
  ],
  takeaway: 'Как сказать на интервью (FR): «Pour un compte qui se verrouille en boucle, je cherche l’Event ID 4740 sur le contrôleur de domaine qui porte le rôle FSMO PDC Emulator afin d’identifier la machine source (session RDP déconnectée, mobile ou gestionnaire d’identifiants).»'
},
{
  id: 'c07', tag: 'CV · ENVEA / Windows', mod: 31,
  title: 'Кейс из твоего CV: программа не запускается под обычным пользователем',
  ticket: 'Сценарий из твоего CV (ENVEA): «Перевели промышленный ПК Windows 11 IoT на обычного пользователя с UAC (контекст NIS2). Коллеги уверены, что не хватает системной привилегии Windows — но одна из 5 программ падает с ошибкой доступа».',
  steps: [
    {
      ask: 'Шаг 1 (Диагностика): как ты проверяешь гипотезу и ищешь настоящую причину блокировки?',
      opts: [
        'Проверяю гипотезу о привилегии тестом на живой машине (опровергаю!), затем запускаю Process Monitor (Procmon) и проверяю manifest .exe и обращения к системе',
        'Сразу возвращаю оператору права локального администратора',
        'Выдаю группе Everyone права Full Control на весь диск C:',
        'Отключаю UAC и перезагружаю компьютер'
      ],
      out: 'Process Monitor + анализ манифеста:\n1) Console.exe содержит <requestedExecutionLevel level="requireAdministrator" />\n2) LibService.dll вызывает OpenSCManager(..., SC_MANAGER_ALL_ACCESS) → ACCESS DENIED!',
      why: 'Реальный тест и Process Monitor показывают факты вместо догадок — именно это так ценится на интервью.'
    },
    {
      ask: 'Шаг 2 (Диагноз): почему выдача системной привилегии пользователю не помогла бы?',
      opts: [
        'Потому что сама программа в манифесте принудительно требовала админа, а библиотека просила полные права (ALL_ACCESS) на Service Control Manager вместо обычного чтения',
        'Потому что Windows 11 IoT вообще не поддерживает обычных пользователей',
        'Потому что на ПК не был настроен DNS',
        'Потому что файл был заражён вирусом-шифровальщиком'
      ],
      out: 'Обсуждение с разработчиком: меняем manifest на asInvoker и права OpenSCManager на минимально нужные (только чтение статуса).',
      why: 'Чёткое разделение зон ответственности: админ доказал точную причину в бинарнике, разработчик выпустил исправленные файлы.'
    },
    {
      ask: 'Шаг 3 (Решение и закрепление): разработчик отдал исправленные бинарники. Какие финальные шаги закрывают задачу по NIS2?',
      opts: [
        'Провести приёмку (recette 20/20 сценариев под обычным юзером), заблокировать изменение .exe/.dll через ACL NTFS (616 → 0) и автоматизировать настройку идемпотентными скриптами PowerShell',
        'Просто скопировать файлы и больше ничего не проверять',
        'Отключить файрвол Windows, чтобы программа не тормозила',
        'Раздать операторам пароль локального админа на бумажке'
      ],
      out: 'Recette : 20/20 tests OK · Exécutables modifiables : 616 → 0 · 5/5 applications tournent sans droits admin!',
      why: 'Это твоя коронная история из CV — спокойная, доказательная, с конкретными цифрами.'
    }
  ],
  takeaway: 'Как сказать на интервью (FR): «J’ai testé et réfuté l’hypothèse initiale, puis identifié via Process Monitor et les manifestes les deux vraies causes (requireAdministrator et OpenSCManager ALL_ACCESS). Corrigé avec le dev et validé par une recette 20/20.»'
},
{
  id: 'c08', tag: 'CV · PowerShell / RDP', mod: 31,
  title: 'Кейс из твоего CV: скрипт PowerShell пишет «RDP уже открыт», но подключения нет',
  ticket: 'Сценарий из твоего CV (ENVEA): «Скрипт настройки файрвола для RDP (TCP 3389) отрабатывает зелёным и пишет "Règle déjà active", но после перезагрузки удалённо подключиться к ПК невозможно».',
  steps: [
    {
      ask: 'Шаг 1 (Диагностика): как проверяем реальную доступность порта 3389 и состояние правила файрвола?',
      opts: [
        'Test-NetConnection <IP> -Port 3389 с другой машины + Get-NetFirewallRule -DisplayGroup "*Bureau*" | Select Name, Enabled',
        'Открываем Word и проверяем шрифты',
        'Меняем IP-адрес сервера на 127.0.0.1',
        'Удаляем PowerShell с компьютера'
      ],
      out: 'Test-NetConnection -Port 3389 → TcpTestSucceeded : False!\nGet-NetFirewallRule → Enabled : False (тип объекта: Microsoft.PowerShell.Cmdletization.GeneratedTypes.NetSecurity.Enabled — ENUM!)',
      why: 'Никогда не верь только зелёному сообщению своего скрипта — проверяй реальный сетевой результат после перезагрузки!'
    },
    {
      ask: 'Шаг 2 (Диагноз): почему условие if ($rule.Enabled) в PowerShell срабатывало как True, даже когда правило было False?',
      opts: [
        'Свойство Enabled — это перечисление (enum: True=1, False=2), а не булево значение: ненулевое значение (2) при проверке if ($rule.Enabled) приводится к ИСТИНЕ!',
        'PowerShell вообще не умеет работать с файрволом Windows',
        'Порт 3389 используется для DNS, а не для RDP',
        'Файрвол Windows всегда сам отключает RDP после перезагрузки'
      ],
      out: '[bool]([int]$rule.Enabled) == True даже при Enabled = False (значение 2)!\nНужно явное сравнение: $rule.Enabled -eq "True"',
      why: 'Классическая тонкость PowerShell: явное сравнение с "True" избавляет от ложных срабатываний на enum.'
    },
    {
      ask: 'Шаг 3 (Решение): ты исправил ошибку в этом месте. Какой профессиональный шаг делаешь сразу после?',
      opts: [
        'Ищу ту же ошибку по всем 19 скриптам (нахожу ещё 4 места!) и ввожу правило: всегда тестировать ОБА состояния — включено и выключено',
        'Молча закрываю тикет и надеюсь, что больше не сломается',
        'Полностью отключаю файрвол Windows во всех 19 скриптах',
        'Переписываю все скрипты на HTML'
      ],
      out: 'Исправлено в 5 местах · автотесты на оба состояния (Enabled/Disabled) проходят · порт 3389 открывается предсказуемо!',
      why: 'На вопросе интервью «Расскажите о своей ошибке» эта история даёт 10 из 10: зрелый разбор, поиск системной причины и профилактика.'
    }
  ],
  takeaway: 'Как сказать на интервью (FR): «La propriété Enabled était une énumération et non un booléen. Je l’ai découvert en testant réellement le port 3389 après redémarrage, j’ai corrigé 5 occurrences et je teste désormais toujours les deux états.»'
},
{
  id: 'c09', tag: 'CV · Sysprep / Clonezilla', mod: 31,
  title: 'Клонированные ПК вылетают из домена AD',
  ticket: 'Тикет GLPI #1108: «Техник скопировал настроенный Windows 11 через Clonezilla на 4 новых компьютера и ввёл их в домен. Теперь они по очереди теряют доверительные отношения с доменом и ломают WSUS».',
  steps: [
    {
      ask: 'Шаг 1 (Диагноз): что именно забыли сделать перед снятием эталонного образа через Clonezilla?',
      opts: [
        'Забыли прогнать Sysprep (/generalize /oobe): у всех 4 клонов остался одинаковый идентификатор машины (SID) и идентификатор WSUS!',
        'Забыли поменять обои рабочего стола',
        'Забыли отключить клавиатуру перед клонированием',
        'Нужно было копировать Windows через обычный Ctrl+C / Ctrl+V'
      ],
      out: 'Проверка (whoami /user или PsGetSid): у PC-01, PC-02, PC-03 и PC-04 абсолютно ИДЕНТИЧНЫЙ Machine SID!',
      why: 'Sysprep обезличивает эталонную систему перед клонированием, чтобы каждый развёрнутый ПК сгенерировал свой уникальный SID.'
    },
    {
      ask: 'Шаг 2 (Решение): какой правильный порядок создания эталонного образа (как в твоём CV: 17 минут на ПК)?',
      opts: [
        '1) Настроить эталонный ПК → 2) Запустить Sysprep (/generalize /oobe /shutdown) → 3) Снять образ через Clonezilla ДО следующего включения Windows → 4) Разворачивать клоны',
        '1) Ввести ПК в домен → 2) Снять образ Clonezilla → 3) Не запускать Sysprep никогда',
        '1) Раздать всем ПК одинаковый статический IP → 2) Подключить к свитчу',
        '1) Удалить системную папку C:\\Windows\\System32'
      ],
      out: 'Эталонный образ переснят после Sysprep → каждый новый клон проходит OOBE, получает уникальный SID и готов за 17 минут!',
      why: 'Важная деталь: образ снимают строго ПОСЛЕ завершения работы от Sysprep (/shutdown), до того как Windows успеет загрузиться снова.'
    }
  ],
  takeaway: 'Как сказать на интервью (FR): «Avant de capturer une image de référence avec Clonezilla, il faut impérativement passer Sysprep (/generalize /oobe /shutdown) pour réinitialiser le SID et éviter tout conflit dans Active Directory.»'
},
{
  id: 'c10', tag: 'Linux · Диск', mod: 9,
  title: 'Загадка Linux: df говорит «диск полон 100%», а du показывает 42%',
  ticket: 'Тикет GLPI #1115: «На сервере Linux приложение перестало писать данные ("No space left on device"). Дежурный админ удалил огромный старый лог 25 ГБ через rm, но место не освободилось!».',
  steps: [
    {
      ask: 'Шаг 1 (Диагностика): df -h показывает 100%, а du -sh /* всего 42%. Какой командой найти «призрачный» файл?',
      opts: [
        'lsof +L1 (или lsof | grep deleted) — ищем удалённые файлы, которые всё ещё держит открытыми запущенный процесс',
        'rm -rf / — очистить весь сервер целиком',
        'chmod 777 /var/log',
        'ip a'
      ],
      out: 'root@web01:~# lsof +L1\nCOMMAND   PID   USER   FD   TYPE   SIZE/OFF  NLINK  NAME\nnginx    1482   root    4w   REG   26843545600    0  /var/log/nginx/access.log (deleted)',
      why: 'В Linux удаление файла (rm) убирает имя из каталога, но диск освобождается только когда ПОСЛЕДНИЙ процесс закроет этот файл!'
    },
    {
      ask: 'Шаг 2 (Решение): нашли процесс nginx (PID 1482), который держит удалённый лог на 25 ГБ. Как правильно освободить место?',
      opts: [
        'Корректно перезагрузить/перезапустить службу (systemctl reload nginx или systemctl restart nginx) и настроить logrotate на будущее',
        'Просто подождать 3 дня — место вернётся само',
        'Выдернуть кабель питания сервера из розетки',
        'Увеличить права доступа на /var/log через chmod 777'
      ],
      out: 'systemctl reload nginx → OK!\ndf -h / → Использовано 42% (25 ГБ мгновенно освободились!).',
      why: 'Эта задача — классика собеседований по Linux во Франции. Ответ «lsof +L1 + перезапуск процесса + logrotate» сразу показывает реальный опыт.'
    }
  ],
  takeaway: 'Как сказать на интервью (FR): «Si df montre 100 % mais du beaucoup moins, un fichier supprimé est encore ouvert par un processus : je le repère avec lsof +L1 et je recharge ou redémarre le service concerné, puis je vérifie logrotate.»'
},
{
  id: 'c11', tag: 'Linux · Сервис', mod: 9,
  title: 'Веб-сервис на Linux перестал отвечать по HTTPS (443)',
  ticket: 'Тикет GLPI #1122: «После правки конфигурации коллегой внутренний веб-портал на Ubuntu не открывается. Браузер пишет ERR_CONNECTION_REFUSED».',
  steps: [
    {
      ask: 'Шаг 1 (Диагностика): какие 2 команды сразу показывают, слушает ли сервер порт 443 и жива ли служба nginx?',
      opts: [
        'ss -tulpn (слушающие порты) и systemctl status nginx (статус службы)',
        'df -h и free -m',
        'apt update и reboot',
        'gpresult /r и ipconfig /all'
      ],
      out: 'ss -tulpn | grep 443 → (пусто! Никто не слушает 443)\nsystemctl status nginx → Active: failed (Result: exit-code)',
      why: 'ERR_CONNECTION_REFUSED (TCP RST) значит, что сервер доступен по сети, но на порту 443 никто не слушает!'
    },
    {
      ask: 'Шаг 2 (Диагностика логов): служба nginx в статусе failed. Как увидеть точную причину падения?',
      opts: [
        'journalctl -u nginx -xe (и nginx -t для проверки синтаксиса конфига)',
        'cat /etc/passwd',
        'ping 127.0.0.1',
        'ssh-keygen -t ed25519'
      ],
      out: 'nginx -t:\nnginx: [emerg] unexpected "}" in /etc/nginx/sites-enabled/portal.conf:24\nnginx: configuration file /etc/nginx/nginx.conf test failed',
      why: 'nginx -t проверяет конфигурацию ДО перезапуска (золотое правило: всегда прогоняй nginx -t перед reload!).'
    },
    {
      ask: 'Шаг 3 (Решение): поправили пропущенную точку с запятой на строке 23. Как безопасно вернуть портал в строй?',
      opts: [
        'Проверить nginx -t (syntax is ok) → systemctl start nginx → убедиться через ss -tulpn и curl -I https://localhost',
        'Отключить файрвол ufw и оставить nginx выключенным',
        'Запустить nginx от имени root с флагом --ignore-errors',
        'Переустановить Ubuntu с нуля'
      ],
      out: 'nginx -t → syntax is ok · systemctl start nginx → active (running)\nss -tulpn → LISTEN 0.0.0.0:443 (nginx) · Портал работает!',
      why: 'Чёткая последовательность Linux: ss -tulpn → systemctl status → journalctl -u / nginx -t → старт → проверка.'
    }
  ],
  takeaway: 'Как сказать на интервью (FR): «Sur ERR_CONNECTION_REFUSED, je vérifie les ports en écoute avec ss -tulpn, l’état du service avec systemctl status et les erreurs avec journalctl -u et nginx -t avant de redémarrer.»'
},
{
  id: 'c12', tag: 'M365 · Инцидент AiTM', mod: 22,
  title: 'Сотрудник ввёл пароль и код MFA на фишинговом сайте M365!',
  ticket: 'Тикет GLPI #1130 (P1 · Безопасность): «Финансовый директор только что позвонил: перешёл по ссылке "Document SharePoint", ввёл пароль Microsoft 365 и подтвердил код MFA — и понял, что это был фишинг!».',
  steps: [
    {
      ask: 'Шаг 1 (Немедленное сдерживание): злоумышленник через прокси AiTM мог украсть готовый сессионный токен. Что делаем в ПЕРВЫЕ 60 секунд в Entra ID?',
      opts: [
        'Жмём «Revoke sessions» (отозвать все активные сессии/токены) И сбрасываем пароль пользователя',
        'Просто меняем пароль — активные сессии сами закроются через неделю',
        'Удаляем почтовый ящик директора вместе со всеми письмами',
        'Просим директора перезагрузить ноутбук — этого хватит'
      ],
      out: 'Entra ID → Utilisateurs → Révoquer les sessions + Réinitialiser le mot de passe → OK! Все украденные cookie-токены мгновенно аннулированы.',
      why: 'Главная ловушка современного фишинга (AiTM): одной смены пароля НЕДОСТАТОЧНО — украденный токен продолжает жить до Revoke sessions!'
    },
    {
      ask: 'Шаг 2 (Поиск закрепления): что злоумышленник почти всегда успевает незаметно добавить за первые 2 минуты после входа?',
      opts: [
        'Свой номер/приложение в методах MFA, скрытое правило пересылки/удаления в Exchange (Get-InboxRule) и вредоносное OAuth-приложение',
        'Новые обои рабочего стола и шрифт Comic Sans',
        'Запись в локальном файле /etc/hosts роутера',
        'Обновление драйвера принтера'
      ],
      out: 'Exchange PowerShell: Get-InboxRule -Mailbox dir.fin@labcorp.fr\nНайдено скрытое правило "." → перемещать все письма со словом "virement" в папку Flux RSS + автопересылка на внешний ящик!',
      why: 'Хакеры ставят правило почты, чтобы перехватывать переписку о платежах и скрывать ответы от самой жертвы.'
    },
    {
      ask: 'Шаг 3 (Зачистка и расследование): какие финальные действия выполняем?',
      opts: [
        'Удаляем чужие правила почты, лишние методы MFA и подозрительные OAuth-приложения; проверяем Sign-in logs Entra ID и Unified Audit Log, чтобы понять, какие письма/файлы были прочитаны',
        'Закрываем тикет, ничего не записывая в отчёт',
        'Отключаем MFA у всех сотрудников, раз её всё равно обошли',
        'Отправляем гневное письмо на адрес хакера'
      ],
      out: 'Правило удалено, MFA перерегистрирован (на FIDO2/Authenticator с number matching), аудит-логи сохранены для отчёта RSSI/CNIL.',
      why: 'А на будущее: от AiTM защищают фишинг-устойчивый MFA (FIDO2 / passkey / Windows Hello) и запрет внешней автопересылки почты.'
    }
  ],
  takeaway: 'Как сказать на интервью (FR): «Après un phishing AiTM sur M365, changer le mot de passe ne suffit pas : je révoque immédiatement les sessions, puis je vérifie les méthodes MFA, les règles de boîte de réception (Get-InboxRule), les applis OAuth et les journaux d’audit.»'
},
{
  id: 'c13', tag: 'M365 · Гибрид AD', mod: 22,
  title: 'Уволенный сотрудник всё ещё читает рабочую почту с телефона',
  ticket: 'Тикет GLPI #1138 (Срочно · RH): «Конфликтное увольнение. Техник N1 отключил учётку в локальном Active Directory 10 минут назад, но сотрудник только что отправил письмо из Outlook на смартфоне!».',
  steps: [
    {
      ask: 'Шаг 1 (Диагноз): почему отключения в локальном AD не хватило мгновенно?',
      opts: [
        'Entra Connect синхронизирует изменения раз в 30 минут, а уже выданные облачные токены продолжают действовать до отзыва сессий',
        'Microsoft 365 вообще не связан с локальным Active Directory',
        'Outlook на iPhone умеет отправлять письма вообще без интернета',
        'Нужно было выключить компьютер бухгалтера'
      ],
      out: 'Проверка Entra ID: Sign-in status всё ещё "Enabled" (следующая дельта-синхронизация Entra Connect только через 22 минуты), активный токен Outlook Mobile жив!',
      why: 'Классический вопрос по гибридному M365: дельта-синхронизация = 30 минут + жизнь refresh/access токенов.'
    },
    {
      ask: 'Шаг 2 (Решение): что делаем НЕМЕДЛЕННО для блокировки доступа?',
      opts: [
        'Прямо в Entra ID: Block sign-in + Revoke sessions (плюс при необходимости принудительная синхронизация Start-ADSyncSyncCycle -PolicyType Delta и очистка рабочих данных в Intune MAM/MDM)',
        'Ждём до завтра утра, когда синхронизация сама пройдёт',
        'Удаляем сервер Entra Connect',
        'Выключаем интернет во всём офисе'
      ],
      out: 'Entra ID → Connexion bloquée + Sessions révoquées + Intune selective wipe → доступ с телефона оборван за 15 секунд!',
      why: 'Для рискованного увольнения в гибриде всегда действуем сразу на ДВУХ уровнях: локальный AD + облако Entra ID (Block + Revoke).'
    }
  ],
  takeaway: 'Как сказать на интервью (FR): «En hybride, Entra Connect synchronise toutes les 30 minutes et les jetons restent valides : lors d’un départ sensible, je bloque immédiatement la connexion et je révoque les sessions directement dans Entra ID.»'
},
{
  id: 'c14', tag: 'Сети · VPN / MTU', mod: 1,
  title: 'Через VPN ping работает, а большие сайты и файлы зависают',
  ticket: 'Тикет GLPI #1145: «Удалённые сотрудники через VPN IPsec жалуются: маленькие текстовые запросы и ping проходят отлично, а крупные веб-страницы, HTTPS и скачивание файлов намертво зависают».',
  steps: [
    {
      ask: 'Шаг 1 (Диагностика): какой командой в Windows проверяем максимальный размер пакета без фрагментации (PMTUD)?',
      opts: [
        'ping -f -l 1472 <IP> (и снижаем размер, например 1380, чтобы найти рабочий порог MTU в туннеле)',
        'ipconfig /release',
        'netdom query fsmo',
        'gpupdate /force'
      ],
      out: 'ping -f -l 1472 10.10.1.5 → Зависает (Request timed out — нет ответа ICMP Fragmentation Needed!)\nping -f -l 1350 10.10.1.5 → Ответ 18 мс (OK!)',
      why: 'Заголовки VPN IPsec «съедают» ~60–100 байт из стандартных 1500 байт MTU. Пакеты на 1500 байт не влезают в туннель!'
    },
    {
      ask: 'Шаг 2 (Диагноз и решение): почему ПК не узнал автоматически, что пакеты надо уменьшить, и как это чинят?',
      opts: [
        'На файрволе порезали служебный ICMP тип 3 код 4 («Fragmentation needed»), сломав PMTUD («чёрная дыра»). Решение: разрешить этот ICMP и/или настроить TCP MSS clamping (например, 1360) на туннеле VPN',
        'Нужно заблокировать вообще весь ICMP на всех роутерах',
        'Нужно увеличить MTU до 9000 на домашних роутерах сотрудников',
        'Проблема в нехватке оперативной памяти у ноутбуков'
      ],
      out: 'Разрешён ICMP type 3 code 4 + включён TCP MSS clamping (1360) на VPN-шлюзе → HTTPS и большие файлы полетели!',
      why: 'Вот почему на собеседовании всегда спрашивают «почему нельзя полностью запрещать ICMP на файрволе»!'
    }
  ],
  takeaway: 'Как сказать на интервью (FR): «Des petits paquets qui passent mais les gros qui bloquent sur un VPN, c’est un trou noir PMTUD : il faut autoriser l’ICMP Type 3 Code 4 (Fragmentation Needed) et ajuster le TCP MSS clamping.»'
},
{
  id: 'c15', tag: 'Почта · FOVI / DMARC', mod: 23,
  title: 'Срочное письмо «от директора» бухгалтеру на перевод 45 000 €',
  ticket: 'Тикет GLPI #1154: «Бухгалтер прислала скрин: пришло письмо от "Directeur Général <dg@labcorp.fr>" с темой "URGENT CONFIDENTIEL — virement fournisseur avant 16h". Спрашивает, настоящее ли письмо».',
  steps: [
    {
      ask: 'Шаг 1 (Диагностика): на что смотрим в служебных заголовках (en-têtes) письма, НЕ кликая по ссылкам?',
      opts: [
        'Строки Authentication-Results (spf/dkim/dmarc), поле Reply-To, Return-Path и цепочку Received (читается снизу вверх!)',
        'На цвет шрифта и логотип компании в подписи',
        'Открываем вложение .zip на своём рабочем ПК, чтобы посмотреть, что внутри',
        'Отвечаем на письмо вопросом «Вы точно наш директор?»'
      ],
      out: 'From: "Directeur" <dg@labcorp.fr>\nReply-To: directeur.labcorp.urgent@gmail.com  <-- УЛИКА!\nAuthentication-Results: spf=fail; dkim=none; dmarc=fail (p=none)',
      why: 'Классическое мошенничество FOVI (fraude au président): подделали видимый From:, а ответы уводят на левый Reply-To (Gmail), пользуясь тем, что DMARC стоял на p=none!'
    },
    {
      ask: 'Шаг 2 (Решение): что отвечаем бухгалтеру и что меняем в инфраструктуре почты?',
      opts: [
        '1) Срочно остановить перевод (всегда подтверждать переводы звонком по официальному номеру — contre-appel), 2) удалить письмо из ящиков, 3) довести DMARC до p=quarantine → p=reject!',
        'Сказать, что раз From совпадает, значит письмо настоящее',
        'Отключить SPF и DKIM, чтобы не мешали почте',
        'Переслать письмо всем сотрудникам в компании'
      ],
      out: 'Перевод остановлен (45 000 € спасены!), письмо удалено, запущен план перехода DMARC на p=reject по отчётам rua=.',
      why: 'Во Франции про FOVI и связку SPF/DKIM/DMARC спрашивают постоянно — отличная связка техники и здравого смысла.'
    }
  ],
  takeaway: 'Как сказать на интервью (FR): «C’est une tentative de FOVI : j’analyse les en-têtes (Received de bas en haut, Reply-To, Authentication-Results SPF/DKIM/DMARC), je demande un contre-appel téléphonique et je durcis la politique DMARC vers p=reject.»'
},
{
  id: 'c16', tag: 'Сети · OSPF', mod: 5,
  title: 'Два роутера OSPF застряли в состоянии EXSTART',
  ticket: 'Тикет GLPI #1162: «Подключили новый роутер филиала R2 к центральному R1 по OSPF в Area 0. Они видят друг друга, но маршруты не передаются и соседство не доходит до FULL».',
  steps: [
    {
      ask: 'Шаг 1 (Диагностика): какую команду запускаем на Cisco IOS, чтобы увидеть состояние соседства OSPF?',
      opts: [
        'show ip ospf neighbor (а затем show interface для проверки параметров канала)',
        'show interfaces trunk',
        'gpresult /r',
        'lsof +L1'
      ],
      out: 'R1# show ip ospf neighbor\nNeighbor ID   Pri  State          Dead Time  Address     Interface\n2.2.2.2       1    EXSTART/DR     00:00:34   10.0.0.2    Gi0/1\n\nR1 Gi0/1 MTU = 1500 bytes · R2 Gi0/1 MTU = 1400 bytes!',
      why: 'Раз соседи прошли Init и 2-Way, значит Area ID, маска, таймеры Hello/Dead и аутентификация совпали — но обмен базами БД (DBD) застрял на ExStart!'
    },
    {
      ask: 'Шаг 2 (Решение): что почти всегда вызывает зависание OSPF именно в состоянии EXSTART/EXCHANGE и как это исправить?',
      opts: [
        'Несовпадение MTU на интерфейсах двух роутеров! Нужно выровнять MTU с обеих сторон (ip mtu 1500)',
        'Нужно сменить протокол OSPF на старый RIP',
        'Нужно выключить протокол STP на роутере',
        'Нужно сменить MAC-адрес сервера'
      ],
      out: 'R2(config-if)# ip mtu 1500\n%OSPF-5-ADJCHG: Neighbor 2.2.2.2 from LOADING to FULL, Loading Done!',
      why: 'Железное правило на все собеседования по Cisco/сетям: OSPF застрял в EXSTART = проверяй MTU!'
    }
  ],
  takeaway: 'Как сказать на интервью (FR): «Si deux routeurs OSPF restent bloqués en état EXSTART, c’est presque toujours une différence de MTU entre les deux interfaces : je vérifie avec show ip ospf neighbor et show interface, puis j’aligne le MTU.»'
}
];
