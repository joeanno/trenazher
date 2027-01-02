/* Французская версия всех карточек Модуля 8 (Windows Server и Active Directory, 29 карточек)
   и Модуля 10 (Виртуализация, хранилища, контейнеры, облако, 33 карточки).
   Индексы строго соответствуют порядку карточек в data/m08.js и data/m10.js (ID карточек SM-2 не меняются). */
globalThis.TFR = globalThis.TFR || {};

globalThis.TFR[8] = [
  // 0 (m)
  {
    q: "Quelle est la véritable frontière de sécurité dans Active Directory ?",
    c: "La forêt (forest)",
    w: [
      "Le domaine",
      "L'unité d'organisation (OU)",
      "Le site AD"
    ],
    ex: "Le domaine est une frontière de réplication et de politique de mots de passe par défaut, mais seule la forêt constitue la frontière de sécurité.",
    say: "Dans Active Directory, le domaine délimite la réplication et la politique de mots de passe, mais c'est bien la forêt qui constitue la véritable frontière de sécurité."
  },
  // 1 (m)
  {
    q: "À quoi servent les unités d'organisation (OU) dans Active Directory ?",
    c: "À déléguer l'administration et lier des stratégies de groupe (GPO)",
    w: [
      "À définir les permissions NTFS",
      "À séparer la réplication entre contrôleurs de domaine",
      "À héberger les zones DNS"
    ],
    ex: "On ne peut pas lier de GPO aux conteneurs par défaut CN=Users et CN=Computers ; il faut placer les objets dans des OU dédiées.",
    say: "Les unités d'organisation servent à déléguer l'administration et à appliquer des GPO, car on ne peut pas lier de stratégie de groupe aux conteneurs par défaut."
  },
  // 2 (m)
  {
    q: "Que représentent les sites dans Active Directory ?",
    c: "La topologie physique du réseau : sous-réseaux, réplication inter-sites et choix du contrôleur de domaine le plus proche",
    w: [
      "La structure logique des unités d'organisation (OU)",
      "La liste des zones DNS du domaine",
      "Les droits des administrateurs du domaine"
    ],
    ex: "Les sites reflètent l'architecture physique : chaque sous-réseau est associé à un site (ex. Paris 10.10.0.0/16, Lyon 10.20.0.0/16). Le poste contacte ainsi le DC le plus proche et la réplication inter-sites est planifiée.",
    say: "Les sites Active Directory décrivent la topologie physique du réseau : ils associent les sous-réseaux pour orienter chaque poste vers le contrôleur le plus proche et planifier la réplication."
  },
  // 3 (i)
  {
    q: "Comment s'appelle le fichier de base de données Active Directory sur un contrôleur de domaine ?",
    ex: "Le vol de NTDS.dit (via clichés instantanés VSS ou attaque DCSync) expose tous les condensats (hashes) de mots de passe du domaine.",
    say: "La base de données Active Directory est stockée dans le fichier NTDS point dit : son vol expose tous les hashes de mots de passe du domaine."
  },
  // 4 (i)
  {
    q: "Combien existe-t-il de rôles FSMO dans Active Directory ? (en chiffre)",
    a: ["5", "cinq"],
    ex: "2 rôles au niveau de la forêt (Schema Master, Domain Naming Master) et 3 au niveau du domaine (PDC Emulator, RID Master, Infrastructure Master).",
    say: "Active Directory compte cinq rôles FSMO : deux pour la forêt, Schema Master et Domain Naming Master, et trois par domaine, PDC Emulator, RID Master et Infrastructure Master."
  },
  // 5 (m)
  {
    q: "Quel rôle FSMO sert de référence horaire et traite les verrouillages de comptes ?",
    c: "PDC Emulator",
    w: [
      "RID Master",
      "Schema Master",
      "Infrastructure Master"
    ],
    ex: "L'événement de verrouillage de compte 4740 se consulte en priorité sur le PDC Emulator, qui reçoit aussi les changements de mots de passe.",
    say: "Le PDC Emulator est le rôle FSMO qui sert de référence horaire au domaine et qui centralise les verrouillages de comptes ainsi que les changements de mots de passe."
  },
  // 6 (i)
  {
    q: "Quelle commande permet d'afficher les détenteurs des rôles FSMO ?",
    ex: "Pour transférer proprement un rôle, on utilise Move-ADDirectoryServerOperationMasterRole ; la saisie forcée (-Force) ne s'utilise que si l'ancien DC est définitivement perdu.",
    say: "La commande netdom query fsmo affiche immédiatement quel contrôleur de domaine détient chaque rôle, et on les transfère proprement en PowerShell sans forcer sauf panne définitive."
  },
  // 7 (m)
  {
    q: "Quel serveur DNS doit-on configurer sur les postes clients d'un domaine Active Directory ?",
    c: "Uniquement les DNS des contrôleurs de domaine, les requêtes externes passant par des redirecteurs (forwarders)",
    w: [
      "8.8.8.8 en secondaire avec le DNS du contrôleur",
      "Le DNS du fournisseur d'accès Internet",
      "N'importe quel serveur DNS public"
    ],
    ex: "Les clients localisent les contrôleurs de domaine grâce aux enregistrements SRV d'AD, totalement inconnus des DNS publics comme 8.8.8.8.",
    say: "Les postes d'un domaine doivent pointer uniquement vers les DNS des contrôleurs de domaine pour résoudre les enregistrements SRV, tandis que les redirecteurs traitent les requêtes Internet."
  },
  // 8 (o)
  {
    q: "Placez les étapes du modèle AGDLP dans le bon ordre.",
    items: [
      "Comptes utilisateurs (Accounts)",
      "Groupe global de rôle (Global)",
      "Groupe local de domaine d'accès (Domain Local)",
      "Permissions sur la ressource (Permissions)"
    ],
    ex: "Dans le modèle AGDLP, on n'attribue jamais de droits NTFS directement à un compte utilisateur : tout passe par des groupes.",
    say: "Selon le modèle AGDLP, on place les comptes dans un groupe global de rôle, intégré dans un groupe local de domaine qui reçoit les permissions sur la ressource."
  },
  // 9 (m)
  {
    q: "Quelle est la meilleure pratique pour un compte de service dans Active Directory ?",
    c: "Utiliser un gMSA (Group Managed Service Account), dont le mot de passe est généré et renouvelé automatiquement",
    w: [
      "Un compte utilisateur classique avec mot de passe n'expirant jamais",
      "Un compte membre du groupe Domain Admins",
      "Le compte administrateur local du serveur"
    ],
    ex: "Un gMSA utilise un mot de passe complexe de 120 caractères renouvelé automatiquement par AD, éliminant le risque de Kerberoasting sur mot de passe faible.",
    say: "Pour un compte de service, le gMSA est idéal car Active Directory génère et renouvelle automatiquement un mot de passe très robuste, ce qui protège contre le Kerberoasting."
  },
  // 10 (o)
  {
    q: "Placez l'ordre d'application des GPO (LSDOU) du premier au dernier.",
    items: [
      "Local",
      "Site",
      "Domaine",
      "OU"
    ],
    ex: "En cas de conflit, la dernière GPO appliquée l'emporte (l'OU la plus proche de l'objet), sauf si une GPO supérieure est marquée Enforced.",
    say: "Les stratégies de groupe s'appliquent dans l'ordre LSDOU : local, site, domaine puis unité d'organisation, la dernière appliquée prenant le dessus sauf règle forcée."
  },
  // 11 (m)
  {
    q: "Quel est l'effet de l'option « Appliqué » (Enforced) sur une GPO ?",
    c: "Ses paramètres ne peuvent pas être écrasés plus bas et s'appliquent même en cas de blocage de l'héritage (Block Inheritance)",
    w: [
      "Elle désactive temporairement la GPO",
      "Elle limite la GPO uniquement aux administrateurs",
      "Elle accélère l'actualisation des GPO sur les postes"
    ],
    ex: "L'option Block Inheritance sur une OU bloque toutes les GPO héritées des niveaux supérieurs, à l'exception de celles marquées Enforced.",
    say: "Une GPO marquée Enforced est prioritaire : ses réglages ne peuvent plus être écrasés par les niveaux inférieurs et traversent même un blocage d'héritage."
  },
  // 12 (m)
  {
    q: "Une GPO contenant des réglages « Configuration ordinateur » est liée à une OU ne contenant que des utilisateurs. Que se passe-t-il ?",
    c: "Rien ne s'applique : la Configuration ordinateur ne vise que les objets ordinateurs présents dans l'OU",
    w: [
      "Elle s'applique automatiquement à tous les postes du domaine",
      "Elle s'applique dès l'ouverture de session de l'utilisateur",
      "Elle provoque une erreur de réplication SYSVOL"
    ],
    ex: "La Configuration ordinateur cible les objets postes dans l'OU, la Configuration utilisateur cible les comptes utilisateurs. S'il n'y a que des utilisateurs dans l'OU, les paramètres ordinateur sont ignorés (sauf traitement par bouclage côté machine).",
    say: "Une configuration ordinateur liée à une OU qui ne contient que des utilisateurs ne s'applique pas, car les réglages machine ciblent uniquement les objets ordinateurs."
  },
  // 13 (i)
  {
    q: "Quelle commande permet de générer un rapport HTML des GPO appliquées sur un poste ?",
    ex: "gpresult /h rapport.html génère un rapport complet en HTML, gpresult /r donne un résumé texte en console et gpupdate /force force l'actualisation des stratégies.",
    say: "La commande gpresult slash h génère un rapport HTML détaillé des GPO appliquées, tandis que gpresult slash r affiche un résumé rapide en ligne de commande."
  },
  // 14 (m)
  {
    q: "À quoi sert le traitement par bouclage (Loopback Processing) des GPO ?",
    c: "Appliquer des paramètres utilisateur selon l'OU de l'ordinateur où il se connecte (serveurs RDS/TSE, bornes kiosques)",
    w: [
      "Forcer l'exécution de chaque GPO deux fois au démarrage",
      "Assurer la réplication du dossier SYSVOL entre contrôleurs",
      "Remplacer les filtres WMI sur les stratégies"
    ],
    ex: "Normalement, la Configuration utilisateur dépend de l'OU de l'utilisateur. Le mode Loopback applique celle liée à l'OU du poste : Replace remplace les GPO utilisateur, Merge les fusionne en donnant priorité à l'OU de l'ordinateur.",
    say: "Le loopback processing applique des règles utilisateur en fonction de l'ordinateur sur lequel on se connecte, ce qui est indispensable pour les serveurs RDS ou les postes kiosques."
  },
  // 15 (m)
  {
    q: "Un dossier a les droits Partage (Share) = Lecture et NTFS = Modification. Que peut faire l'utilisateur via le réseau ?",
    c: "Lire uniquement — c'est toujours l'autorisation la plus restrictive des deux qui s'applique",
    w: [
      "Modifier et supprimer les fichiers",
      "Aucun accès du tout",
      "Contrôle total sur le dossier"
    ],
    ex: "À distance via le réseau, Windows combine Partage et NTFS en gardant le plus restrictif. En session locale sur le serveur, seuls les droits NTFS comptent : il pourrait modifier.",
    say: "Par le réseau, c'est toujours le droit le plus restrictif entre le partage et NTFS qui l'emporte : avec Lecture sur le partage et Modification en NTFS, l'utilisateur peut uniquement lire."
  },
  // 16 (m)
  {
    q: "Où définit-on généralement les permissions réelles sur un serveur de fichiers Windows ?",
    c: "Sur NTFS via des groupes, tout en laissant les droits de partage (Share) larges",
    w: [
      "Uniquement sur les droits de partage (Share)",
      "Directement dans une GPO d'ordinateur",
      "Dans les enregistrements DNS du serveur"
    ],
    ex: "Comme le plus restrictif s'applique, on laisse le partage ouvert à Utilisateurs authentifiés en Modification, et on gère la granularité fine en NTFS. L'ABE masque les dossiers inaccessibles.",
    say: "Sur un serveur de fichiers, on laisse le partage assez large pour les utilisateurs authentifiés et on contrôle finement les droits réels en NTFS grâce aux groupes."
  },
  // 17 (i)
  {
    q: "Quel est l'Event ID Windows indiquant qu'un compte utilisateur a été verrouillé ?",
    ex: "L'événement 4740 se recherche sur le PDC Emulator : le champ Caller Computer Name identifie la machine à l'origine du verrouillage.",
    say: "L'Event ID 4740 signale qu'un compte Active Directory a été verrouillé : on le consulte sur le PDC Emulator pour retrouver le poste fautif dans Caller Computer Name."
  },
  // 18 (i)
  {
    q: "Quel est l'Event ID Windows correspondant à un échec d'ouverture de session ?",
    ex: "4625 = échec de connexion, 4624 = connexion réussie. Vérifiez aussi le Logon Type : 3 pour une connexion réseau, 10 pour un accès Bureau à distance (RDP).",
    say: "L'Event ID 4625 enregistre un échec d'ouverture de session, alors que le 4624 indique un succès, avec le type de connexion 3 pour le réseau et 10 pour le RDP."
  },
  // 19 (i)
  {
    q: "Quel est l'Event ID Windows indiquant que le journal de sécurité (Security Log) a été effacé ?",
    ex: "L'Event ID 1102 est une alerte critique typique d'un attaquant effaçant ses traces. Il doit déclencher une alerte SIEM immédiate, d'où l'intérêt de centraliser les logs en continu.",
    say: "L'Event ID 1102 indique que le journal de sécurité a été effacé : c'est un signal critique d'effacement de traces qui doit immédiatement alerter le SIEM."
  },
  // 20 (i)
  {
    q: "Quel est l'Event ID Windows d'une demande de ticket de service Kerberos (TGS), utile pour détecter le Kerberoasting en RC4 ?",
    ex: "4769 = demande de ticket de service (TGS), 4768 = demande de TGT, 4771 = échec de pré-authentification Kerberos. Un pic de 4769 chiffrés en RC4 (0x17) trahit souvent un Kerberoasting.",
    say: "L'Event ID 4769 journalise une demande de ticket de service Kerberos TGS : un volume anormal de requêtes chiffrées en RC4 est un indice typique de Kerberoasting."
  },
  // 21 (x)
  {
    q: "Quels Event ID indiquent l'ajout d'un membre à un groupe de sécurité Active Directory ? (plusieurs réponses)",
    c: ["4728", "4732", "4756"],
    w: ["4624", "4688", "4740"],
    ex: "4728 pour un groupe de sécurité global, 4732 pour un groupe local et 4756 pour un groupe universel — à surveiller de près sur les groupes privilégiés.",
    say: "Les événements 4728, 4732 et 4756 tracent respectivement l'ajout d'un membre dans un groupe de sécurité global, local ou universel, ce qui est essentiel à surveiller sur les groupes administrateurs."
  },
  // 22 (mC)
  {
    q: "Quelle est la règle d'or du modèle de cloisonnement par niveaux (Tiering) dans Active Directory ?",
    c: "Un compte de niveau N ne s'authentifie jamais sur une machine d'un niveau inférieur (moins sensible)",
    w: [
      "Un administrateur du domaine travaille depuis son poste bureautique habituel",
      "Tous les administrateurs partagent un seul groupe d'administration",
      "Le Tier 0 regroupe les postes utilisateurs et imprimantes"
    ],
    ex: "Tier 0 = contrôleurs de domaine, PKI AD CS, Entra Connect ; Tier 1 = serveurs applicatifs ; Tier 2 = postes utilisateurs. Un admin Tier 0 ne se connecte jamais sur un poste Tier 2 afin d'éviter le vol de ses identifiants en mémoire.",
    say: "Dans le modèle de tiering Active Directory, un compte privilégié d'un niveau donné ne s'authentifie jamais sur une machine d'un niveau inférieur pour éviter le vol d'identifiants."
  },
  // 23 (mC)
  {
    q: "À quoi sert LAPS (Local Administrator Password Solution) ?",
    c: "Générer et renouveler automatiquement un mot de passe administrateur local unique sur chaque poste",
    w: [
      "Chiffrer les disques durs à la place de BitLocker",
      "Bloquer les clés USB par stratégie de groupe",
      "Synchroniser les mots de passe AD vers Microsoft Entra ID"
    ],
    ex: "Sans LAPS, un même mot de passe administrateur local partagé sur tout le parc permet à un attaquant de pivoter sur tous les postes par Pass-the-Hash.",
    say: "LAPS attribue à chaque poste un mot de passe administrateur local unique et renouvelé automatiquement, ce qui bloque les mouvements latéraux par Pass-the-Hash."
  },
  // 24 (mC)
  {
    q: "Quelles protections apporte le groupe Active Directory « Protected Users » ?",
    c: "Interdiction de NTLM et de la délégation Kerberos, TGT limité à 4 heures et aucune mise en cache locale des identifiants",
    w: [
      "Accès administrateur automatique sur tous les serveurs du domaine",
      "Suppression de l'expiration du mot de passe",
      "Contournement du MFA sur les applications cloud"
    ],
    ex: "Protected Users interdit NTLM, DES/RC4, la délégation et le cache d'identifiants, avec un TGT de 4 h. À réserver aux comptes administrateurs humains : n'y placez jamais de comptes de service ni d'ordinateurs.",
    say: "Le groupe Protected Users renforce les comptes administrateurs humains en interdisant NTLM, la délégation Kerberos et le cache d'identifiants, tout en limitant la durée du TGT à quatre heures."
  },
  // 25 (xC)
  {
    q: "Quelles vulnérabilités recherche-t-on lors d'un audit de sécurité Active Directory ? (plusieurs réponses)",
    c: [
      "Comptes avec SPN et mot de passe faible (Kerberoasting)",
      "Délégations sans contrainte (Unconstrained Delegation)",
      "Mots de passe stockés dans les GPP (cpassword)",
      "ACL trop permissives (GenericAll, WriteDACL)"
    ],
    w: [
      "Déploiement actif de LAPS sur les postes",
      "Utilisation de comptes gMSA pour les services"
    ],
    ex: "On s'appuie sur des outils de référence comme PingCastle, BloodHound, Purple Knight et ORADAD (ANSSI) pour cartographier ces failles.",
    say: "Un audit Active Directory avec PingCastle et BloodHound traque les comptes sensibles au Kerberoasting, les délégations sans contrainte, les anciens mots de passe GPP et les ACL trop permissives."
  },
  // 26 (mC)
  {
    q: "Quelle est la principale différence entre Microsoft Entra ID et Active Directory on-premise (AD DS) ?",
    c: "Entra ID est un annuaire d'identité cloud orienté SaaS (OAuth, OIDC, SAML), sans OU ni GPO",
    w: [
      "C'est simplement un serveur AD DS installé sur une VM Azure",
      "C'est le service de résolution DNS de Microsoft",
      "C'est l'antivirus cloud de Microsoft 365"
    ],
    ex: "En environnement hybride, Microsoft Entra Connect synchronise AD DS avec Entra ID ; les postes sont gérés via Intune et les accès sécurisés par l'Accès Conditionnel (Conditional Access).",
    say: "Microsoft Entra ID est un annuaire d'identité cloud basé sur OAuth, OIDC et SAML, sans OU ni GPO, que l'on couple à Intune et à l'accès conditionnel."
  },
  // 27 (q)
  {
    q: "Comment organiseriez-vous les droits d'accès sur un serveur de fichiers dans un domaine Active Directory ?",
    ans: "J'applique le modèle AGDLP : les utilisateurs sont placés dans des groupes globaux métiers (ex. GG_Compta), imbriqués dans des groupes locaux de domaine liés aux ressources (DL_Compta_RW ou RO), et les droits NTFS sont attribués uniquement à ces groupes DL, jamais directement à un utilisateur. Je laisse le partage (Share) large pour Utilisateurs authentifiés en Modification et j'applique les restrictions réelles en NTFS, car le plus restrictif des deux l'emporte. J'active l'ABE pour masquer les dossiers non autorisés, j'utilise DFS pour un espace de noms unifié et FSRM pour les quotas, avec un audit régulier des membres et la journalisation sur les dossiers sensibles.",
    say: "J'organise les accès selon le modèle AGDLP en attribuant les droits NTFS uniquement aux groupes locaux de domaine, avec un partage large, l'ABE activé et un audit régulier des membres."
  },
  // 28 (q)
  {
    q: "Expliquez comment vous mèneriez un audit de sécurité Active Directory.",
    ans: "Je commence par cadrer le périmètre et obtenir une autorisation écrite. Ensuite, je collecte les données avec PingCastle pour le score global de maturité, BloodHound pour identifier les chemins d'attaque vers Domain Admins, ainsi qu'ORADAD et les guides de l'ANSSI. J'examine les groupes privilégiés, les comptes exposés au Kerberoasting ou à l'AS-REP Roasting, les délégations, les mots de passe n'expirant pas, l'ancienneté du compte krbtgt, les GPP cpassword, les ACL, les modèles AD CS, les comptes inactifs, LAPS, NTLMv1, la signature SMB et la journalisation. Je restitue un rapport priorisé avec des quick wins (LAPS, gMSA, nettoyage des groupes), puis le tiering et Protected Users, avant de relancer une mesure pour prouver le gain avant et après.",
    say: "Après cadrage, j'utilise PingCastle, BloodHound et les guides ANSSI pour identifier les failles, puis je priorise LAPS, gMSA et le nettoyage des groupes avant le tiering et une mesure finale."
  }
];

globalThis.TFR[10] = [
  // 0 (m)
  {
    q: "Qu'est-ce qu'un hyperviseur de type 1 (bare-metal) ?",
    c: "Un hyperviseur installé directement sur le matériel physique : VMware ESXi, Microsoft Hyper-V, Proxmox (KVM)",
    w: [
      "Un logiciel installé au-dessus de Windows, comme VirtualBox",
      "Un moteur d'exécution de conteneurs comme Docker",
      "Un simulateur d'équipements réseau"
    ],
    ex: "Les hyperviseurs de type 1 sont utilisés en production ; ceux de type 2 (VirtualBox, VMware Workstation) tournent sur un OS hôte et servent surtout aux labs.",
    say: "Un hyperviseur de type 1, comme ESXi, Hyper-V ou Proxmox, s'installe directement sur le matériel pour la production, contrairement au type 2 comme VirtualBox qui tourne sur un système hôte."
  },
  // 1 (m)
  {
    q: "Un instantané (snapshot) de machine virtuelle est-il une sauvegarde ?",
    c: "Non : il dépend du disque virtuel d'origine et réside sur le même stockage",
    w: [
      "Oui, c'est une sauvegarde complète et indépendante",
      "Oui, à condition de le conserver plus d'une semaine",
      "Oui, si la machine virtuelle est éteinte"
    ],
    ex: "Un snapshot sert uniquement de point de retour rapide avant une mise à jour ; des chaînes longues dégradent en plus les performances et saturent le datastore.",
    say: "Non, un snapshot n'est pas une sauvegarde : il dépend du disque d'origine sur le même stockage et sert uniquement de point de retour temporaire avant une modification."
  },
  // 2 (m)
  {
    q: "Que permettent vMotion (VMware) et Live Migration (Hyper-V) ?",
    c: "Déplacer à chaud une machine virtuelle en fonctionnement vers un autre hôte, sans coupure de service",
    w: [
      "Redémarrer automatiquement une VM après la panne d'un serveur",
      "Effectuer une sauvegarde externalisée de la VM",
      "Cloner une VM à partir d'un modèle"
    ],
    ex: "À bien distinguer : vMotion / Live Migration = déplacement à chaud pour maintenance ; HA = redémarrage après panne ; DRS = équilibrage automatique de charge.",
    say: "vMotion sous VMware et Live Migration sous Hyper-V déplacent à chaud une machine virtuelle active vers un autre hôte sans aucune coupure de service, idéal pour la maintenance."
  },
  // 3 (m)
  {
    q: "Pourquoi isole-t-on strictement les interfaces d'administration ESXi dans un VLAN dédié ?",
    c: "Les rançongiciels ciblent directement les hyperviseurs afin de chiffrer toutes les machines virtuelles d'un seul coup",
    w: [
      "Pour accélérer le débit de vMotion",
      "Parce que la licence VMware l'impose techniquement",
      "Uniquement pour économiser des adresses IP publiques"
    ],
    ex: "On complète cet isolement réseau par le MFA, des comptes dédiés hors domaine AD de production, les correctifs de sécurité et le mode Lockdown.",
    say: "On place les interfaces d'administration ESXi dans un VLAN d'administration dédié, car les ransomwares ciblent les hyperviseurs pour chiffrer toutes les machines virtuelles d'un seul coup."
  },
  // 4 (m)
  {
    q: "Quelle est la différence fondamentale entre un SAN et un NAS ?",
    c: "Le SAN expose du stockage en mode bloc (LUN), tandis que le NAS partage des fichiers sur le réseau",
    w: [
      "Le SAN sert au partage de fichiers et le NAS au stockage en mode bloc",
      "Ce sont deux synonymes pour une baie de disques",
      "Le NAS est systématiquement plus rapide qu'un SAN"
    ],
    ex: "Un SAN (Fibre Channel, iSCSI) présente des LUN bruts formatés par le serveur — idéal pour les VM et bases de données. Un NAS (SMB, NFS) expose des partages de fichiers prêts à l'emploi.",
    say: "Le SAN fournit du stockage en mode bloc via des LUN en Fibre Channel ou iSCSI pour les VM et bases, tandis que le NAS partage des fichiers via SMB ou NFS."
  },
  // 5 (i)
  {
    q: "Quel est le port TCP standard du protocole de stockage iSCSI ?",
    ex: "Le protocole iSCSI utilise le port TCP 3260. On isole toujours le trafic de stockage sur un réseau ou un VLAN dédié, sans routage vers les utilisateurs.",
    say: "Le protocole iSCSI utilise le port TCP 3260, et son trafic de stockage doit toujours être isolé dans un VLAN dédié."
  },
  // 6 (m)
  {
    q: "Comment fonctionne le RAID 1 ?",
    c: "En miroir (mirroring) : les données sont dupliquées sur deux disques, tolérant la panne d'un disque",
    w: [
      "Par entrelacement (striping) sans aucune redondance",
      "Par entrelacement avec une seule parité répartie",
      "Avec une double parité sur au moins quatre disques"
    ],
    ex: "Le RAID 1 offre 50 % de capacité utile et assure la continuité en cas de panne matérielle, mais ce n'est pas une sauvegarde : une suppression ou un chiffrement touche instantanément les deux disques.",
    say: "Le RAID 1 fonctionne en miroir sur deux disques et tolère la panne d'un disque avec 50 pour cent de capacité utile, mais il ne remplace jamais une sauvegarde."
  },
  // 7 (m)
  {
    q: "Combien de disques peuvent tomber en panne simultanément dans une grappe RAID 6 sans perte de données ?",
    c: "2",
    w: [
      "1",
      "0",
      "La moitié des disques"
    ],
    ex: "Le RAID 6 repose sur une double parité : il nécessite au minimum 4 disques et offre une capacité utile de (N − 2) disques.",
    say: "Une grappe RAID 6 repose sur une double parité avec au minimum quatre disques : elle tolère la perte simultanée de deux disques sans interruption des données."
  },
  // 8 (i)
  {
    q: "Vous avez 6 disques de 4 To en RAID 5. Quelle est la capacité utile en To ?",
    a: ["20", "20 to", "20to", "20 tb", "20tb"],
    ex: "En RAID 5, l'équivalent d'un disque sert à la parité : (6 − 1) × 4 To = 20 To. Il tolère 1 panne, mais sur des disques de grande capacité la reconstruction est longue et risquée : on préfère souvent RAID 6 ou RAID 10.",
    say: "En RAID 5, on perd la capacité d'un disque pour la parité : avec six disques de quatre téraoctets, la capacité utile est donc de vingt téraoctets."
  },
  // 9 (i)
  {
    q: "Quel est le nombre minimum de disques requis pour créer un RAID 5 ?",
    a: ["3", "trois"],
    ex: "RAID 5 exige au minimum 3 disques (données + 1 parité). À retenir aussi : RAID 1 = 2 disques, RAID 6 = 4 disques minimum, RAID 10 = 4 disques minimum.",
    say: "Le RAID 5 demande au minimum trois disques pour répartir les données et la parité, contre deux disques pour le RAID 1 et quatre au minimum pour les RAID 6 et 10."
  },
  // 10 (m)
  {
    q: "Le RAID protège-t-il contre une attaque par rançongiciel (ransomware) ?",
    c: "Non : le RAID assure la disponibilité matérielle, pas la sauvegarde ; le chiffrement se propage aussitôt à tous les disques",
    w: [
      "Oui, dès que l'on utilise un RAID 6 à double parité",
      "Oui, si les disques sont configurés en miroir RAID 1",
      "Oui, à condition que le RAID soit hébergé sur un SAN"
    ],
    ex: "Contre un rançongiciel, il faut de vraies sauvegardes respectant la règle 3-2-1-1-0, idéalement immuables et hors ligne.",
    say: "Non, le RAID assure uniquement la disponibilité face aux pannes matérielles : un rançongiciel chiffrera immédiatement les données sur toute la grappe, d'où le besoin de sauvegardes immuables."
  },
  // 11 (m)
  {
    q: "Quelle est la différence principale entre un conteneur et une machine virtuelle (VM) ?",
    c: "Les conteneurs partagent le noyau de l'hôte, alors que chaque VM embarque son propre système d'exploitation sur un hyperviseur",
    w: [
      "Un conteneur embarque toujours un système d'exploitation complet avec son propre noyau",
      "Une machine virtuelle est plus légère et démarre plus vite qu'un conteneur",
      "Les conteneurs ne fonctionnent que dans le cloud public"
    ],
    ex: "L'isolation d'un conteneur est moins forte que celle d'une VM, mais il consomme beaucoup moins de ressources et démarre en quelques millisecondes.",
    say: "Les conteneurs partagent le noyau du système hôte, ce qui les rend beaucoup plus légers et rapides à démarrer qu'une machine virtuelle, qui embarque tout son propre système d'exploitation."
  },
  // 12 (x)
  {
    q: "Quelles sont les bonnes pratiques de sécurité pour les conteneurs ? (plusieurs réponses)",
    c: [
      "Ne pas exécuter le conteneur en tant que root",
      "Scanner les images de vulnérabilités (ex. Trivy)",
      "Utiliser des images officielles minimales (Alpine, distroless)",
      "Ne jamais intégrer de secrets dans l'image"
    ],
    w: [
      "Lancer les conteneurs avec l'option --privileged",
      "Monter /var/run/docker.sock dans le conteneur"
    ],
    ex: "On ajoute également des limites de ressources (CPU/RAM) et un système de fichiers monté en lecture seule (read-only).",
    say: "Pour sécuriser des conteneurs, on évite l'exécution en root, on utilise des images minimales scannées avec Trivy, on exclut les secrets des images et on interdit le mode privilégié."
  },
  // 13 (m)
  {
    q: "Quels mécanismes du noyau Linux permettent l'isolation et le contrôle des conteneurs ?",
    c: "Les namespaces et les cgroups",
    w: [
      "SELinux et iptables",
      "LVM et le RAID logiciel",
      "systemd et cron"
    ],
    ex: "Les namespaces isolent ce que voit le conteneur (processus, réseau, fichiers), tandis que les cgroups limitent les ressources qu'il peut consommer (CPU, mémoire).",
    say: "Les conteneurs reposent sur deux mécanismes du noyau Linux : les namespaces pour isoler l'environnement du processus, et les cgroups pour plafonner le CPU et la mémoire."
  },
  // 14 (m)
  {
    q: "Qu'est-ce que le modèle cloud SaaS (Software as a Service) ?",
    c: "Une application prête à l'emploi entièrement gérée par le fournisseur (ex. Microsoft 365)",
    w: [
      "Des machines virtuelles et réseaux bruts loués dans le cloud",
      "Une plateforme managée pour déployer son propre code",
      "L'infrastructure réseau physique du fournisseur cloud"
    ],
    ex: "Repères rapides : IaaS = machines virtuelles et réseaux (EC2, VPC) ; PaaS = plateforme managée (RDS, App Service) ; SaaS = logiciel clé en main (Microsoft 365).",
    say: "En mode SaaS, comme Microsoft 365, le fournisseur gère toute l'application prête à l'emploi, tandis que l'IaaS fournit des machines virtuelles et le PaaS une plateforme managée."
  },
  // 15 (m)
  {
    q: "Dans le cloud, qu'est-ce qui reste TOUJOURS sous la responsabilité du client, quel que soit le modèle (IaaS, PaaS, SaaS) ?",
    c: "Les données, les identités et la gestion des accès",
    w: [
      "La sécurité physique des datacenters",
      "La maintenance de l'hyperviseur",
      "L'infrastructure réseau matérielle du fournisseur"
    ],
    ex: "C'est le principe clé du modèle de responsabilité partagée : le fournisseur protège le cloud, mais le client reste responsable de ses données et des droits d'accès.",
    say: "Quel que soit le modèle cloud choisi, IaaS, PaaS ou SaaS, le client reste toujours responsable de ses données, de ses comptes utilisateurs et de la gestion des accès."
  },
  // 16 (m)
  {
    q: "Qu'est-ce qu'une Availability Zone (AZ) dans AWS ?",
    c: "Un datacenter physiquement isolé (ou un groupe de datacenters) au sein d'une même région AWS",
    w: [
      "Un pays entier couvert par AWS",
      "Un sous-réseau privé à l'intérieur d'un VPC",
      "Un pare-feu virtuel attaché aux instances EC2"
    ],
    ex: "Chaque AZ dispose de sa propre alimentation, refroidissement et connectivité. Pour assurer la haute disponibilité, on déploie ses ressources sur au moins deux AZ.",
    say: "Une Availability Zone AWS est un datacenter physiquement isolé au sein d'une région : déployer ses ressources sur au moins deux zones garantit la haute disponibilité."
  },
  // 17 (m)
  {
    q: "Qu'est-ce qu'un Security Group dans AWS ?",
    c: "Un pare-feu avec état (stateful) au niveau de l'instance, n'acceptant que des règles d'autorisation (Allow)",
    w: [
      "Un filtre sans état (stateless) au niveau du sous-réseau avec règles Deny",
      "Un groupe d'utilisateurs IAM partageant des permissions",
      "Une passerelle VPN site à site"
    ],
    ex: "Ne pas confondre avec une NACL (Network ACL), qui est sans état (stateless), s'applique au niveau du sous-réseau et supporte les règles Allow et Deny.",
    say: "Un Security Group AWS est un pare-feu stateful appliqué aux instances avec uniquement des règles d'autorisation, contrairement à la NACL qui est stateless au niveau du sous-réseau."
  },
  // 18 (m)
  {
    q: "Comment une instance EC2 placée dans un sous-réseau privé accède-t-elle à Internet pour télécharger ses mises à jour ?",
    c: "Via une NAT Gateway déployée dans un sous-réseau public",
    w: [
      "Directement via l'Internet Gateway sans IP publique",
      "Elle ne peut en aucun cas accéder à Internet",
      "En ouvrant un Security Group vers 0.0.0.0/0 uniquement"
    ],
    ex: "La table de routage du sous-réseau privé envoie la route par défaut 0.0.0.0/0 vers la NAT Gateway : les connexions sortantes fonctionnent, mais aucune connexion entrante depuis Internet ne peut joindre l'instance.",
    say: "Une instance EC2 en sous-réseau privé sort vers Internet via une NAT Gateway située dans un sous-réseau public, ce qui bloque toute connexion entrante directe depuis Internet."
  },
  // 19 (i)
  {
    q: "Quel service AWS journalise tous les appels API sur le compte (qui a fait quoi, quand et depuis où) ?",
    ex: "AWS CloudTrail doit être activé dans toutes les régions et ses journaux archivés dans un compte de sécurité dédié et immuable.",
    say: "AWS CloudTrail enregistre tous les appels API pour savoir exactement qui a fait quoi sur le compte : il faut l'activer dans toutes les régions et isoler ses journaux."
  },
  // 20 (m)
  {
    q: "Qu'est-ce qu'un rôle IAM dans AWS ?",
    c: "Un ensemble de permissions assumées temporairement par un service ou un utilisateur, sans clés d'accès permanentes",
    w: [
      "Une paire de clés d'accès statiques stockées dans le code",
      "Un pare-feu réseau virtuel sur un VPC",
      "Une famille matérielle d'instances EC2"
    ],
    ex: "Un rôle IAM fournit des identifiants temporaires renouvelés automatiquement (via STS). C'est beaucoup plus sûr que des clés d'accès longue durée qui risquent de fuiter dans Git ou des scripts.",
    say: "Un rôle IAM accorde des permissions temporaires avec des identifiants renouvelés automatiquement, ce qui évite d'utiliser des clés d'accès permanentes risquant de fuiter dans Git."
  },
  // 21 (x)
  {
    q: "Quelles sont les erreurs de sécurité les plus fréquentes dans le cloud ? (plusieurs réponses)",
    c: [
      "Un bucket S3 exposé publiquement",
      "Le port SSH ouvert à tout Internet (0.0.0.0/0)",
      "Des clés d'accès AWS publiées dans un dépôt GitHub",
      "Le compte root sans authentification MFA"
    ],
    w: [
      "Activation de CloudTrail sur toutes les régions",
      "Chiffrement activé par défaut sur les buckets S3"
    ],
    ex: "Des outils comme Prowler, ScoutSuite ou AWS Security Hub (référentiel CIS) permettent d'auditer automatiquement ces mauvaises configurations.",
    say: "Les erreurs cloud classiques sont un bucket S3 public, le port SSH ouvert à tout Internet, des clés exposées sur GitHub et un compte root sans MFA."
  },
  // 22 (mC)
  {
    q: "Qu'est-ce que la qualification SecNumCloud en France ?",
    c: "Une qualification délivrée par l'ANSSI attestant un très haut niveau de sécurité et de souveraineté pour les fournisseurs cloud",
    w: [
      "Un service de chiffrement propre à AWS",
      "Une certification internationale ISO dédiée uniquement aux climatiseurs de datacenters",
      "Un antivirus souverain développé pour Windows"
    ],
    ex: "SecNumCloud est exigée en France pour l'hébergement de données sensibles, notamment dans le secteur public (doctrine Cloud au centre) et les OIV.",
    say: "SecNumCloud est la qualification de l'ANSSI qui garantit un très haut niveau de sécurité et de protection juridique pour les fournisseurs cloud hébergeant des données sensibles en France."
  },
  // 23 (mC)
  {
    q: "Des clés d'accès AWS viennent de fuiter sur un dépôt GitHub public. Quelle est votre toute première action ?",
    c: "Désactiver ou révoquer immédiatement la clé compromise dans IAM",
    w: [
      "Supprimer le dépôt GitHub et considérer l'incident clos",
      "Changer uniquement le mot de passe du compte root",
      "Attendre la facture mensuelle pour vérifier s'il y a eu abus"
    ],
    ex: "Les bots scannent GitHub en quelques secondes : supprimer le dépôt ne suffit pas. Après révocation immédiate, analysez CloudTrail, supprimez les ressources créées par l'attaquant et contrôlez les coûts.",
    say: "En cas de fuite de clés AWS sur GitHub, le premier réflexe est de révoquer immédiatement la clé dans IAM, puis d'auditer CloudTrail et les ressources créées."
  },
  // 24 (q)
  {
    q: "Expliquez le modèle de responsabilité partagée (Shared Responsibility) dans le cloud.",
    ans: "Le fournisseur cloud est responsable de la sécurité DU cloud : datacenters, matériel physique, réseau sous-jacent et hyperviseur. Le client est responsable de la sécurité DANS le cloud, selon un curseur qui dépend du modèle. En IaaS, le client gère l'OS, les correctifs, les applications, le VPC et les Security Groups. En PaaS, le fournisseur administre l'OS et la plateforme, tandis que le client gère son application, sa configuration et ses accès. En SaaS, le fournisseur opère presque tout, mais les données, les identités, le MFA et les droits d'accès restent toujours sous la responsabilité du client. La majorité des incidents cloud viennent d'erreurs de configuration côté client.",
    say: "Le fournisseur assure la sécurité du cloud, datacenters et hyperviseur, tandis que le client gère la sécurité dans le cloud, et reste toujours responsable de ses données et de ses accès."
  },
  // 25 (q)
  {
    q: "Comment sécuriseriez-vous un compte AWS et son architecture réseau ?",
    ans: "Je protège le compte root avec MFA, sans aucune clé d'accès, et je ne l'utilise jamais au quotidien. Côté IAM, j'impose le SSO ou des comptes avec MFA, des rôles temporaires au lieu de clés statiques et le moindre privilège. Pour le réseau, je déploie un VPC sur au moins deux zones de disponibilité avec sous-réseaux publics (uniquement load balancer et NAT Gateway) et privés (serveurs et bases). Les Security Groups n'autorisent que les flux strictement nécessaires, sans SSH ouvert sur Internet : j'utilise AWS Systems Manager Session Manager ou un bastion. Je verrouille S3 avec Block Public Access, chiffrement KMS et versioning, j'active CloudTrail dans toutes les régions, GuardDuty, Security Hub, AWS Config et des alertes budgétaires, avec sauvegardes isolées dans un autre compte et audits réguliers via Prowler.",
    say: "Je sécurise AWS en verrouillant le compte root avec MFA, en utilisant des rôles IAM au moindre privilège, des sous-réseaux privés sans SSH exposé, S3 chiffré, CloudTrail et GuardDuty."
  },
  // 26 (m)
  {
    q: "Quelle est la différence entre ESXi et vCenter dans VMware vSphere ?",
    c: "ESXi est l'hyperviseur installé sur chaque serveur physique ; vCenter est la console centrale qui administre l'ensemble du cluster",
    w: [
      "vCenter est l'hyperviseur et ESXi est l'interface web de gestion",
      "Ce sont deux noms pour le même logiciel selon la licence",
      "ESXi fonctionne uniquement dans le cloud public"
    ],
    ex: "Sans vCenter, chaque hôte ESXi s'administre individuellement, mais toutes les fonctionnalités de cluster (vMotion, HA, DRS, vDS) nécessitent vCenter.",
    say: "Dans VMware vSphere, ESXi est l'hyperviseur installé sur chaque serveur physique, tandis que vCenter est la console centrale indispensable pour gérer le cluster, vMotion, HA et DRS."
  },
  // 27 (m)
  {
    q: "Quelle est la différence entre VMware HA et VMware DRS ?",
    c: "HA redémarre les VM sur un autre hôte en cas de panne serveur ; DRS équilibre automatiquement la charge CPU et RAM via vMotion",
    w: [
      "HA déplace les VM à chaud sans coupure et DRS effectue les sauvegardes",
      "DRS ne se déclenche qu'en cas de panne matérielle d'un hôte",
      "Ce sont deux appellations synonymes"
    ],
    ex: "vMotion = migration à chaud sans coupure (maintenance) ; HA = redémarrage après panne (coupure de quelques minutes) ; DRS = équilibrage automatique. Les trois s'appuient sur un stockage partagé.",
    say: "VMware HA redémarre automatiquement les machines virtuelles sur un autre serveur après une panne, tandis que DRS répartit dynamiquement la charge CPU et RAM grâce à vMotion."
  },
  // 28 (m)
  {
    q: "Quelle est la différence entre un disque « Thin » (dynamique) et « Thick » (épais) sur un datastore ?",
    c: "Thin n'alloue l'espace disque qu'au fur et à mesure des écritures ; Thick réserve immédiatement toute la taille définie",
    w: [
      "Le mode Thin ne fonctionne que sur des baies SSD",
      "Un disque Thick ne peut pas être migré avec vMotion",
      "Le mode Thin compresse et chiffre automatiquement la VM"
    ],
    ex: "Le Thin Provisioning optimise l'espace de stockage, mais impose de superviser de près l'espace libre du datastore afin d'éviter la saturation qui mettrait les VM en pause.",
    say: "Le thin provisioning n'alloue l'espace qu'au fil des écritures pour économiser le stockage, tandis que le thick réserve toute la capacité d'emblée : il faut donc surveiller la saturation du datastore."
  },
  // 29 (m)
  {
    q: "Quels sont les trois types de commutateurs virtuels (vSwitch) disponibles dans Hyper-V ?",
    c: "Externe (accès au réseau physique), Interne (communication hôte ↔ VM) et Privé (uniquement entre VM)",
    w: [
      "Access, Trunk et Hybride",
      "NAT, Bridge et DMZ",
      "Public, Protégé et Isolé"
    ],
    ex: "Un vSwitch Externe s'appuie sur une carte réseau physique ; Interne relie les VM entre elles et à l'hôte ; Privé isole totalement les VM de l'hôte et du réseau extérieur.",
    say: "Hyper-V propose trois types de commutateurs virtuels : Externe pour sortir sur le réseau physique, Interne pour relier les VM et l'hôte, et Privé uniquement entre machines virtuelles."
  },
  // 30 (m)
  {
    q: "Comment s'appellent les instantanés de VM dans Hyper-V et quelle règle essentielle faut-il respecter ?",
    c: "Les Checkpoints (points de contrôle) : un point de retour temporaire avant mise à jour, jamais un remplacement de sauvegarde",
    w: [
      "Les Snapshots : une sauvegarde complète utilisable à long terme",
      "Les Shadow Copies : stockées automatiquement sur un serveur distant",
      "Les Replicas : une copie synchrone des disques"
    ],
    ex: "Comme les snapshots VMware, les Checkpoints créent des disques de différenciation liés au VHDX d'origine : conservés trop longtemps, ils dégradent les performances et consomment beaucoup d'espace.",
    say: "Dans Hyper-V, les instantanés s'appellent des Checkpoints : ils servent de point de retour temporaire avant une intervention, mais ne remplacent jamais une vraie sauvegarde."
  },
  // 31 (m)
  {
    q: "À quoi sert la fonctionnalité Hyper-V Replica ?",
    c: "Répliquer de façon asynchrone une VM vers un autre serveur ou un site de secours pour le PRA (Plan de Reprise d'Activité)",
    w: [
      "Déplacer une VM à chaud sans coupure au sein d'un même cluster",
      "Remplacer le RAID matériel sur les disques du serveur",
      "Agréger plusieurs cartes réseau en LACP"
    ],
    ex: "L'envoi périodique des modifications (toutes les 30 s, 5 min ou 15 min) prépare une reprise rapide en cas de sinistre sur le site principal ; pour déplacer à chaud dans un cluster, on utilise Live Migration.",
    say: "Hyper-V Replica réplique de manière asynchrone une machine virtuelle vers un autre serveur ou site de secours afin d'assurer le plan de reprise d'activité, contrairement à Live Migration qui déplace à chaud."
  },
  // 32 (q)
  {
    q: "Expliquez l'architecture VMware vSphere (ESXi, vCenter, datastore, vSwitch, vMotion, HA, DRS) et comparez-la à Hyper-V.",
    ans: "Dans VMware vSphere, ESXi est l'hyperviseur de type 1 installé sur chaque serveur physique et vCenter est la console centrale qui pilote le cluster. Les disques virtuels résident sur des datastores partagés (SAN ou NAS), tandis que les vSwitch et groupes de ports distribuent le réseau et les VLAN. vMotion migre une VM à chaud sans coupure, HA la redémarre sur un autre hôte après une panne serveur et DRS équilibre automatiquement la charge. Les snapshots restent des points de retour courts, jamais des sauvegardes. En face, Microsoft Hyper-V est aussi un hyperviseur de type 1 utilisant des disques VHDX, trois types de vSwitch (Externe, Interne, Privé), des Checkpoints, Live Migration et Hyper-V Replica pour le PRA. Dans les deux cas, les consoles d'administration sont strictement isolées dans un VLAN d'administration.",
    say: "VMware vSphere associe ESXi et vCenter avec datastores partagés, vMotion, HA et DRS, face à Hyper-V avec VHDX, Checkpoints, Live Migration et Replica, toujours administrés dans un VLAN dédié."
  }
];
