/* Французская версия всех 42 карточек Модуля 31 (Мини-курс по твоему CV).
   Индексы 0..41 строго соответствуют порядку карточек в data/m31.js (ID карточек SM-2 не меняются). */
(globalThis.TFR = globalThis.TFR || {})[31] = [
  // Блок 1 (0..6): ENVEA — Windows 11 IoT, UAC, NIS2, Manifest, SCM, ACL NTFS, Recette
  {
    q: "Sur votre CV figure « Windows 11 IoT » (ENVEA). Quelle est la différence avec un Windows 11 classique ?",
    c: "Une édition industrielle (LTSC) dédiée aux équipements métiers : support long terme, pas de logiciels superflus ni de refontes brusques, stabilité 24/7",
    w: [
      "Un Linux léger avec un thème visuel Windows",
      "Une version cloud de Windows qui tourne uniquement dans un navigateur",
      "Une version réservée aux smartphones et tablettes"
    ],
    ex: "Windows 11 IoT / LTSC est conçu pour les PC industriels et automates de mesure : prévisible sur plusieurs années sans casser les pilotes matériels.",
    say: "Windows 11 IoT est une édition industrielle avec un support long terme, sans logiciels superflus, conçue pour rester stable 24 heures sur 24 sans casser les pilotes."
  },
  {
    q: "Qu'est-ce que l'UAC (User Account Control) que vous avez réactivé chez ENVEA ?",
    c: "Un mécanisme Windows qui empêche les programmes d'obtenir silencieusement les droits administrateur et exige une élévation explicite",
    w: [
      "L'antivirus intégré Windows Defender",
      "Un protocole de chiffrement complet du disque dur",
      "Un service de sauvegarde automatique des fichiers"
    ],
    ex: "Moindre privilège + UAC activé : même si un opérateur lance un fichier malveillant par erreur, le système reste protégé contre les modifications non autorisées.",
    say: "L'UAC est le mécanisme Windows qui bloque l'élévation silencieuse en administrateur et limite l'impact d'un malware ou d'une erreur utilisateur."
  },
  {
    q: "Sur votre CV : « Contexte NIS2 (exigences clients) ». Pourquoi les clients d'ENVEA imposaient-ils ces règles à un fabricant d'équipements ?",
    c: "La directive européenne NIS2 impose de sécuriser toute la chaîne d'approvisionnement (fournisseurs) : les clients industriels exigent des PC livrés déjà durcis",
    w: [
      "NIS2 concerne uniquement les cartes bancaires et interdit Windows",
      "NIS2 est une norme de débit Wi-Fi en usine",
      "NIS2 oblige à héberger toutes les données aux États-Unis"
    ],
    ex: "Même pour un fournisseur industriel, les clients soumis à NIS2 (énergie, eau, industrie) auditent la sécurité des postes qui leur sont livrés.",
    say: "La directive NIS2 impose aux clients essentiels de sécuriser aussi leurs fournisseurs : les clients d'ENVEA exigeaient donc des PC industriels conformes au moindre privilège."
  },
  {
    q: "Vous mentionnez « un manifeste exigeant l'administrateur ». Qu'est-ce qu'un manifeste dans une application Windows ?",
    c: "Un fichier XML intégré dans l'exécutable (.exe) qui indique à Windows le niveau de privilèges requis (asInvoker pour standard, requireAdministrator pour admin)",
    w: [
      "Un document texte listant tous les employés de l'entreprise",
      "Un journal d'erreurs Windows stocké dans C:\\Logs",
      "Un certificat numérique pour se connecter au Wi-Fi"
    ],
    ex: "À cause de requireAdministrator dans le manifeste, l'application demandait les droits admin au lancement alors qu'asInvoker suffisait réellement.",
    say: "Un manifeste est un fichier XML intégré à l'exécutable qui indique à Windows s'il doit demander l'élévation administrateur ou tourner avec les droits standard."
  },
  {
    q: "Qu'est-ce que le « gestionnaire de services » (SCM) qui bloquait une bibliothèque chez ENVEA ?",
    c: "Le service système Windows (Service Control Manager) qui pilote tous les services en arrière-plan ; la bibliothèque demandait un accès complet (ALL_ACCESS) au lieu d'une simple lecture",
    w: [
      "Le Gestionnaire des tâches pour fermer une fenêtre bloquée",
      "Un utilitaire de partitionnement de disque dur",
      "Un portail web de tickets GLPI"
    ],
    ex: "Un compte utilisateur standard ne peut pas ouvrir le SCM en SC_MANAGER_ALL_ACCESS : il suffisait de limiter la demande aux droits minimaux de lecture/statut.",
    say: "Le gestionnaire de services pilote les services Windows. La bibliothèque demandait un accès complet interdit à un utilisateur standard, alors qu'un droit de lecture suffisait."
  },
  {
    q: "Dans votre CV : « Verrouillage des exécutables par ACL NTFS (616 modifiables → 0) ». Qu'est-ce que cela empêche concrètement ?",
    c: "L'opérateur (ou un malware exécuté sous sa session) ne peut plus modifier ni remplacer les fichiers .exe/.dll — cela bloque la persistance et l'escalade de privilèges",
    w: [
      "Cela empêche l'opérateur de lancer ses applications métiers",
      "Cela chiffre tout le disque au point de bloquer le démarrage",
      "Cela supprime les 616 fichiers applicatifs du poste"
    ],
    ex: "On laisse les droits Lecture et Exécution (Read & Execute), mais on retire les droits Écriture et Modification (Write/Modify) au compte standard.",
    say: "En verrouillant les ACL NTFS sur les exécutables, l'opérateur garde le droit d'exécution mais ne peut plus modifier ni remplacer les binaires, ce qui bloque la persistance d'un malware."
  },
  {
    q: "Expliquez en 20 secondes ce que signifie « recette validée (20 tests sur 20) » sur votre CV.",
    ans: "La recette est la phase de validation fonctionnelle après les corrections du développeur : nous avons exécuté une grille de 20 scénarios métiers couvrant les 5 applications sous un compte utilisateur standard, sans élévation administrateur, et les 20 tests ont tous réussi sans erreur.",
    say: "La recette est la validation fonctionnelle après correction : nous avons déroulé 20 scénarios réels sur les cinq applications avec un compte standard, sans droits administrateur, et les 20 tests ont tous réussi."
  },

  // Блок 2 (7..13): ENVEA — PowerShell, Sysprep, Clonezilla, RDP, AWS, Oracle
  {
    q: "Vous indiquez « 19 scripts PowerShell rejouables » (idempotents). Que signifie « rejouable / idempotent » ?",
    c: "On peut relancer le script plusieurs fois sans risque : il vérifie l'état actuel et n'applique que les écarts nécessaires, sans rien casser ni dupliquer",
    w: [
      "Le script s'auto-supprime après sa première exécution",
      "Le script ne fonctionne qu'après une réinstallation complète de Windows",
      "Le script tourne uniquement sous Linux et macOS"
    ],
    ex: "L'idempotence est un marqueur fort d'automatisation propre : un script sûr sur des machines déjà partiellement configurées.",
    say: "Un script rejouable ou idempotent vérifie l'état actuel avant d'agir et n'applique que ce qui manque : on peut le relancer plusieurs fois sans rien casser."
  },
  {
    q: "Que signifie le « mode simulation » dans vos scripts PowerShell ?",
    c: "Un mode d'exécution à blanc (type -WhatIf) qui affiche toutes les modifications prévues sans rien altérer réellement sur la machine",
    w: [
      "L'exécution du script dans un simulateur 3D",
      "Un lancement accéléré sans aucune gestion d'erreur",
      "L'envoi automatique du script dans le cloud"
    ],
    ex: "Le mode simulation sécurise chaque déploiement en permettant de contrôler l'impact exact avant d'appliquer les changements.",
    say: "Le mode simulation, comme le paramètre WhatIf en PowerShell, affiche précisément ce que le script va modifier sans toucher réellement au système."
  },
  {
    q: "CV : « Image de référence (Sysprep, Clonezilla) : poste en service en 17 minutes ». Pourquoi lancer Sysprep avant de cloner Windows ?",
    c: "Sysprep généralise Windows en supprimant l'identifiant unique (SID), le nom du poste et les pilotes spécifiques afin d'éviter tout conflit réseau ou Active Directory",
    w: [
      "Pour compresser le disque dur par dix avant la copie",
      "Pour installer les pilotes graphiques et Chrome",
      "Pour activer le pare-feu et fermer le port 3389"
    ],
    ex: "Cloner Windows avec Clonezilla sans Sysprep crée des postes avec le même SID, générant des conflits d'identité en domaine AD et WSUS.",
    say: "Sysprep généralise l'image Windows en supprimant le SID unique et le nom de la machine, ce qui évite les conflits d'identité dans Active Directory après clonage."
  },
  {
    q: "Quel port TCP est utilisé par le protocole RDP (Bureau à distance) que vous avez configuré dans le pare-feu chez ENVEA ?",
    ex: "RDP utilise TCP 3389 (et parfois UDP 3389). Il ne doit jamais être exposé directement sur Internet sans VPN ni passerelle sécurisée.",
    say: "Le Bureau à distance RDP utilise le port TCP 3389, et ne doit jamais être ouvert directement sur Internet."
  },
  {
    q: "Qu'est-ce que Clonezilla, mentionné à côté de Sysprep sur votre CV ?",
    c: "Un outil open-source démarré sur clé USB permettant de capturer et déployer rapidement une image disque complète (clonage de postes)",
    w: [
      "Un service cloud Microsoft de synchronisation de fichiers",
      "Un antivirus dédié aux PC industriels Windows 11 IoT",
      "Un module PowerShell pour générer des tableaux Excel"
    ],
    ex: "Couplé à Sysprep, Clonezilla permet de déployer un PC industriel déjà durci et prêt en 17 minutes au lieu de plusieurs heures à la main.",
    say: "Clonezilla est un outil open-source bootable sur clé USB pour capturer et déployer des images disque : couplé à Sysprep, un poste cloné est opérationnel en 17 minutes."
  },
  {
    q: "Sur AWS chez ENVEA : quelle est la différence entre EC2 et CloudWatch ?",
    c: "EC2 fournit les serveurs virtuels dans le cloud AWS ; CloudWatch assure la supervision des métriques (CPU, disque, réseau), des logs et des alertes",
    w: [
      "EC2 est un espace de stockage de fichiers ; CloudWatch est un antivirus",
      "EC2 est une base Oracle ; CloudWatch est un répartiteur de charge",
      "EC2 est un serveur mail ; CloudWatch est une passerelle VPN"
    ],
    ex: "Vous avez analysé 90 jours de métriques CloudWatch sur 7 serveurs EC2, proposé des alertes à faible coût et relevé des manques sur les sauvegardes.",
    say: "EC2 correspond aux serveurs virtuels sur AWS, et CloudWatch est le service de supervision des métriques, des logs et des alertes."
  },
  {
    q: "CV : « Banc de migration Windows Server 2022 et Oracle 19c ». Qu'est-ce qu'un banc de migration ?",
    c: "Un environnement de test isolé permettant de répéter et valider la migration vers Windows Server 2022 et la base relationnelle Oracle 19c avant de toucher la production",
    w: [
      "Un terminal bancaire pour acheter des licences Windows",
      "Un switch réseau 19 ports pour datacenter",
      "Un dossier partagé SharePoint pour stocker des procédures"
    ],
    ex: "Un banc de préproduction sécurise la migration : on vérifie les pilotes, la compatibilité Oracle et le plan de retour arrière sans risque client.",
    say: "Un banc de migration est un environnement de test isolé pour valider le passage vers Windows Server 2022 et Oracle 19c avant toute bascule en production."
  },

  // Блок 3 (14..17): INTEK & LDS
  {
    q: "Dans votre expérience INTEK figure « API REST ». Comment l'expliquer simplement ?",
    c: "Un standard de communication entre applications via HTTP/HTTPS (GET, POST, PUT, DELETE), généralement avec échange de données au format JSON",
    w: [
      "Un langage de mise en page pour dessiner des tableaux HTML",
      "Un protocole de chiffrement Wi-Fi d'entreprise",
      "Un logiciel de clonage de disques durs"
    ],
    ex: "Un client web ou mobile envoie une requête HTTP vers le backend (ex. GET /api/clients) et reçoit les données structurées en JSON.",
    say: "Une API REST permet à des applications d'échanger des données en HTTP ou HTTPS avec les méthodes GET, POST, PUT et DELETE, généralement au format JSON."
  },
  {
    q: "Chez INTEK : que signifient « méthode Agile » et « revues de code » ?",
    c: "Agile : travail par itérations courtes (sprints) avec retours fréquents ; revue de code : relecture du code par un pair avant intégration dans Git",
    w: [
      "Agile : absence de tests ; revue de code : sanction disciplinaire",
      "Agile : un langage de script ; revue de code : une sauvegarde automatique",
      "Agile : un type de pare-feu ; revue de code : un audit de licences"
    ],
    ex: "Cela démontre votre habitude du travail collaboratif en équipe, de Git et des bonnes pratiques qualité.",
    say: "La méthode Agile organise le travail en sprints courts avec des retours réguliers, et la revue de code consiste à faire relire ses modifications par un collègue avant fusion dans Git."
  },
  {
    q: "Chez LDS (fournisseur d'accès à Internet), quelles missions mettre en avant en entretien ?",
    c: "Accueil utilisateurs, diagnostic méthodique (matériel, système, réseau), configuration d'équipements d'accès Internet et maintenance de postes",
    w: [
      "Développement du noyau Linux et conception de datacenters Tier 4",
      "Tests d'intrusion bancaires et développement de malwares",
      "Direction financière et recrutement de développeurs"
    ],
    ex: "C'est un socle N1/support très apprécié : sens du service, calme face aux utilisateurs et rigueur de diagnostic.",
    say: "Chez ce fournisseur d'accès à Internet, j'assurais le support technique : diagnostic de pannes matérielles, logicielles et réseau, configuration d'équipements d'accès et maintenance de postes."
  },
  {
    q: "En 20 secondes : en quoi votre année de développement backend Python (INTEK) est-elle un atout pour un poste d'administrateur systèmes ?",
    ans: "Mon passé de développeur me permet de comprendre comment tournent les applications, de lire facilement du code et des logs, d'automatiser proprement en PowerShell, Python ou Bash et de dialoguer efficacement avec les développeurs — exactement comme chez ENVEA où la lecture du code a permis de résoudre le blocage de privilèges.",
    say: "Mon année de développement Python m'aide à lire rapidement le code et les logs, à automatiser proprement en PowerShell, Python ou Bash, et à travailler efficacement avec les développeurs, comme chez ENVEA."
  },

  // Блок 4 (18..24): Projets de formation (Audit AD, Stormshield/RODC, AWS HA)
  {
    q: "Dans votre projet d'audit AD, vous avez utilisé BloodHound et nmap. Quel est le rôle de chacun ?",
    c: "nmap cartographie les ports et services ouverts sur le réseau ; BloodHound trace le graphe des relations AD pour détecter les chemins d'escalade vers Domain Admin",
    w: [
      "nmap supprime les virus ; BloodHound sauvegarde Active Directory",
      "nmap configure les GPO ; BloodHound crée les comptes Entra ID",
      "Les deux servent uniquement à régler le Wi-Fi"
    ],
    ex: "Un duo très complémentaire : nmap évalue la surface réseau exposée, BloodHound révèle les faiblesse d'ACL et délégations internes AD.",
    say: "nmap identifie les ports et services exposés sur le réseau, tandis que BloodHound cartographie les relations Active Directory pour repérer les chemins d'attaque vers Domain Admin."
  },
  {
    q: "Pourquoi le pare-feu « Stormshield SNS » sur votre CV attire-t-il l'attention en France ?",
    c: "C'est le pare-feu nouvelle génération (NGFW) français de référence, qualifié par l'ANSSI et très répandu dans les PME et le secteur public en France",
    w: [
      "C'est un antivirus grand public gratuit pour Windows 11",
      "C'est un hébergeur de sites web américain",
      "C'est un outil de clonage de machines virtuelles"
    ],
    ex: "Connaître Stormshield SNS (et Stormshield Academy) est un vrai différenciateur sur le marché français.",
    say: "Stormshield SNS est un pare-feu nouvelle génération français qualifié par l'ANSSI, très utilisé dans les PME et les collectivités en France."
  },
  {
    q: "Projet VPN : pourquoi authentifier un tunnel IPsec avec des certificats X.509 plutôt qu'une clé pré-partagée (PSK) ?",
    c: "Chaque passerelle dispose d'un certificat signé par une autorité (PKI) : pas de secret partagé facile à compromettre, et un certificat volé peut être révoqué",
    w: [
      "Les certificats X.509 désactivent le chiffrement pour aller plus vite",
      "IPsec ne supporte pas du tout les clés PSK",
      "Les certificats X.509 ne marchent que sur un câble Ethernet local"
    ],
    ex: "En production et selon les guides ANSSI, l'authentification par certificats X.509 est nettement préférée à la simple PSK.",
    say: "Les certificats X.509 signés par une PKI évitent de partager un secret unique comme une PSK et permettent de révoquer immédiatement une passerelle compromise."
  },
  {
    q: "À quoi sert le RODC déployé dans votre projet d'interconnexion de deux sites ?",
    c: "Read-Only Domain Controller : contrôleur AD en lecture seule pour site distant peu sécurisé physiquement — il n'héberge pas tous les mots de passe et interdit les modifications locales",
    w: [
      "Un client DHCP spécial pour les agences distantes",
      "Un câble redondant entre deux routeurs",
      "Le contrôleur principal qui détient les 5 rôles FSMO"
    ],
    ex: "Le RODC ne met en cache que les comptes autorisés de l'agence distante, jamais ceux des administrateurs du domaine.",
    say: "Un RODC est un contrôleur de domaine en lecture seule pour les sites distants peu sécurisés : il assure l'authentification locale sans exposer les mots de passe de tout le domaine."
  },
  {
    q: "Projet AWS Haute Disponibilité : quel est le rôle de l'ALB (Application Load Balancer) ?",
    c: "Répartiteur de charge couche 7 (HTTP/HTTPS) qui distribue les requêtes entrantes entre plusieurs instances EC2 saines et isole automatiquement une instance en panne",
    w: [
      "Un service de sauvegarde automatique de base de données",
      "Un cache en RAM pour accélérer les requêtes SQL",
      "Un annuaire de gestion des droits IAM"
    ],
    ex: "Couplé aux health checks, l'ALB garantit que les utilisateurs ne sont jamais envoyés vers un serveur applicatif hors service.",
    say: "L'Application Load Balancer répartit le trafic HTTP et HTTPS entre plusieurs instances EC2 et retire automatiquement du pool une instance qui ne répond plus."
  },
  {
    q: "Dans le même projet AWS : à quoi servent RDS Multi-AZ et ElastiCache ?",
    c: "RDS Multi-AZ maintient une réplique synchrone de PostgreSQL dans une autre zone de disponibilité (bascule auto) ; ElastiCache fournit un cache RAM (Redis) pour soulager la base",
    w: [
      "RDS Multi-AZ est un serveur web Django ; ElastiCache est un pare-feu",
      "RDS Multi-AZ stocke des images ; ElastiCache crée un tunnel VPN",
      "Les deux servent uniquement à envoyer des e-mails"
    ],
    ex: "ALB + Auto Scaling + RDS Multi-AZ + ElastiCache éliminent tout point de défaillance unique (SPOF).",
    say: "RDS Multi-AZ assure la haute disponibilité de PostgreSQL via une réplique synchrone avec bascule automatique, et ElastiCache met les données fréquentes en cache mémoire pour soulager la base."
  },
  {
    q: "Quel est le rôle de l'Auto Scaling dans votre architecture AWS ?",
    c: "Ajouter automatiquement des instances EC2 lors des pics de charge (ou remplacer une instance en panne) et réduire leur nombre lorsque le trafic baisse",
    w: [
      "Adapter automatiquement la taille de police du site sur mobile",
      "Mettre à jour PostgreSQL automatiquement chaque nuit",
      "Changer l'adresse IP publique toutes les heures"
    ],
    ex: "Il combine résilience (auto-réparation) et optimisation des coûts cloud.",
    say: "L'Auto Scaling ajuste automatiquement le nombre d'instances EC2 selon la charge, remplace une machine défaillante et permet de maîtriser les coûts."
  },

  // Блок 5 (25..28): Compétences Systèmes
  {
    q: "Sur votre ligne « Systèmes » figurent VMware et Hyper-V. Quelles affirmations sont EXACTES ? (plusieurs réponses)",
    c: [
      "ESXi est l'hyperviseur type 1 VMware ; vCenter est la console centrale",
      "vMotion (VMware) et Live Migration (Hyper-V) déplacent une VM à chaud sans coupure",
      "Un Snapshot / Checkpoint n'est PAS une sauvegarde"
    ],
    w: [
      "Un Snapshot remplace efficacement une sauvegarde hors site pendant 6 mois",
      "Hyper-V est un hyperviseur de type 2, comme VirtualBox"
    ],
    ex: "Ces trois points couvrent la majorité des questions de base sur la virtualisation en entretien junior.",
    say: "ESXi et Hyper-V sont des hyperviseurs de type 1, vMotion et Live Migration déplacent une VM à chaud sans coupure, et un snapshot ne remplace jamais une vraie sauvegarde."
  },
  {
    q: "Veeam : à quoi servent Instant Recovery et le Hardened Repository ?",
    c: "Instant Recovery démarre une VM directement depuis la sauvegarde en quelques minutes (RTO bas) ; Hardened Repository rend les sauvegardes immuables sous Linux contre les ransomwares",
    w: [
      "Instant Recovery nettoie le registre Windows ; Hardened Repository compresse les e-mails",
      "Veeam est un hyperviseur qui remplace ESXi",
      "Hardened Repository stocke les copies sur une clé USB"
    ],
    ex: "Règle d'or Veeam : ne jamais joindre le serveur de sauvegarde au domaine Active Directory de production !",
    say: "Instant Recovery redémarre une VM en quelques minutes directement depuis la sauvegarde, et le Hardened Repository sous Linux rend les copies immuables contre les ransomwares."
  },
  {
    q: "Quelle est la différence entre Active Directory (AD) et les GPO ?",
    c: "AD est l'annuaire central des comptes, postes et groupes ; les GPO sont les stratégies appliquées aux OU d'AD pour configurer et sécuriser automatiquement les machines et utilisateurs",
    w: [
      "AD tourne uniquement sous Linux et les GPO uniquement sur AWS",
      "Les GPO sont une base de mots de passe et AD est un antivirus",
      "Ce sont deux synonymes pour un outil de sauvegarde"
    ],
    ex: "Les GPO se lient à un site, un domaine ou une OU (jamais directement à un groupe) et s'appliquent dans l'ordre LSDOU.",
    say: "Active Directory est l'annuaire central des utilisateurs et postes, tandis que les GPO déploient automatiquement les configurations et règles de sécurité sur les OU selon l'ordre LSDOU."
  },
  {
    q: "Quelles 4 commandes Linux de base citer sans hésiter si l'on vous interroge sur « Linux » ?",
    c: "ip a (adresses IP), ss -tulpn (ports en écoute), systemctl status / journalctl -u (services et logs), chmod / chown (droits fichiers)",
    w: [
      "ipconfig /all, gpupdate /force, regedit, msconfig",
      "show running-config, show vlan brief, show ip route",
      "Get-ADUser, New-GPO, Set-Acl, Get-NetFirewallRule"
    ],
    ex: "Bien séparer les trois mondes : Linux (ip, ss, systemctl, chmod), Windows (ipconfig, gpresult, PowerShell) et Cisco IOS (show ...).",
    say: "Sous Linux, j'utilise au quotidien ip a pour le réseau, ss moins tulpn pour les ports en écoute, systemctl status et journalctl moins u pour les services et logs, ainsi que chmod et chown pour les droits."
  },

  // Блок 6 (29..32): Réseau & Sécurité
  {
    q: "Votre CV mentionne « Cisco IOS ». De quoi s'agit-il et quelles commandes de diagnostic citer ?",
    c: "Le système d'exploitation des switchs et routeurs Cisco ; commandes clés : show ip interface brief, show vlan brief, show ip route, show running-config",
    w: [
      "Le système d'exploitation des iPhone pour le Wi-Fi d'entreprise",
      "Un antivirus cloud Cisco pour serveurs Linux",
      "Un logiciel graphique de schémas réseau"
    ],
    ex: "Ne jamais confondre Cisco IOS (Internetwork Operating System) avec Apple iOS !",
    say: "Cisco IOS est le système d'exploitation des routeurs et switchs Cisco ; pour diagnostiquer, j'utilise show ip interface brief, show vlan brief, show ip route et show running-config."
  },
  {
    q: "Parmi les termes de votre ligne « Réseau » (DNS, DHCP, VLAN, OSPF, HSRP, NAT), quelles définitions sont EXACTES ? (plusieurs réponses)",
    c: [
      "DNS résout un nom en IP ; DHCP attribue automatiquement IP, masque, passerelle et DNS",
      "Un VLAN segmente logiquement un switch en réseaux isolés (domaines de broadcast)",
      "OSPF assure le routage dynamique interne ; HSRP offre une passerelle virtuelle redondante"
    ],
    w: [
      "Le NAT remplace complètement un pare-feu et chiffre tout le trafic",
      "Les VLAN permettent à deux sous-réseaux de communiquer sans routeur"
    ],
    ex: "Savoir définir en une phrase claire chacun des 6 termes réseau de votre CV couvre la moitié des questions techniques N2.",
    say: "DNS traduit les noms en IP, DHCP attribue la configuration IP, les VLAN isolent les réseaux sur un switch, OSPF calcule les routes dynamiquement et HSRP redonde la passerelle par défaut."
  },
  {
    q: "Comment expliquer simplement le mot « Durcissement » (Hardening) présent sur votre CV ?",
    c: "Réduire méthodiquement la surface d'attaque (droits, ports, services et protocoles obsolètes) selon les guides ANSSI/CIS, en validant sur un pilote pour ne rien casser",
    w: [
      "Mettre un mot de passe de 50 caractères sur un seul PC",
      "Débrancher totalement le poste du réseau et de l'électricité",
      "Acheter l'antivirus le plus cher sans rien configurer"
    ],
    ex: "Faites immédiatement le lien avec votre stage : c'est exactement ce que vous avez mené sur les PC Windows 11 IoT chez ENVEA.",
    say: "Le durcissement consiste à réduire la surface d'attaque en retirant les droits, ports et services inutiles selon les guides ANSSI ou CIS, exactement comme j'ai fait sur les PC industriels chez ENVEA."
  },
  {
    q: "Quelle est la différence pratique entre VPN IPsec et VPN SSL (tous deux sur votre CV) ?",
    c: "IPsec relie surtout deux sites en permanence (Site-to-Site) ; VPN SSL passe sur TCP 443 pour les télétravailleurs (Client-to-Site) et traverse facilement les pare-feu publics",
    w: [
      "IPsec fonctionne uniquement dans un navigateur et SSL uniquement sur câble RJ45",
      "Le VPN SSL ne chiffre pas les données, il les compresse seulement",
      "IPsec est obsolète et interdit en France"
    ],
    ex: "Votre projet combinait les deux : tunnel IPsec par certificats X.509 entre deux sites + VPN SSL avec 2FA pour les utilisateurs nomades.",
    say: "IPsec sert surtout aux tunnels permanents entre deux sites, alors que le VPN SSL passe sur le port 443 pour le télétravail avec une authentification MFA."
  },

  // Блок 7 (33..41): Cloud, Supervision, Scripts & Outils
  {
    q: "Quelle est la différence fondamentale entre Nagios et Rsyslog sur votre CV ?",
    c: "Nagios fait de la supervision active (vérifie la disponibilité/charge et envoie des alertes) ; Rsyslog centralise les journaux (logs) pour l'audit et l'investigation",
    w: [
      "Nagios collecte les logs Windows et Rsyslog dessine les sous-réseaux",
      "Ce sont deux versions d'un même disque cloud AWS",
      "Les deux servent uniquement aux sauvegardes"
    ],
    ex: "Retenez la paire simple : Nagios (supervision) = « est-ce que ça tourne là maintenant ? », Rsyslog (journalisation) = « que s'est-il passé dans les logs ? ».",
    say: "Nagios fait de la supervision en vérifiant en temps réel l'état des serveurs avec des alertes, tandis que Rsyslog centralise les journaux pour l'audit et l'analyse d'incidents."
  },
  {
    q: "Quel est le port réseau standard de Syslog / Rsyslog (en clair) ?",
    ex: "Syslog standard utilise le port 514 (UDP/TCP), et Syslog chiffré sur TLS utilise TCP 6514.",
    say: "Syslog utilise le port 514 par défaut, et le port TCP 6514 lorsqu'il est chiffré avec TLS."
  },
  {
    q: "Ligne « Cloud » : AWS (EC2, VPC, IAM, S3, RDS, CloudWatch). Quelle correspondance est EXACTE ?",
    c: "VPC = réseau virtuel ; IAM = identités et droits ; S3 = stockage objet (fichiers/backups) ; RDS = base de données managée",
    w: [
      "VPC = stockage de fichiers ; IAM = serveur virtuel ; S3 = base de données",
      "IAM = supervision ; S3 = réseau ; RDS = antivirus",
      "EC2 = messagerie ; CloudWatch = load balancer ; S3 = DNS"
    ],
    ex: "Les 6 briques de base d'AWS à distinguer sans hésitation.",
    say: "Sur AWS, EC2 fournit les serveurs virtuels, VPC le réseau privé, IAM les identités et permissions, S3 le stockage objet, RDS les bases managées et CloudWatch la supervision."
  },
  {
    q: "Quel est le rôle exact de Microsoft Entra ID (indiqué avec Microsoft 365 sur votre CV) ?",
    c: "L'annuaire d'identité cloud de Microsoft (ex-Azure AD) : connexion M365/SaaS, groupes, MFA, Accès Conditionnel et synchro hybride avec AD local via Entra Connect",
    w: [
      "Un remplacement local de Windows Server avec des OU et des GPO",
      "Un tableur concurrent d'Excel",
      "Un pare-feu pour switchs Cisco"
    ],
    ex: "Entra ID gère les identités cloud (OAuth/OIDC/SAML) sans OU ni GPO ; la gestion des postes cloud passe par Intune.",
    say: "Microsoft Entra ID est l'annuaire d'identité cloud de Microsoft 365 : il gère l'authentification, le MFA, l'accès conditionnel et la synchronisation hybride avec Active Directory via Entra Connect."
  },
  {
    q: "Comment résumer l'intérêt principal d'Ansible en 10 secondes ?",
    c: "Automatisation sans agent (agentless) via SSH (Linux) ou WinRM (Windows), déclarative en YAML et idempotente pour configurer des dizaines de serveurs de façon homogène",
    w: [
      "Un outil de tickets support comme GLPI",
      "Une base de données de mots de passe",
      "Un switch virtuel intégré à VMware ESXi"
    ],
    ex: "Aucun agent spécifique à installer sur les serveurs cibles : un accès SSH/WinRM suffit pour appliquer des playbooks versionnés sous Git.",
    say: "Ansible permet d'automatiser la configuration de dizaines de serveurs sans agent, via SSH ou WinRM, grâce à des playbooks YAML déclaratifs et idempotents."
  },
  {
    q: "Pourquoi GLPI est-il présent dans presque une entreprise sur deux en France ?",
    c: "Plateforme open-source de ticketing ITIL (incidents, demandes, problèmes), base de connaissances et inventaire automatisé du parc informatique (CMDB)",
    w: [
      "Un scanner d'audit Active Directory comme BloodHound",
      "Un protocole de routage dynamique comme OSPF",
      "Un outil de clonage disque comme Clonezilla"
    ],
    ex: "GLPI (Gestionnaire Libre de Parc Informatique) est la référence française en PME, collectivités et MSP.",
    say: "GLPI est la référence open-source en France pour la gestion de tickets ITIL — incidents, demandes et problèmes — ainsi que l'inventaire du parc informatique."
  },
  {
    q: "Sur votre CV : PowerShell, Python, Bash et SQL (PostgreSQL). Quand choisissez-vous chaque outil ?",
    c: "PowerShell pour Windows/AD/M365 ; Bash pour l'admin rapide Linux ; Python pour la logique avancée, les API et le parsing ; SQL pour interroger PostgreSQL",
    w: [
      "Bash uniquement pour AD Windows et PowerShell uniquement pour les bases de données",
      "SQL pour configurer Cisco et Python à la place d'un hyperviseur",
      "Les quatre outils sont identiques et interchangeables"
    ],
    ex: "Cette polyvalence montre que vous couvrez l'automatisation aussi bien sur Windows que sur Linux et les données.",
    say: "J'utilise PowerShell pour Windows, Active Directory et Microsoft 365, Bash pour l'administration rapide sous Linux, Python pour les scripts plus complexes ou les API, et SQL pour PostgreSQL."
  },
  {
    q: "En bas de votre CV figurent « SecNumacadémie (ANSSI) » et « CTF (Root-Me Pro, TryHackMe) ». Que répondez-vous si on vous interroge dessus ?",
    c: "SecNumacadémie est le MOOC officiel de sensibilisation/bases cybersécurité de l'ANSSI ; les CTF Root-Me et TryHackMe sont des challenges pratiques en bac à sable légal",
    w: [
      "SecNumacadémie est une licence Stormshield et CTF est un protocole de transfert",
      "Ce sont des projets commerciaux réalisés pour les clients d'ENVEA",
      "Ce sont des certifications niveau expert Cisco CCIE"
    ],
    ex: "Cela démontre votre curiosité personnelle et votre pratique continue de la sécurité hors cadre scolaire.",
    say: "SecNumacadémie est la formation officielle de l'ANSSI sur les fondamentaux cyber, et Root-Me ou TryHackMe me permettent de pratiquer régulièrement en environnement légal."
  },
  {
    q: "Test de confiance CV : choisissez 3 termes de votre ligne « Cloud & supervision » (AWS, Entra ID, Nagios, Rsyslog) et expliquez chacun en une phrase en français.",
    ans: "AWS est la plateforme cloud où j'ai travaillé avec EC2, VPC, IAM, S3, RDS et CloudWatch. Entra ID est l'annuaire d'identité cloud de Microsoft 365 gérant le MFA et l'accès conditionnel. Nagios supervise en temps réel la disponibilité des serveurs avec alertes, tandis que Rsyslog centralise les logs pour l'audit et l'investigation.",
    say: "AWS est la plateforme cloud avec EC2, VPC, IAM, S3, RDS et CloudWatch. Entra ID est l'annuaire cloud de Microsoft 365 pour les identités et le MFA. Nagios assure la supervision temps réel avec alertes, et Rsyslog centralise les journaux pour l'audit."
  }
];
