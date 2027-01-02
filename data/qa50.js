/* Топ-50 вопросов и коротких структурированных ответов на французском для собеседований AIS / Admin Sys / N2-N3.
   Покрывает 30 базовых вопросов Fiche + 20 критичных вопросов по CV (M365, VMware/Hyper-V, Veeam, RAID, ITIL, SPF/DKIM/DMARC, RH). */
globalThis.TQA50 = [
  // ================= 1. RÉSEAUX & PARE-FEU (10) =================
  {
    id: 'q01', cat: 'net', prio: 1,
    q: '1. Quelles sont les 7 couches du modèle OSI ? Où travaillent un switch, un routeur, un pare-feu et DNS ?',
    a: [
      '**Couche 1 (Physique)** : câbles RJ45, fibre optique, ondes Wi-Fi, signaux électriques (bits).',
      '**Couche 2 (Liaison)** : **Switch**, Ethernet, adresses **MAC**, VLAN, ARP (trames).',
      '**Couche 3 (Réseau)** : **Routeur**, adresses **IP**, routage (OSPF), ICMP (paquets).',
      '**Couche 4 (Transport)** : **TCP**, **UDP**, numéros de ports (segments).',
      '**Couche 5 (Session)** : ouverture, maintien et fermeture des sessions (ex. RPC, sessions VPN).',
      '**Couche 6 (Présentation)** : formatage, encodage et chiffrement des données (ex. TLS/SSL, UTF-8, JSON).',
      '**Couche 7 (Application)** : services réseau utilisés par les logiciels — **DNS**, HTTP/HTTPS, SSH, RDP, SMB.',
      '*Note* : un pare-feu nouvelle génération (NGFW, ex. Stormshield SNS) filtre de la couche 3 à la couche 7.'
    ],
    ru: 'Все 7 уровней: 1 Физический (кабель/биты) → 2 Канальный (Switch/MAC/VLAN/ARP) → 3 Сетевой (Роутер/IP/OSPF) → 4 Транспортный (TCP/UDP/порты) → 5 Сеансовый (сессии) → 6 Представления (TLS/кодировка) → 7 Прикладной (DNS/HTTPS/SSH/RDP). NGFW = L3–L7.',
    say: "Les 7 couches du modèle OSI sont : Couche 1 physique pour les câbles RJ45, la fibre et le Wi-Fi. Couche 2 liaison pour le switch, les adresses MAC, les VLAN et ARP. Couche 3 réseau pour le routeur, les adresses IP, OSPF et ICMP. Couche 4 transport pour TCP, UDP et les ports. Couche 5 session pour la gestion des sessions réseau. Couche 6 présentation pour l'encodage et le chiffrement comme TLS. Couche 7 application pour DNS, HTTP, HTTPS, SSH, RDP et SMB. Un pare-feu nouvelle génération comme Stormshield filtre de la couche 3 à la couche 7."
  },
  {
    id: 'q02', cat: 'net', prio: 1,
    q: '2. À quoi servent les VLAN et quelle est la différence entre un port Access et un port Trunk (802.1Q) ?',
    a: [
      'Les **VLAN** segmentent logiquement un même switch physique en plusieurs réseaux isolés pour améliorer la sécurité et limiter les domaines de broadcast.',
      '**Port Access** : appartient à un seul VLAN, utilisé pour connecter un équipement final (PC, imprimante). Le trafic n\'est pas tagué.',
      '**Port Trunk (802.1Q)** : relie deux équipements réseau (switch-switch ou switch-routeur) et transporte plusieurs VLAN sur un même lien en ajoutant une étiquette (tag) avec l\'ID du VLAN dans la trame.'
    ],
    ru: 'VLAN делит один свитч на изолированные сети; Access = 1 VLAN без тега (для ПК), Trunk 802.1Q = много VLAN с тегом (между свитчами/роутером).',
    say: "Les VLAN permettent de segmenter logiquement un même switch physique en plusieurs réseaux isolés pour la sécurité et pour limiter les domaines de broadcast. Un port Access appartient à un seul VLAN, sans tag, pour un poste ou une imprimante. Un port Trunk 802.1Q relie deux équipements réseau et transporte plusieurs VLAN sur le même câble en ajoutant un tag avec l'identifiant du VLAN."
  },
  {
    id: 'q03', cat: 'net', prio: 1,
    q: '3. Quelle est la différence entre une adresse MAC et une adresse IP, et à quoi sert ARP ?',
    a: [
      '**Adresse MAC** : identifiant physique unique gravé sur la carte réseau, utilisé uniquement dans le réseau local (couche 2).',
      '**Adresse IP** : adresse logique attribuée pour router les paquets entre différents réseaux (couche 3).',
      '**ARP (Address Resolution Protocol)** : permet de trouver l\'adresse MAC associée à une adresse IP sur le réseau local via une requête en broadcast (« Qui a cette IP ? »), suivie d\'une réponse en unicast.'
    ],
    ru: 'MAC — физический адрес внутри локалки (L2), IP — логический адрес для маршрутизации (L3), ARP находит MAC по известному IP.',
    say: "L'adresse MAC est un identifiant physique unique utilisé uniquement dans le réseau local en couche 2. L'adresse IP est une adresse logique utilisée pour router les paquets entre réseaux en couche 3. Le protocole ARP sert à trouver l'adresse MAC associée à une adresse IP locale grâce à une requête en broadcast suivie d'une réponse en unicast."
  },
  {
    id: 'q04', cat: 'net', prio: 1,
    q: '4. Comment fonctionne l\'attribution d\'une adresse IP par DHCP ?',
    a: [
      'Par le processus **DORA** (en 4 étapes) :',
      '**Discover** : le client envoie un broadcast pour chercher un serveur DHCP.',
      '**Offer** : le serveur propose une adresse IP disponible.',
      '**Request** : le client demande officiellement l\'adresse proposée.',
      '**Acknowledge (ACK)** : le serveur valide le bail (lease) et transmet les options (masque, passerelle, DNS).'
    ],
    ru: 'Запомни аббревиатуру DORA: Discover → Offer → Request → Acknowledge (выдаётся IP + маска + шлюз + DNS на срок аренды lease).',
    say: "Le DHCP fonctionne selon le processus DORA. Discover : le client envoie un broadcast pour trouver un serveur. Offer : le serveur propose une adresse IP. Request : le client demande officiellement cette adresse. Acknowledge : le serveur valide le bail et envoie le masque, la passerelle et les serveurs DNS."
  },
  {
    id: 'q05', cat: 'net', prio: 1,
    q: '5. Quels sont les principaux types d\'enregistrements DNS ?',
    a: [
      '**A** : associe un nom de domaine à une adresse IPv4 (**AAAA** pour IPv6).',
      '**CNAME** : alias d\'un nom de domaine vers un autre nom.',
      '**MX** : indique les serveurs de messagerie du domaine.',
      '**PTR** : résolution inverse (IP vers nom de domaine).',
      '**TXT** : informations texte utilisées notamment pour SPF, DKIM et DMARC.'
    ],
    ru: 'A/AAAA = имя→IPv4/IPv6, CNAME = псевдоним, MX = почтовый сервер, PTR = обратный IP→имя, TXT = SPF/DKIM/DMARC.',
    say: "Les principaux enregistrements DNS sont : A qui associe un nom à une adresse IPv4, et quadruple A pour IPv6 ; CNAME qui est un alias vers un autre nom ; MX pour les serveurs de messagerie ; PTR pour la résolution inverse IP vers nom ; et TXT utilisé notamment pour SPF, DKIM et DMARC."
  },
  {
    id: 'q06', cat: 'net', prio: 1,
    q: '6. Quelle est la différence entre TCP et UDP ? Cite quelques ports usuels.',
    a: [
      '**TCP** : orienté connexion, fiable (3-way handshake SYN / SYN-ACK / ACK, accusés de réception, réémission en cas de perte). Exemples : **SSH (22)**, **HTTP (80)**, **HTTPS (443)**, **SMB (445)**, **RDP (3389)**.',
      '**UDP** : sans connexion, rapide et léger, sans garantie de livraison. Exemples : **DNS (53)**, **DHCP (67/68)**, **NTP (123)**, **SNMP (161)**, **Syslog (514)**.'
    ],
    ru: 'TCP = с установлением соединения и гарантией доставки (22, 80, 443, 445, 3389); UDP = быстро без гарантий (53, 67/68, 123, 161, 514).',
    say: "TCP est orienté connexion et fiable grâce au 3-way handshake et à la réémission en cas de perte, comme pour SSH sur le port 22, HTTPS sur 443, SMB sur 445 et RDP sur 3389. UDP est sans connexion, plus rapide mais sans garantie de livraison, comme pour DNS sur 53, DHCP sur 67 et 68, NTP sur 123 et Syslog sur 514."
  },
  {
    id: 'q07', cat: 'net', prio: 1,
    q: '7. À quoi servent OSPF et HSRP sur un réseau Cisco ?',
    a: [
      '**OSPF** : protocole de routage dynamique interne (état de liens) qui calcule automatiquement le plus court chemin entre les routeurs et s\'adapte en cas de coupure d\'un lien.',
      '**HSRP** : protocole de redondance de passerelle par défaut. Deux routeurs partagent une IP virtuelle (VIP) : si le routeur actif tombe, le routeur de secours prend automatiquement le relais sans coupure.'
    ],
    ru: 'OSPF автоматически перестраивает маршруты при обрыве кабеля; HSRP даёт единый виртуальный шлюз (VIP) — если упал 1-й роутер, подхватит 2-й.',
    say: "OSPF est un protocole de routage dynamique interne qui calcule automatiquement le plus court chemin entre routeurs et s'adapte si un lien coupe. HSRP assure la redondance de la passerelle par défaut : deux routeurs partagent une IP virtuelle, et si le routeur actif tombe, le routeur de secours prend automatiquement le relais."
  },
  {
    id: 'q08', cat: 'net', prio: 1,
    q: '8. Quelle est la différence entre un VPN IPsec et un VPN SSL ? Pourquoi utiliser des certificats X.509 ?',
    a: [
      '**VPN IPsec** : utilisé principalement en **Site-to-Site** entre deux pare-feu (ex. Stormshield SNS) pour relier deux sites distants de manière transparente (couche 3).',
      '**VPN SSL (TLS)** : utilisé en **Client-to-Site** pour les télétravailleurs ; il passe sur le port **HTTPS (443)**, traverse facilement les pare-feu publics et s\'intègre bien avec la double authentification (2FA).',
      '**Certificats X.509** : plus sûrs qu\'une clé pré-partagée (PSK), ils garantissent l\'authentification forte via une PKI et peuvent être révoqués en cas de compromission.'
    ],
    ru: 'IPsec = офис-офис (L3), VPN SSL = удалёнщики через порт 443 + 2FA; сертификаты X.509 надёжнее PSK и отзываются через PKI.',
    say: "Le VPN IPsec est surtout utilisé en site-to-site entre deux pare-feu comme Stormshield pour relier deux sites en couche 3. Le VPN SSL sert au télétravail en client-to-site : il passe sur le port 443 et s'intègre facilement avec le MFA. Les certificats X.509 sont plus sûrs qu'une clé pré-partagée car ils reposent sur une PKI et peuvent être révoqués."
  },
  {
    id: 'q09', cat: 'net', prio: 2,
    q: '9. Quelle est la différence entre NAT et PAT (NAT Overload) ?',
    a: [
      '**NAT (Network Address Translation)** : traduit une adresse IP privée (RFC 1918 : `10.x`, `172.16-31.x`, `192.168.x`) en une adresse IP publique routable sur Internet.',
      '**PAT (Port Address Translation)** : permet à des dizaines ou centaines de postes internes de partager **une seule IP publique** en distinguant chaque connexion grâce à un **numéro de port source** unique.',
      '*Piège classique* : le NAT masque les IP internes, mais **ne remplace pas un pare-feu**.'
    ],
    ru: 'NAT переводит частный IP в публичный; PAT позволяет всему офису выходить через ОДИН публичный IP за счёт разных портов (и NAT ≠ файрвол).',
    say: "Le NAT traduit une adresse IP privée en adresse IP publique pour sortir sur Internet. Le PAT, ou NAT Overload, permet à tout un réseau interne de partager une seule IP publique en différenciant chaque flux par un numéro de port source. Attention, le NAT ne remplace pas un pare-feu."
  },
  {
    id: 'q10', cat: 'net', prio: 2,
    q: '10. Combien d\'hôtes utilisables dans un /24, un /26 et un /28 ? À quoi sert le masque de sous-réseau ?',
    a: [
      'Le masque sépare la partie **réseau** et la partie **hôte** d\'une adresse IP. Formule : `2^(32 - CIDR) - 2` (on retire l\'adresse réseau et l\'adresse de broadcast).',
      '**/24** (`255.255.255.0`) : `256 - 2` = **254 hôtes**.',
      '**/26** (`255.255.255.192`) : `64 - 2` = **62 hôtes**.',
      '**/28** (`255.255.255.240`) : `16 - 2` = **14 hôtes** (et **/30** = 2 hôtes pour un lien point-à-point).'
    ],
    ru: 'Формула: 2^(32-маска) − 2 (минус адрес сети и broadcast). /24 = 254, /26 = 62, /28 = 14, /30 = 2.',
    say: "Le masque sépare la partie réseau et la partie hôte, et le nombre d'hôtes utilisables vaut 2 puissance 32 moins le préfixe, moins 2 pour le réseau et le broadcast. Donc un slash 24 donne 254 hôtes, un slash 26 donne 62 hôtes, et un slash 28 donne 14 hôtes."
  },

  // ================= 2. WINDOWS SERVER, AD & GPO (9) =================
  {
    id: 'q11', cat: 'ad', prio: 1,
    q: '11. Explique les notions de Forêt, Domaine, OU et Contrôleur de Domaine (DC).',
    a: [
      '**Forêt** : niveau le plus haut, regroupe un ou plusieurs domaines partageant le même schéma Active Directory.',
      '**Domaine** : frontière logique de sécurité contenant les utilisateurs, ordinateurs, groupes et ressources.',
      '**OU (Unité d\'Organisation)** : conteneur hiérarchique permettant d\'organiser les objets pour **appliquer des GPO** et **déléguer l\'administration**.',
      '**DC (Contrôleur de Domaine)** : serveur hébergeant la base AD (`NTDS.dit`), gérant l\'authentification (Kerberos) et la distribution des GPO.'
    ],
    ru: 'Лес (общая схема) → Домен (граница безопасности) → OU (папка для GPO и делегирования) → DC (сервер, хранящий базу AD и раздающий GPO).',
    say: "La forêt est le plus haut niveau et regroupe des domaines partageant le même schéma AD. Le domaine est une frontière logique contenant les utilisateurs et machines. L'OU est un conteneur qui sert à appliquer des GPO et déléguer l'administration. Le contrôleur de domaine héberge la base AD et gère l'authentification Kerberos."
  },
  {
    id: 'q12', cat: 'ad', prio: 1,
    q: '12. Qu\'est-ce qu\'un RODC et quand l\'utiliser ?',
    a: [
      'Un **RODC (Read-Only Domain Controller)** est un contrôleur de domaine en lecture seule, déployé dans un site distant ou peu sécurisé physiquement (ex. agence, entrepôt).',
      'Il assure l\'authentification locale **sans stocker les mots de passe de tout le domaine** (uniquement ceux autorisés via la PRP) et sans permettre de modifier directement l\'annuaire.'
    ],
    ru: 'Контроллер домена только для чтения для удалённых офисов без охраны: нельзя изменить AD и нет всех паролей (особенно админов).',
    say: "Un RODC est un contrôleur de domaine en lecture seule déployé dans un site distant peu sécurisé physiquement. Il permet l'authentification locale sans stocker tous les mots de passe du domaine et sans autoriser de modifications directes dans l'annuaire."
  },
  {
    id: 'q13', cat: 'ad', prio: 1,
    q: '13. Comment s\'appliquent les GPO et quelles commandes utiliser pour les diagnostiquer ?',
    a: [
      '**Ordre d\'application (LSDOU)** : **L**ocal → **S**ite → **D**omaine → **OU** (en cas de conflit, c\'est la dernière appliquée qui gagne).',
      '**Configuration ordinateur** : au démarrage de la machine. **Configuration utilisateur** : à l\'ouverture de session.',
      '**Commandes** : `gpupdate /force` pour forcer la mise à jour, `gpresult /r` (ou `gpresult /h rapport.html`) pour vérifier les GPO réellement appliquées.'
    ],
    ru: 'Порядок LSDOU (последняя побеждает); ПК — при старте, Юзер — при логине; команды gpupdate /force и gpresult /r (или /h).',
    say: "Les GPO s'appliquent dans l'ordre L S D O U : Local, Site, Domaine, puis OU, la dernière appliquée l'emportant en cas de conflit. La configuration ordinateur s'applique au démarrage et la configuration utilisateur à l'ouverture de session. On utilise gpupdate slash force pour rafraîchir et gpresult slash r ou slash h pour diagnostiquer."
  },
  {
    id: 'q14', cat: 'ad', prio: 1,
    q: '14. Quelle est la différence entre les droits NTFS et les droits de partage (Share) ?',
    a: [
      '**Droits de partage (Share)** : s\'appliquent uniquement lors d\'un accès **réseau** et globalement sur le dossier partagé.',
      '**Droits NTFS** : s\'appliquent **en local comme en réseau**, avec une granularité fine (dossiers, sous-dossiers, fichiers).',
      '**En cas de conflit** : c\'est toujours le droit **le plus restrictif** qui s\'applique. Bonne pratique : mettre « Utilisateurs authentifiés : Modifier » en Share et gérer finement les droits en NTFS.'
    ],
    ru: 'Share действует только по сети, NTFS — везде и на каждый файл; при конфликте побеждает более строгое право (лучшая практика: гибко в Share, точно в NTFS).',
    say: "Les droits de partage s'appliquent uniquement via le réseau sur le dossier partagé, tandis que les droits NTFS s'appliquent en local et en réseau avec une granularité fine jusqu'au fichier. En cas de conflit, le droit le plus restrictif s'applique toujours. La bonne pratique est de laisser le partage large et de gérer finement les accès en NTFS."
  },
  {
    id: 'q15', cat: 'ad', prio: 1,
    q: '15. Pourquoi exécuter Sysprep avant de cloner un poste Windows (avec Clonezilla par exemple) ?',
    a: [
      '**Sysprep** généralise l\'image Windows en supprimant l\'identifiant unique de la machine (**SID**), le nom du poste et les pilotes spécifiques.',
      'Sans Sysprep, deux postes clonés intégrés au même domaine Active Directory (ou WSUS) provoqueraient des **conflits d\'identité** et des erreurs d\'authentification.',
      '*Ton exemple CV* : chez ENVEA, j\'ai préparé une image de référence Sysprep + Clonezilla déployable en **17 minutes**.'
    ],
    ru: 'Sysprep сбрасывает уникальный SID и имя ПК перед клонированием, иначе в домене AD и WSUS будут конфликты (пример ENVEA: 17 мин).',
    say: "Sysprep généralise l'image Windows en supprimant l'identifiant unique SID, le nom du poste et les pilotes spécifiques. Sans Sysprep, deux postes clonés dans le même domaine Active Directory créeraient des conflits d'identité. Chez ENVEA, cette méthode avec Clonezilla nous permettait de déployer un poste en 17 minutes."
  },
  {
    id: 'q16', cat: 'ad', prio: 1,
    q: '16. Explique la règle de sauvegarde 3-2-1, les types de sauvegardes et RPO / RTO.',
    a: [
      '**Règle 3-2-1 (et 3-2-1-1-0)** : **3** copies des données, sur **2** supports différents, dont **1** hors site (**+ 1 immuable/hors ligne**, **0** erreur aux tests de restauration).',
      '**Types** : **Complète** (tout), **Incrémentielle** (changements depuis la dernière sauvegarde quelle qu\'elle soit — rapide mais restauration plus longue), **Différentielle** (changements depuis la dernière complète).',
      '**RPO** : perte maximale de données acceptable (ex. 24h). **RTO** : durée maximale d\'interruption tolérée pour restaurer le service (ex. 2h).'
    ],
    ru: '3 копии, 2 носителя, 1 вне офиса (+1 неизменяемая, 0 ошибок тестов); RPO = сколько данных можно потерять, RTO = за сколько поднять сервис.',
    say: "La règle 3-2-1 consiste à garder 3 copies des données, sur 2 supports différents, dont 1 copie hors site, idéalement immuable contre les ransomwares et testée régulièrement. On distingue la sauvegarde complète, l'incrémentielle depuis la dernière sauvegarde, et la différentielle depuis la dernière complète. Le RPO est la perte de données maximale acceptable, et le RTO la durée maximale d'interruption tolérée."
  },
  {
    id: 'q17', cat: 'ad', prio: 1,
    q: '17. Quelles précautions prendre avant une migration de serveur (ex. Windows Server 2022) ?',
    a: [
      'Vérifier les **prérequis et compatibilités** des applications et bases de données (ex. Oracle 19c, pilotes).',
      'Réaliser une **sauvegarde complète testée** avant toute intervention.',
      'Monter un **banc de test / préproduction** (comme j\'ai fait chez ENVEA pour Windows Server 2022 / Oracle 19c).',
      'Documenter un **plan de retour arrière (rollback)** et planifier la bascule en dehors des heures ouvrées.'
    ],
    ru: 'Совместимость → проверенный бэкап → тестовый стенд (пример ENVEA Win2022/Oracle) → план отката (rollback) → окно в нерабочее время.',
    say: "Avant une migration serveur, je vérifie la compatibilité des applications et bases de données, je réalise une sauvegarde complète testée, je valide le scénario sur un banc de préproduction, je prépare un plan de retour arrière et je planifie la bascule hors heures ouvrées."
  },
  {
    id: 'q18', cat: 'ad', prio: 2,
    q: '18. Quelle est la différence entre Kerberos et NTLM ? Et entre LDAP et LDAPS ?',
    a: [
      '**Kerberos** (port **88**) : protocole d\'authentification par défaut d\'AD, basé sur des **tickets temporaires chiffrés** (TGT puis TGS) sans renvoyer le mot de passe sur le réseau. Exige une **heure synchronisée (NTP < 5 min)**.',
      '**NTLM** : ancien protocole challenge/réponse vulnérable (Pass-the-Hash, NTLM Relay) qu\'on limite au maximum.',
      '**LDAP (389)** interroge l\'annuaire AD en clair ; **LDAPS (636)** ajoute le chiffrement **TLS** (recommandé par l\'ANSSI).'
    ],
    ru: 'Kerberos (порт 88) — билеты TGT/TGS и строгий NTP (<5 мин); NTLM устарел и уязвим; LDAP (389) открытый, LDAPS (636) шифрованный.',
    say: "Kerberos sur le port 88 est le protocole d'authentification moderne d'Active Directory basé sur des tickets chiffrés, qui impose une synchronisation horaire NTP stricte. NTLM est plus ancien et vulnérable aux attaques par relais, on le désactive dès que possible. LDAP sur 389 interroge l'annuaire en clair, tandis que LDAPS sur 636 chiffre les échanges en TLS."
  },
  {
    id: 'q19', cat: 'ad', prio: 2,
    q: '19. Que sont les rôles FSMO et le modèle de Tiering dans Active Directory ?',
    a: [
      'Les **5 rôles FSMO** évitent les conflits de réplication multi-DC : 2 au niveau forêt (*Schéma*, *Nommage*) et 3 au niveau domaine (*RID*, **PDC Emulator** — heure NTP & mots de passe — et *Infrastructure*). Commande : `netdom query fsmo`.',
      '**Tiering AD (ANSSI)** : séparation stricte en 3 niveaux (**Tier 0** contrôleurs de domaine / PKI, **Tier 1** serveurs métiers, **Tier 2** postes clients). Un compte **Domain Admin (Tier 0) ne se connecte JAMAIS sur un poste utilisateur**.'
    ],
    ru: '5 ролей FSMO (проверка netdom query fsmo; PDC = пароли и время); Tiering = админ Tier 0 никогда не логинится на обычный ПК Tier 2.',
    say: "Les 5 rôles FSMO évitent les conflits entre contrôleurs de domaine, notamment le PDC Emulator qui gère l'heure et les mots de passe, vérifiable avec netdom query fsmo. Le modèle de Tiering sépare strictement l'administration en trois niveaux : un compte Domain Admin Tier 0 ne doit jamais ouvrir de session sur un poste utilisateur Tier 2."
  },

  // ================= 3. MICROSOFT 365 & ENTRA ID (4) =================
  {
    id: 'q20', cat: 'm365', prio: 1,
    q: '20. Quelle est la différence entre Active Directory (On-Premise) et Microsoft Entra ID (ex-Azure AD) ?',
    a: [
      '**Active Directory** : annuaire local basé sur **Kerberos, LDAP, OU et GPO**, idéal pour gérer les serveurs et postes du réseau d\'entreprise.',
      '**Entra ID** : annuaire **cloud** basé sur **HTTPS (OAuth 2.0, OIDC, SAML)** pour l\'accès à Microsoft 365 et aux applications SaaS — il n\'a **ni OU ni GPO**.',
      '**Architecture hybride** : **Microsoft Entra Connect** synchronise les identités locales vers le cloud pour offrir une authentification unique (SSO).'
    ],
    ru: 'Локальный AD = Kerberos/LDAP/OU/GPO; облачный Entra ID = OAuth/SAML/MFA для M365 и SaaS без OU и GPO; связывает их Entra Connect.',
    say: "Active Directory est un annuaire local basé sur Kerberos, LDAP, les OU et les GPO. Microsoft Entra ID est un annuaire cloud basé sur OAuth, SAML et HTTPS pour Microsoft 365 et les applications SaaS, sans OU ni GPO. En mode hybride, Entra Connect synchronise les identités entre les deux."
  },
  {
    id: 'q21', cat: 'm365', prio: 1,
    q: '21. À quoi servent le MFA et l\'Accès Conditionnel (Conditional Access) dans Microsoft 365 ?',
    a: [
      '**MFA (Authentification Multifacteur)** : bloque la grande majorité des compromissions de comptes en exigeant un second facteur (Microsoft Authenticator, clé FIDO2) en plus du mot de passe.',
      '**Accès Conditionnel** : moteur de règles « **SI condition ALORS contrôle** » (ex. bloquer les connexions hors d\'Europe, bloquer les protocoles anciens sans MFA, exiger un appareil conforme Intune pour accéder aux données sensibles).'
    ],
    ru: 'MFA — второй фактор входа; Conditional Access — умный фильтр «ЕСЛИ условие (страна/риск/устройство) → ТО требовать MFA или блокировать».',
    say: "Le MFA protège les comptes contre le vol de mot de passe grâce à un second facteur comme Authenticator. L'Accès Conditionnel ajoute des règles intelligentes de type si-alors : par exemple bloquer les connexions depuis des pays non autorisés ou exiger un poste conforme Intune avant d'autoriser l'accès."
  },
  {
    id: 'q22', cat: 'm365', prio: 2,
    q: '22. Quel est le rôle de Microsoft Intune dans un parc Microsoft 365 ?',
    a: [
      '**Microsoft Intune** est la solution cloud de **MDM/MAM** (gestion des postes Windows, macOS, iOS, Android) qui remplace progressivement les GPO pour les postes nomades.',
      'Il permet de déployer les applications, les profils de sécurité (BitLocker, pare-feu, mises à jour), de vérifier la **conformité** des appareils et d\'effacer les données à distance en cas de perte ou de vol.'
    ],
    ru: 'Intune = облачное управление ПК и смартфонами (MDM): раздаёт софт, политики BitLocker/безопасности, проверяет соответствие и стирает потерянный девайс.',
    say: "Microsoft Intune est l'outil cloud de gestion des terminaux, Windows et mobiles. Il remplace en partie les GPO pour les postes en télétravail : il déploie les applications, applique le chiffrement BitLocker, vérifie la conformité des appareils et permet l'effacement à distance en cas de vol."
  },
  {
    id: 'q23', cat: 'm365', prio: 1,
    q: '23. Un collaborateur quitte l\'entreprise (offboarding M365) : quelles étapes appliques-tu ?',
    a: [
      '**1.** Bloquer immédiatement la connexion dans **Entra ID** et **révoquer les sessions actives** (jetons MFA/OAuth).',
      '**2.** Convertir sa boîte aux lettres en **boîte aux lettres partagée (Shared Mailbox)** — gratuite sans licence (jusqu\'à 50 Go) — et donner accès à son manager si demandé.',
      '**3.** Retirer la **licence M365** pour la réattribuer, vérifier l\'absence de règles de transfert suspectes (`Get-InboxRule`) et récupérer/verrouiller son PC.'
    ],
    ru: '1) Блок входа + сброс сессий в Entra ID → 2) Конвертация ящика в Shared Mailbox (бесплатно без лицензии!) → 3) Снять лицензию, проверить пересылки и забрать ПК.',
    say: "Pour un départ dans Microsoft 365, je bloque immédiatement le compte dans Entra ID et je révoque toutes les sessions actives. Ensuite, je convertis sa boîte en boîte partagée pour conserver les mails sans payer de licence, je récupère la licence, et je m'assure que le poste matériel est restitué et verrouillé."
  },

  // ================= 4. VIRTUALISATION, STOCKAGE & VEEAM (4) =================
  {
    id: 'q24', cat: 'virt', prio: 1,
    q: '24. Explique l\'architecture VMware vSphere (ESXi, vCenter, vMotion, HA, DRS) et son équivalent Hyper-V.',
    a: [
      '**ESXi** : hyperviseur de **type 1** (bare-metal) installé directement sur le serveur physique. **vCenter** : console centrale qui pilote plusieurs hôtes ESXi.',
      '**vMotion** : déplace une VM allumée vers un autre hôte **sans coupure** (maintenance matérielle). **HA** : redémarre automatiquement les VM si un hôte tombe en panne. **DRS** : équilibre la charge CPU/RAM automatiquement.',
      '**Équivalent Microsoft Hyper-V** : rôle Hyper-V (type 1), disques **VHDX**, **Live Migration** (= vMotion) et Failover Clustering (= HA).'
    ],
    ru: 'ESXi = гипервизор 1-го типа, vCenter = пульт управления, vMotion/Live Migration = перенос VM без простоя, HA = автоперезапуск при падении хоста.',
    say: "Sous VMware vSphere, ESXi est l'hyperviseur de type 1 installé sur le serveur physique, et vCenter gère l'ensemble des hôtes. vMotion déplace une VM à chaud sans coupure, HA redémarre automatiquement les VM si un serveur tombe, et DRS équilibre la charge. Sous Hyper-V, l'équivalent de vMotion est Live Migration, avec des disques VHDX."
  },
  {
    id: 'q25', cat: 'virt', prio: 1,
    q: '25. Pourquoi un Snapshot VMware (ou Checkpoint Hyper-V) n\'est-il PAS une sauvegarde ?',
    a: [
      'Un snapshot ne crée pas une copie indépendante : il fige le disque d\'origine et écrit les modifications dans un **fichier delta** sur le **même datastore**.',
      'Si le stockage tombe ou subit un ransomware, le snapshot est perdu avec la VM. De plus, garder un snapshot longtemps (plus de 24–72h) **sature le disque et dégrade les performances**.',
      'Usage réel : filet de sécurité **temporaire** juste avant une mise à jour, puis **suppression dès validation**.'
    ],
    ru: 'Snapshot — это delta-файл на том же диске, а не независимая копия! Долго держать нельзя (тормоза + переполнение диска). Только временно перед апдейтом.',
    say: "Un snapshot n'est pas une sauvegarde car il reste dépendant du disque original sur le même stockage : si le datastore tombe ou est chiffré, tout est perdu. De plus, un snapshot conservé longtemps grossit et dégrade les performances. On l'utilise uniquement de façon temporaire avant une mise à jour, puis on le supprime."
  },
  {
    id: 'q26', cat: 'virt', prio: 1,
    q: '26. Quelles bonnes pratiques appliques-tu avec Veeam Backup & Replication ?',
    a: [
      '**Hors domaine AD** : le serveur Veeam ne doit **jamais être joint au domaine Active Directory** de production (sinon un ransomware Domain Admin chiffre aussi les sauvegardes).',
      '**Hardened Repository (Linux)** : dépôt de sauvegarde **immuable** que même un administrateur ne peut pas supprimer avant expiration.',
      '**Instant Recovery** : démarre une VM directement depuis le fichier de sauvegarde en quelques minutes pour tenir un **RTO très bas**, et **SureBackup** teste automatiquement la restaurabilité.'
    ],
    ru: 'Сервер Veeam НЕ в домене AD! Hardened Repo на Linux = неизменяемые бэкапы от шифровальщика; Instant Recovery = быстрый запуск VM за минуты.',
    say: "Avec Veeam, la règle numéro un est de garder le serveur de sauvegarde hors du domaine Active Directory de production. On utilise idéalement un Hardened Repository sous Linux pour rendre les copies immuables contre les ransomwares, Instant Recovery pour redémarrer une VM en quelques minutes, et des tests réguliers de restauration."
  },
  {
    id: 'q27', cat: 'virt', prio: 2,
    q: '27. Quelle est la différence entre RAID 1, RAID 5 et RAID 10 ? Et entre NAS et SAN ?',
    a: [
      '**RAID 1** (miroir, 2 disques min) : 50% utile, tolère 1 panne. **RAID 5** (parité, 3 disques min) : bon compromis capacité, tolère 1 panne mais reconstruction longue. **RAID 10** (miroir + striping, 4 disques min) : très rapide et fiable (idéal bases de données). *Le RAID assure la disponibilité, pas la sauvegarde !*',
      '**NAS** : stockage partagé en mode **fichiers** sur le réseau classique (SMB/NFS). **SAN** : stockage haute performance en mode **blocs** (iSCSI / Fibre Channel) dédié aux hyperviseurs et bases de données.'
    ],
    ru: 'RAID 1 = зеркало, RAID 5 = чётность (1 диск в минус), RAID 10 = скорость+надёжность (RAID ≠ бэкап!). NAS = файлы (SMB/NFS), SAN = блоки (iSCSI/FC).',
    say: "Le RAID 1 fait un miroir de deux disques, le RAID 5 utilise la parité sur au moins trois disques, et le RAID 10 combine miroir et striping pour les hautes performances. Le RAID protège contre une panne matérielle mais ne remplace jamais une sauvegarde. Un NAS partage des fichiers en SMB ou NFS, alors qu'un SAN fournit du stockage en mode blocs via iSCSI ou Fibre Channel."
  },

  // ================= 5. SÉCURITÉ, DURCISSEMENT & NIS2 (7) =================
  {
    id: 'q28', cat: 'sec', prio: 1,
    q: '28. Qu\'est-ce que le principe du moindre privilège et le rôle de l\'UAC ?',
    a: [
      'Chaque utilisateur ou service ne doit disposer que des **droits strictement nécessaires** à sa mission.',
      'Sous Windows, l\'**UAC (User Account Control)** empêche l\'exécution silencieuse de programmes avec des privilèges administrateur, limitant ainsi l\'impact d\'un malware ou d\'une erreur utilisateur.',
      '*Ton exemple CV* : chez ENVEA, j\'ai appliqué ce principe sur des PC industriels Windows 11 IoT — 5 applications sur 5 tournent en compte standard avec UAC activé.'
    ],
    ru: 'Давать только минимально нужные права; UAC не даёт программам молча запускаться с админом (сразу приводи пример ENVEA!).',
    say: "Le principe du moindre privilège consiste à n'accorder à chaque utilisateur ou service que les droits strictement nécessaires. Sous Windows, l'UAC empêche l'exécution silencieuse en administrateur. Chez ENVEA, je l'ai mis en place sur des PC industriels Windows 11 IoT, et les cinq applications tournent désormais en compte standard."
  },
  {
    id: 'q29', cat: 'sec', prio: 1,
    q: '29. Comment utilises-tu BloodHound lors d\'un audit Active Directory ?',
    a: [
      '**BloodHound** collecte les relations entre objets AD (groupes, sessions actives, ACL, délégations) via un collecteur (ex. SharpHound) et génère un **graphe des chemins d\'attaque** vers les comptes privilégiés (comme Domain Admins).',
      'Cela permet d\'identifier les chemins d\'escalade cachés et de **prioriser la remédiation** selon les recommandations de l\'ANSSI (comme dans mon projet d\'audit AD en formation).'
    ],
    ru: 'BloodHound строит граф связей AD и показывает скрытые пути от обычного юзера до Domain Admin, чтобы закрыть самые опасные дыры первыми.',
    say: "BloodHound collecte les relations entre les objets Active Directory — groupes, sessions, ACL et délégations — et génère un graphe des chemins d'attaque vers les comptes privilégiés comme Domain Admins. Cela permet de prioriser concrètement la remédiation selon les recommandations de l'ANSSI."
  },
  {
    id: 'q30', cat: 'sec', prio: 1,
    q: '30. Qu\'est-ce que la directive NIS2 ?',
    a: [
      'C\'est une **directive européenne de cybersécurité** qui impose aux entités essentielles et importantes — ainsi qu\'à leur **chaîne d\'approvisionnement (fournisseurs)** — des mesures strictes de gestion des risques, de durcissement, de contrôle d\'accès, de continuité d\'activité et de **notification rapide des incidents à l\'ANSSI** (24h / 72h).'
    ],
    ru: 'Директива ЕС о кибербезопасности для критических компаний И их поставщиков (supply chain): риски, харденинг, бэкапы, уведомление ANSSI за 24ч.',
    say: "NIS2 est une directive européenne de cybersécurité qui impose aux entités essentielles et importantes, ainsi qu'à leurs fournisseurs, des mesures strictes de gestion des risques, de sécurisation des systèmes, de contrôle d'accès et de notification des incidents à l'ANSSI sous 24 heures."
  },
  {
    id: 'q31', cat: 'sec', prio: 1,
    q: '31. Quelle est la différence entre WPA2 et WPA3, et à quoi sert 802.1X (RADIUS) ?',
    a: [
      '**WPA3** remplace le handshake vulnérable de WPA2 par le protocole **SAE**, qui empêche les attaques par force brute hors ligne et renforce le chiffrement individuel.',
      '**802.1X avec RADIUS** (NPS sous Windows) impose une **authentification nominative** sur le Wi-Fi ou les ports switch (identifiants AD ou certificat machine) au lieu d\'un mot de passe partagé unique.'
    ],
    ru: 'WPA3 (SAE) защищает от офлайн-перебора пароля; 802.1X + RADIUS = индивидуальный вход по логину AD/сертификату вместо одного общего пароля Wi-Fi.',
    say: "WPA3 remplace le handshake vulnérable de WPA2 par le protocole SAE qui bloque les attaques par force brute hors ligne. Le protocole 802.1X couplé à un serveur RADIUS permet une authentification nominative au Wi-Fi ou aux ports switch via Active Directory ou certificat, au lieu d'un mot de passe partagé unique."
  },
  {
    id: 'q32', cat: 'sec', prio: 2,
    q: '32. Comment gérer les mises à jour de sécurité (Patch Management) en production ?',
    a: [
      '**1. Veille** : suivre les bulletins de sécurité (**CERT-FR** / éditeurs) et prioriser les failles critiques (CVSS élevé / exploitées).',
      '**2. Pilote / Préprod** : déployer d\'abord sur un groupe pilote et vérifier l\'absence de régression.',
      '**3. Production** : sauvegarder avant, déployer en fenêtre de maintenance planifiée (WSUS / Intune / Ansible) avec plan de rollback.'
    ],
    ru: 'Веille CERT-FR → сначала на тестовую пилот-группу → бэкап + плановое окно в прод (WSUS/Intune/Ansible) + план отката.',
    say: "Pour le patch management, je suis les alertes du CERT-FR et des éditeurs, je déploie d'abord les correctifs sur un groupe pilote ou en préproduction pour vérifier l'absence de régression, puis je déploie en production sur une fenêtre de maintenance après sauvegarde."
  },
  {
    id: 'q33', cat: 'sec', prio: 1,
    q: '33. À quoi servent SPF, DKIM et DMARC pour la sécurité de la messagerie ?',
    a: [
      'Ce sont trois enregistrements DNS (TXT) complémentaires contre l\'**usurpation d\'identité (spoofing)** et le phishing :',
      '**SPF** : liste les serveurs autorisés à envoyer des e-mails pour notre domaine.',
      '**DKIM** : signe cryptographiquement chaque e-mail pour garantir son authenticité et son intégrité.',
      '**DMARC** : indique au serveur destinataire quoi faire si SPF/DKIM échouent (`none`, `quarantine`, `reject`) et envoie des rapports.'
    ],
    ru: 'Защита почты от подделки домена: SPF = список разрешённых серверов, DKIM = криптоподпись письма, DMARC = политика что делать с подделкой (reject/quarantine).',
    say: "SPF, DKIM et DMARC protègent contre l'usurpation de domaine mail. SPF liste les serveurs autorisés à envoyer pour notre domaine, DKIM signe cryptographiquement le message, et DMARC définit la politique en cas d'échec — mise en quarantaine ou rejet — avec des rapports."
  },
  {
    id: 'q34', cat: 'sec', prio: 1,
    q: '34. Un utilisateur appelle : ses fichiers sont chiffrés avec une demande de rançon (Ransomware). Quels sont tes 5 premiers réflexes ?',
    a: [
      '**1. Isoler immédiatement du réseau** : débrancher le câble RJ45 et couper le Wi-Fi (pour stopper la propagation vers les partages SMB et autres PC).',
      '**2. Ne PAS éteindre le poste** : on garde la RAM intacte pour l\'analyse forensique si besoin.',
      '**3. Alerter** : prévenir immédiatement le responsable IT / RSSI et vérifier l\'étendue (partages réseau, autres postes, sauvegardes).',
      '**4. Bloquer le compte** : désactiver le compte compromis dans AD / Entra ID et révoquer ses sessions.',
      '**5. Ne jamais payer** : analyser la porte d\'entrée, réinstaller le poste à neuf et restaurer depuis une **sauvegarde saine / immuable**.'
    ],
    ru: '1) Выдернуть сеть/Wi-Fi → 2) НЕ выключать ПК (RAM!) → 3) Алярм начальству/RSSI + проверить бэкапы → 4) Блок учётки → 5) Переустановка + чистый бэкап (не платить!).',
    say: "Face à un ransomware, mon premier réflexe est d'isoler immédiatement le poste du réseau en débranchant le câble et coupant le Wi-Fi, sans éteindre la machine pour préserver les traces en mémoire. J'alerte tout de suite le responsable IT ou le RSSI, je bloque le compte utilisateur dans AD et Entra ID, je vérifie que les sauvegardes sont intactes, puis on réinstalle à neuf et on restaure une copie saine."
  },

  // ================= 6. CLOUD AWS, AUTOMATISATION & ITIL (6) =================
  {
    id: 'q35', cat: 'cloud', prio: 1,
    q: '35. Dans un VPC AWS, quelle est la différence entre un Security Group et une NACL ?',
    a: [
      '**Security Group** : pare-feu au niveau de l\'**instance (EC2)**, **stateful** (le trafic retour est automatiquement autorisé) et uniquement basé sur des règles **Allow**.',
      '**NACL (Network ACL)** : pare-feu au niveau du **sous-réseau (Subnet)**, **stateless** (il faut autoriser explicitement l\'entrée et la sortie) et supporte les règles **Allow et Deny**.'
    ],
    ru: 'Security Group = на уровне EC2, stateful, только Allow; NACL = на уровне подсети, stateless, Allow и Deny.',
    say: "Dans un VPC AWS, un Security Group s'applique au niveau de l'instance EC2, il est stateful et ne gère que des règles Allow. Une NACL s'applique au niveau du sous-réseau, elle est stateless — il faut donc autoriser l'entrée et la sortie — et elle supporte les règles Allow et Deny."
  },
  {
    id: 'q36', cat: 'cloud', prio: 1,
    q: '36. À quoi servent RDS Multi-AZ, ALB et Auto Scaling sur AWS ?',
    a: [
      '**RDS Multi-AZ** : maintient une réplique synchrone de la base de données dans une autre zone de disponibilité pour la **haute disponibilité** avec bascule automatique.',
      '**ALB (Application Load Balancer)** : répartit le trafic HTTP/HTTPS (couche 7) entre plusieurs instances EC2 saines.',
      '**Auto Scaling** : ajuste automatiquement le nombre d\'instances EC2 selon la charge (CPU, trafic) pour absorber les pics, remplacer une instance défaillante et maîtriser les coûts.'
    ],
    ru: 'RDS Multi-AZ = синхронный резерв БД в другом ЦОД; ALB = балансировщик HTTP/HTTPS; Auto Scaling = авто-добавление/удаление EC2 под нагрузку.',
    say: "RDS Multi-AZ maintient une réplique synchrone de la base de données dans une autre zone de disponibilité avec bascule automatique. L'Application Load Balancer répartit le trafic HTTP et HTTPS entre plusieurs serveurs EC2. L'Auto Scaling ajuste automatiquement le nombre d'instances selon la charge pour la résilience et la maîtrise des coûts."
  },
  {
    id: 'q37', cat: 'cloud', prio: 1,
    q: '37. En PowerShell, que signifient « script rejouable » (idempotent) et « mode simulation » ?',
    a: [
      '**Rejouable (idempotent)** : le script vérifie l\'état actuel du système avant d\'agir et n\'applique que les écarts ; on peut le relancer 10 fois sans rien casser ni dupliquer.',
      '**Mode simulation** : paramètre natif `-WhatIf` (via `SupportsShouldProcess`) qui affiche les actions prévues **sans rien modifier en réel** — idéal pour sécuriser un déploiement.'
    ],
    ru: 'Идемпотентный = проверяет текущее состояние и безопасно перезапускается сколько угодно раз; mode simulation (-WhatIf) = пробный прогон без реальных правок.',
    say: "Un script rejouable ou idempotent vérifie l'état actuel avant d'agir et n'applique que les changements nécessaires, donc on peut le relancer plusieurs fois sans rien casser. Le mode simulation, avec le paramètre WhatIf en PowerShell, affiche ce qui serait modifié sans rien altérer réellement."
  },
  {
    id: 'q38', cat: 'cloud', prio: 1,
    q: '38. Pourquoi utiliser Ansible plutôt que de simples scripts Bash ou PowerShell ?',
    a: [
      '**Ansible** est **déclaratif** (on décrit l\'état souhaité en YAML), **sans agent (agentless)** via **SSH** (Linux) ou **WinRM** (Windows), nativement **idempotent**.',
      'Il est conçu pour déployer et maintenir une configuration homogène et versionnée (Git) sur des dizaines ou centaines de serveurs en parallèle.'
    ],
    ru: 'Ansible = без агентов (SSH/WinRM), декларативный YAML, идемпотентный из коробки, настраивает сразу десятки серверов одинаково.',
    say: "Ansible est déclaratif en YAML, sans agent puisqu'il passe par SSH pour Linux et WinRM pour Windows, et nativement idempotent. Il permet de maintenir une configuration homogène et versionnée sous Git sur des dizaines de serveurs en parallèle, là où des scripts classiques deviennent vite difficiles à maintenir."
  },
  {
    id: 'q39', cat: 'cloud', prio: 1,
    q: '39. Quelle est la différence entre Nagios et Rsyslog ?',
    a: [
      '**Nagios** fait de la **supervision (monitoring)** : il vérifie en temps réel l\'état des serveurs, services et ressources (CPU, disque, RAM) et envoie des **alertes** en cas d\'anomalie.',
      '**Rsyslog** (port **514** / TLS **6514**) assure la **centralisation des logs** : il collecte et archive les journaux d\'événements pour l\'audit et l\'investigation post-incident.'
    ],
    ru: 'Nagios = мониторинг («живо ли сейчас?» + алерты); Rsyslog (порт 514/6514) = централизованный сбор логов («что происходило?»).',
    say: "Nagios fait de la supervision : il vérifie en temps réel la disponibilité des serveurs et des services et envoie des alertes en cas de panne ou de saturation. Rsyslog centralise les journaux d'événements sur le port 514 ou 6514 en TLS pour l'audit et l'investigation après un incident."
  },
  {
    id: 'q40', cat: 'cloud', prio: 1,
    q: '40. En ITIL / GLPI, quelle est la différence entre Incident, Problème et Demande de service ? Qu\'est-ce qu\'un SLA ?',
    a: [
      '**Incident** : interruption ou dégradation imprévue d\'un service (ex. imprimante en panne, VPN coupé) → priorité : **rétablir vite**.',
      '**Problème** : **cause racine** d\'un ou plusieurs incidents récurrents → priorité : **corriger définitivement**.',
      '**Demande de service** : besoin standard planifié (ex. création d\'un compte, ajout d\'un accès).',
      '**SLA** : engagement de délai de prise en charge et de résolution selon l\'impact et l\'urgence.'
    ],
    ru: 'Инцидент = сломалось, чиним быстро; Проблема = корень повторяющихся сбоев; Запрос = плановая просьба (новый аккаунт); SLA = гарантированный срок решения.',
    say: "En ITIL et GLPI, un incident est une panne ou dégradation imprévue qu'il faut rétablir vite. Un problème est la cause racine d'incidents récurrents qu'on corrige définitivement. Une demande de service est un besoin standard comme créer un compte. Le SLA fixe les délais contractuels de prise en charge et de résolution."
  },

  // ================= 7. DÉPANNAGE, LINUX, CV & RH (10) =================
  {
    id: 'q41', cat: 'ops', prio: 1,
    q: '41. Un utilisateur ne parvient plus à accéder à un site web. Quelle est ta démarche ?',
    a: [
      'Approche méthodique **de bas en haut (modèle OSI)** :',
      '**Périmètre** : un seul utilisateur ou tout le service ? Un seul site ou tout Internet ?',
      '**Couches 1–2** : câble branché, voyant réseau, Wi-Fi connecté ?',
      '**Couche 3** (`ipconfig /all`) : IP valide (pas d\'APIPA `169.254.x.x`), passerelle et DNS présents ? Puis `ping <passerelle>`, puis `ping 8.8.8.8`.',
      '**Couche 7 (DNS & Proxy)** : `nslookup <domaine>` pour tester le DNS, vérification du proxy navigateur et des règles de filtrage du pare-feu.'
    ],
    ru: 'Масштаб (1 юзер или все?) → кабель/Wi-Fi → ipconfig /all (не 169.254!) → ping шлюз → ping 8.8.8.8 → nslookup (DNS) → прокси/файрвол.',
    say: "J'applique une méthode de bas en haut selon le modèle OSI. D'abord je vérifie le périmètre : un seul poste ou tout le service, un seul site ou tout Internet. Ensuite couches 1 et 2 : câble et Wi-Fi. Couche 3 avec ipconfig slash all : pas d'adresse APIPA 169.254, puis ping de la passerelle et de 8.8.8.8. Enfin nslookup pour le DNS, puis proxy et pare-feu."
  },
  {
    id: 'q42', cat: 'ops', prio: 1,
    q: '42. Un serveur Windows ne répond plus en RDP. Que vérifies-tu ?',
    a: [
      '**Réseau & port 3389** : `ping <IP>` puis `Test-NetConnection <IP> -Port 3389`.',
      '**Accès alternatif** : console de l\'hyperviseur (**VMware / Hyper-V**) ou **iLO / iDRAC**.',
      '**Diagnostic local** : charge CPU/RAM/disque saturé, état du service `TermService`, profil pare-feu Windows (passé en **Public** ?), droits du groupe *Utilisateurs du Bureau à distance* et **Observateur d\'événements**.'
    ],
    ru: 'Ping + Test-NetConnection -Port 3389 → вход через консоль VMware/Hyper-V/iLO → CPU/диск, служба TermService, профиль файрвола (не Public?), права и Event Viewer.',
    say: "Je teste d'abord le réseau avec ping puis le port 3389 avec Test-NetConnection. Si le serveur ne répond pas, je passe par la console VMware, Hyper-V ou iLO. En local, je vérifie la charge CPU, RAM et disque, l'état du service TermService, le profil du pare-feu Windows — s'il n'est pas passé en Public — les droits d'accès et l'Observateur d'événements."
  },
  {
    id: 'q43', cat: 'ops', prio: 1,
    q: '43. Quelles commandes Linux (Ubuntu Server) utilises-tu pour diagnostiquer un serveur ?',
    a: [
      '**Services & logs** : `systemctl status <service>`, `journalctl -u <service> -n 50` (et `/var/log/syslog`).',
      '**Réseau** : `ip a`, `ip r`, `ss -tulpn` (ports en écoute), `ping`, `dig`.',
      '**Ressources & disque** : `df -h` (espace disque), `du -sh *`, `free -h` (RAM), `top` ou `htop` (CPU/processus).'
    ],
    ru: 'Службы/логи: systemctl status, journalctl -u; Сеть: ip a, ss -tulpn, dig; Ресурсы: df -h, free -h, top/htop.',
    say: "Sous Linux, pour les services et journaux j'utilise systemctl status et journalctl moins u. Pour le réseau : ip a, ip r, ss moins tulpn pour les ports en écoute, ping et dig. Pour les ressources : df moins h pour le disque, free moins h pour la RAM et top ou htop pour le CPU."
  },
  {
    id: 'q44', cat: 'ops', prio: 1,
    q: '44. Comment créer rapidement 60 utilisateurs Active Directory à partir d\'un fichier CSV ?',
    a: [
      'Avec un **script PowerShell** :',
      'On importe le fichier avec `Import-Csv`, on boucle sur chaque ligne (`foreach`), on génère le login et un mot de passe temporaire sécurisé (`ConvertTo-SecureString`), puis on appelle `New-ADUser` en ciblant la bonne **OU**.',
      'On ajoute un test en mode `-WhatIf` d\'abord, une gestion d\'erreurs (`try/catch`) et un fichier de log.'
    ],
    ru: 'PowerShell: Import-Csv → foreach → ConvertTo-SecureString → New-ADUser в нужную OU + сначала -WhatIf + try/catch и лог.',
    say: "J'utilise un script PowerShell : j'importe le fichier avec Import-Csv, je boucle avec foreach, je génère un mot de passe sécurisé avec ConvertTo-SecureString, puis j'appelle New-ADUser dans la bonne OU. Je teste d'abord avec le paramètre WhatIf et j'ajoute try-catch ainsi qu'un fichier de log."
  },
  {
    id: 'q45', cat: 'rh', prio: 1,
    q: '45. Pitch de 30 secondes sur ton stage chez ENVEA (à connaître par cœur !)',
    a: [
      '« Chez ENVEA (service R&D à Bidart), dans le cadre d\'exigences clients liées à **NIS2**, les PC industriels Windows 11 IoT ne devaient plus tourner en administrateur.',
      'L\'hypothèse initiale était un privilège Windows manquant, mais mes tests l\'ont réfutée : avec Process Monitor et en lisant le code, j\'ai trouvé les **deux causes réelles** — un manifeste exigeant l\'élévation et une bibliothèque demandant trop de droits sur le gestionnaire de services.',
      'Après correction avec le développeur et **recette 20/20**, j\'ai verrouillé les exécutables via **ACL NTFS (616 → 0)**, automatisé le durcissement avec **19 scripts PowerShell rejouables**, livré une image **Sysprep/Clonezilla en 17 minutes** et participé à la supervision **AWS CloudWatch** ainsi qu\'à un banc de migration **Windows Server 2022 / Oracle 19c**. »'
    ],
    ru: 'Чёткий 30-секундный питч ENVEA: требования NIS2 → опроверг гипотезу (manifest + SCM) → 20/20 тесты → 616→0 NTFS → 19 скриптов PS → 17 мин Clonezilla + AWS/Win2022.',
    say: "Chez ENVEA, dans le cadre d'exigences clients liées à NIS2, les PC industriels Windows 11 IoT ne devaient plus tourner en administrateur. L'hypothèse initiale était un privilège Windows manquant, mais mes tests l'ont réfutée : en analysant avec Process Monitor et en lisant le code, j'ai identifié deux causes réelles — un manifeste exigeant l'administrateur et une bibliothèque demandant trop de droits sur le gestionnaire de services. Après correction avec le développeur et une recette validée 20 sur 20, j'ai verrouillé 616 exécutables via ACL NTFS, automatisé le durcissement avec 19 scripts PowerShell rejouables et livré une image Sysprep Clonezilla déployable en 17 minutes."
  },
  {
    id: 'q46', cat: 'rh', prio: 1,
    q: '46. « Présentez-vous » (Pitch percutant 60 secondes — Présent → Preuve → Atout → Objectif)',
    a: [
      '« Bonjour, je suis **Georges Gulua**, **Administrateur Systèmes, Réseaux et Sécurité**, diplômé du titre professionnel **AIS (niveau Bac+3)**. Je suis **spécialisé** dans l\'administration **Windows et Linux**, les **réseaux**, le **cloud AWS** et le **durcissement d\'infrastructures**.',
      'Lors de mon stage chez **ENVEA** à Bidart, j\'ai mené la sécurisation de PC industriels Windows 11 IoT dans le cadre d\'exigences clients liées à **NIS2** : passage en compte standard sans casser les applications, automatisation par **19 scripts PowerShell rejouables** et image de référence déployable en **17 minutes**, en plus de la supervision sur **AWS**.',
      'Auparavant, j\'ai exercé en **support technique** chez un fournisseur d\'accès à Internet et un an comme **développeur backend Python** : c\'est un vrai atout pour diagnostiquer vite et automatiser.',
      'Aujourd\'hui, je suis **disponible immédiatement** pour rejoindre une équipe systèmes et réseaux et apporter de la rigueur en exploitation, sécurité et automatisation. »'
    ],
    ru: 'Сильная подача (Кто я + специализация → главная победа ENVEA с цифрами → суперсила саппорт+Python → готов сразу в команду).',
    say: "Bonjour, je suis Georges Gulua, Administrateur Systèmes, Réseaux et Sécurité, diplômé du titre professionnel AIS de niveau bac+3. Je suis spécialisé dans l'administration Windows et Linux, les réseaux, le cloud AWS et le durcissement d'infrastructures. Lors de mon stage chez ENVEA à Bidart, j'ai mené la sécurisation de PC industriels Windows 11 IoT dans le cadre d'exigences clients liées à NIS2 : passage en compte standard sans casser les applications, automatisation par 19 scripts PowerShell rejouables et image de référence déployable en 17 minutes, en plus de la supervision sur AWS. Auparavant, j'ai exercé en support technique chez un fournisseur d'accès à Internet et un an comme développeur backend Python : c'est un vrai atout pour diagnostiquer vite et automatiser. Aujourd'hui, je suis disponible immédiatement pour rejoindre une équipe systèmes et réseaux et apporter de la rigueur en exploitation, sécurité et automatisation."
  },
  {
    id: 'q47', cat: 'rh', prio: 1,
    q: '47. « Il y a des trous sur votre CV (2019–2022 et 2024–2025). Qu\'avez-vous fait ? »',
    a: [
      '« De **2019 à 2023**, j\'ai suivi des études supérieures (niveau Bachelor) dans un domaine hors informatique — je ne l\'ai pas mis sur le CV pour rester ciblé IT — puis je suis revenu à l\'informatique chez **INTEK**.',
      'En **2024 et 2025**, je me suis installé en France, j\'ai appris le français de façon intensive et j\'ai travaillé pour financer mon installation avant d\'intégrer la formation AIS à temps plein en 2026. »'
    ],
    ru: 'Спокойно в 2 фразы без оправданий: 2019–2023 диплом вне IT → INTEK; 2024–2025 переезд во Францию, интенсивный французский и работа до AIS.',
    say: "De 2019 à 2023, j'ai suivi un cursus supérieur de niveau bachelor dans un domaine hors informatique, puis je suis revenu à l'IT chez INTEK. En 2024 et 2025, je me suis installé en France, j'ai appris le français de façon intensive et j'ai travaillé avant d'intégrer la formation AIS à temps plein en 2026."
  },
  {
    id: 'q48', cat: 'rh', prio: 1,
    q: '48. « Pourquoi passer du développement Python à l\'administration systèmes ? »',
    a: [
      '« Mon premier métier était déjà le support et la maintenance. En développement, j\'aimais coder mais je voulais comprendre et sécuriser tout ce qui fait tourner l\'application : **les serveurs, le réseau, les droits et la sécurité**.',
      'Mon passé dev est un vrai atout en infra : chez ENVEA, c\'est justement en lisant le code et les manifestes que j\'ai trouvé la cause du blocage et automatisé la configuration en PowerShell. »'
    ],
    ru: 'Всегда тянуло к серверам, сетям и безопасности (первая работа была саппорт); а опыт кода — огромный плюс для автоматизации и диагностики (пример ENVEA).',
    say: "Mon premier métier était déjà le support et la maintenance. En développement, je voulais comprendre et sécuriser tout ce qui fait tourner les applications : les serveurs, le réseau et les droits. Ce passé de développeur est un vrai atout : chez ENVEA, lire le code m'a permis d'identifier la vraie cause du blocage et d'automatiser en PowerShell."
  },
  {
    id: 'q49', cat: 'rh', prio: 1,
    q: '49. « Pourquoi ne pas être resté chez ENVEA ? Et quel est votre niveau réel sur M365 et VMware ? »',
    a: [
      '**ENVEA** : « L\'équipe R&D à Bidart avait un besoin ouvert sur un poste senior DevSecOps confirmé (5+ ans), pas sur un poste junior infra. Mon tuteur était très satisfait de mon stage — j\'ai son attestation et nous sommes restés en contact. »',
      '**M365 & VMware (honnêteté)** : « J\'ai pratiqué la virtualisation et Veeam en formation/labo et je maîtrise l\'architecture et l\'administration de base (ESXi, vCenter, vMotion, Hyper-V, Entra ID, MFA, licences, boîtes partagées). Je n\'ai pas encore géré un gros cluster ou tenant en production, mais avec mon socle AD/Windows je monte vite en autonomie. »'
    ],
    ru: 'По ENVEA — честный факт (у них открыт сеньор 5+ лет DevSecOps, наставник доволен). По M365/VMware — честно: теория + лаба + база AD, быстро войду в прод.',
    say: "Chez ENVEA, l'équipe R&D de Bidart avait un besoin sur un poste senior DevSecOps avec plus de cinq ans d'expérience, et pas de poste junior en infrastructure. Mon tuteur a été très satisfait de mon stage et nous sommes restés en contact. Concernant Microsoft 365 et VMware, je maîtrise les concepts d'administration et je les ai pratiqués en formation et en labo ; je n'ai pas encore administré un gros environnement en production, mais grâce à mon socle Active Directory et Windows, je monte vite en autonomie."
  },
  {
    id: 'q50', cat: 'rh', prio: 1,
    q: '50. Salaire, Permis B et 3 questions fortes à poser au recruteur en fin d\'entretien',
    a: [
      '**Salaire & mobilité** : « Je suis disponible immédiatement. Mes prétentions se situent entre **31 et 38 k€ brut annuel** selon le périmètre et la localisation. Le permis B est en cours et je suis autonome en transports en commun. »',
      '**Question 1** : « À quoi ressembleront les trois premiers mois sur le poste, et quels seront les indicateurs de réussite ? »',
      '**Question 2** : « Quelle est la répartition entre le support quotidien (Run) et les projets d\'infrastructure / sécurité (Build) ? »',
      '**Question 3** : « Quelles sont les prochaines étapes du processus et sous quel délai puis-je espérer un retour ? »'
    ],
    ru: '31–38 k€ brut annuel (Pays Basque ~31–34k, Paris ~34–38k); права в процессе, уверенно езжу на транспорте; в конце обязательно задай 2–3 вопроса!',
    say: "Je suis disponible immédiatement. Mes prétentions se situent entre 31 et 38 mille euros brut annuel selon le périmètre et la localisation. Le permis B est en cours et je suis parfaitement autonome en transports en commun. Et à la fin de l'entretien, je pose toujours deux questions : à quoi ressembleront les trois premiers mois sur le poste, et quelle est la répartition entre support quotidien et projets d'infrastructure."
  }
];
