/* Французская версия всех карточек Модуля 22 (34 карточки) и Модуля 28 (25 карточек).
   Индексы строго соответствуют порядку карточек в data/m22.js и data/m28.js (ID карточек SM-2 не меняются). */
globalThis.TFR = globalThis.TFR || {};

// ---------- Модуль 22 (0..33): Microsoft 365 и Entra ID ----------
globalThis.TFR[22] = [
  {
    q: "Quelle méthode d'authentification Microsoft recommande-t-il par défaut pour une identité hybride (Entra Connect) ?",
    c: "PHS (Password Hash Synchronization) — la synchronisation du hachage des mots de passe",
    w: [
      "PTA (Pass-through Authentication) — authentification directe via un agent local",
      "La fédération via AD FS",
      "Des mots de passe cloud distincts sans aucune synchronisation"
    ],
    ex: "PHS est la méthode la plus simple et résiliente : la connexion continue de fonctionner même si l'AD local tombe, et Entra ID détecte les identifiants compromis. Ce n'est pas le hash NT brut qui part dans le cloud, mais une dérivée re-hachée.",
    say: "Pour une identité hybride avec Entra Connect, Microsoft recommande PHS : c'est simple, résilient si l'AD local tombe, et cela permet la détection des mots de passe compromis."
  },
  {
    q: "Pourquoi le serveur Entra Connect est-il classé en niveau 0 (Tier 0) ?",
    c: "Son compte de synchronisation dispose de droits quasi équivalents à Domain Admin : compromettre ce serveur revient presque à compromettre le domaine",
    w: [
      "Parce qu'il est systématiquement déployé en DMZ",
      "Parce qu'il héberge la base de données NTDS.dit",
      "Parce qu'il délivre les tickets Kerberos du domaine"
    ],
    ex: "Avec PHS, le compte de synchronisation lit les empreintes de mots de passe (droits proches de DCSync) et le serveur peut modifier les comptes cloud. On le durcit et on le protège comme un contrôleur de domaine.",
    say: "Entra Connect est classé Tier 0 car son compte de synchronisation possède des droits quasi équivalents à Domain Admin : il doit donc être protégé comme un contrôleur de domaine."
  },
  {
    q: "Qu'est-ce que l'authentification héritée (legacy authentication) dans Microsoft 365 et pourquoi faut-il la bloquer ?",
    c: "Des protocoles utilisant l'authentification basique (POP, IMAP, SMTP AUTH, ancien ActiveSync) qui ne supportent pas le MFA",
    w: [
      "La connexion depuis d'anciennes versions de navigateurs web",
      "La connexion avec un mot de passe de moins de 8 caractères",
      "La connexion depuis un poste Windows 7"
    ],
    ex: "L'authentification héritée est la cible privilégiée du password spraying et de la force brute, car le MFA y est contourné. On la bloque via l'Accès conditionnel ou les paramètres de sécurité par défaut.",
    say: "L'authentification héritée regroupe des protocoles anciens comme POP, IMAP ou SMTP AUTH qui ne supportent pas le MFA ; il faut la bloquer pour contrer le password spraying."
  },
  {
    q: "Qu'est-ce que l'Accès conditionnel (Conditional Access) dans Entra ID ?",
    c: "Des règles « si (utilisateur, application, localisation, risque, appareil) alors (MFA, appareil conforme, blocage) »",
    w: [
      "Une liste d'adresses IP autorisées pour un tunnel VPN",
      "Un mécanisme de chiffrement conditionnel des e-mails",
      "L'équivalent exact des GPO pour les postes Windows"
    ],
    ex: "C'est le moteur Zero Trust d'Entra ID : chaque connexion est évaluée selon son contexte. Il nécessite une licence Entra ID P1 (incluse dans Microsoft 365 Business Premium et E3).",
    say: "L'Accès conditionnel est le moteur Zero Trust d'Entra ID : il évalue l'utilisateur, l'appareil, la localisation et le risque pour exiger un MFA, un poste conforme ou bloquer l'accès."
  },
  {
    q: "Qu'est-ce qu'un compte d'accès d'urgence (break-glass) dans Entra ID ?",
    c: "Un ou deux comptes cloud Global Administrator exclus de l'Accès conditionnel pour reprendre la main en cas de panne MFA ou d'erreur de politique",
    w: [
      "Un compte réservé au support technique de Microsoft",
      "Un compte invité temporaire créé pour un auditeur externe",
      "Un compte partagé dont le mot de passe est collé sur un serveur"
    ],
    ex: "Sans compte break-glass, une mauvaise règle d'Accès conditionnel peut verrouiller tous les administrateurs. On utilise un mot de passe très long stocké en coffre-fort (ou une clé FIDO2) avec une alerte SIEM à chaque connexion.",
    say: "Un compte break-glass est un compte Global Admin purement cloud, exclu de l'Accès conditionnel et surveillé par alerte SIEM, permettant de reprendre la main si le MFA tombe."
  },
  {
    q: "Qu'apporte PIM (Privileged Identity Management) dans Entra ID ?",
    c: "L'attribution temporaire d'un rôle administrateur à la demande, avec justification et MFA (accès Just-In-Time)",
    w: [
      "La rotation automatique quotidienne des mots de passe administrateur",
      "La restriction des connexions administrateur aux seuls postes PAW",
      "L'attribution automatique des rôles selon les données RH"
    ],
    ex: "Les administrateurs permanents sont une cible majeure. Avec PIM, le rôle n'est activé que 1 à 8 heures, chaque activation est journalisée et peut exiger une approbation. Nécessite une licence Entra ID P2.",
    say: "PIM applique l'accès juste à temps : un administrateur n'a pas de privilèges permanents, il active son rôle pour quelques heures avec MFA, justification et traçabilité complète."
  },
  {
    q: "Quelles méthodes MFA sont résistantes au phishing (phishing-resistant) ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "Clé de sécurité FIDO2",
      "Windows Hello for Business",
      "Clé d'accès (Passkey)"
    ],
    w: [
      "Code reçu par SMS",
      "Notification push avec simple bouton « Approuver »",
      "Code TOTP généré par une application d'authentification"
    ],
    ex: "Les méthodes résistantes au phishing sont liées cryptographiquement au domaine légitime : un faux site ne peut rien rejouer. Les codes SMS, TOTP et notifications push peuvent être interceptés par un phishing proxy (AiTM).",
    say: "Les méthodes MFA résistantes au phishing sont FIDO2, Windows Hello for Business et les Passkeys, car elles vérifient cryptographiquement le domaine, contrairement aux SMS, aux TOTP ou aux push."
  },
  {
    q: "Qu'est-ce qu'une attaque par « fatigue MFA » (MFA fatigue / prompt bombing) ?",
    c: "Un attaquant disposant du bon mot de passe envoie des dizaines de notifications push jusqu'à ce que l'utilisateur finisse par approuver",
    w: [
      "Une attaque par force brute sur des codes TOTP à 6 chiffres",
      "Le détournement d'une carte SIM chez l'opérateur (SIM swapping)",
      "La compromission directe du code source de Microsoft Authenticator"
    ],
    ex: "Pour s'en protéger : activer la correspondance numérique (number matching), afficher l'application et la localisation dans la notification, sensibiliser les utilisateurs et migrer vers FIDO2.",
    say: "La fatigue MFA consiste à bombarder un utilisateur de notifications push avec son mot de passe volé jusqu'à ce qu'il valide ; on s'en protège avec le number matching et FIDO2."
  },
  {
    q: "Quelle est la différence entre MDM et MAM dans Microsoft Intune ?",
    c: "Le MDM gère l'appareil complet, tandis que le MAM encadre uniquement les applications et données professionnelles qu'il contient",
    w: [
      "Le MDM concerne Windows et le MAM concerne uniquement macOS",
      "Le MDM est gratuit alors que le MAM nécessite un module payant séparé",
      "Le MAM efface intégralement le téléphone personnel lors du départ d'un salarié"
    ],
    ex: "Pour les smartphones personnels (BYOD), on privilégie le MAM : on bloque le copier-coller d'Outlook vers les applications personnelles et on peut effacer uniquement les données d'entreprise sans toucher aux photos privées.",
    say: "Dans Intune, le MDM administre l'appareil complet de l'entreprise, tandis que le MAM protège uniquement les applications et données professionnelles sur les téléphones personnels en BYOD."
  },
  {
    q: "Qu'est-ce qu'une stratégie de conformité (compliance policy) dans Intune ?",
    c: "Un ensemble d'exigences techniques (chiffrement, version d'OS, antivirus, code PIN) permettant d'évaluer si un appareil est conforme",
    w: [
      "Une règle de rétention et d'archivage des e-mails dans Exchange Online",
      "Un ensemble de clauses juridiques RGPD appliquées au tenant",
      "Une liste blanche des applications autorisées sur le Microsoft Store"
    ],
    ex: "La stratégie de conformité ne bloque rien à elle seule : c'est l'Accès conditionnel qui coupe l'accès aux ressources lorsqu'on exige un « appareil marqué comme conforme ».",
    say: "Une stratégie de conformité Intune vérifie l'état de sécurité d'un appareil, comme le chiffrement et l'antivirus, afin que l'Accès conditionnel n'autorise que les postes conformes."
  },
  {
    q: "À quoi sert Windows Autopilot ?",
    c: "À ce qu'un PC neuf sorti du carton s'enrôle automatiquement dans Entra ID et Intune et reçoive ses politiques et applications dès la connexion de l'utilisateur",
    w: [
      "À installer automatiquement les mises à jour mensuelles de Windows",
      "À cloner une image disque maître via le réseau PXE",
      "À activer BitLocker sur un poste dépourvu de puce TPM"
    ],
    ex: "Autopilot remplace le déploiement classique par image maître (WDS/MDT) : le fournisseur importe les identifiants matériels du PC dans le tenant, et l'équipe IT n'a plus besoin de manipuler la machine.",
    say: "Windows Autopilot automatise le provisionnement d'un PC neuf : dès sa première connexion, il s'enrôle dans Entra ID et Intune et reçoit automatiquement ses stratégies et applications."
  },
  {
    q: "Un utilisateur a saisi son mot de passe et son code MFA sur un site de phishing proxy (AiTM). Que faire en plus de changer le mot de passe ?",
    c: "Révoquer toutes les sessions et jetons actifs, puis vérifier les règles de transfert mail, les méthodes MFA ajoutées et les consentements d'applications",
    w: [
      "Rien de plus, car le MFA protège automatiquement le compte",
      "Uniquement réinitialiser son application MFA",
      "Réinstaller immédiatement Windows sur son poste de travail"
    ],
    ex: "Un phishing AiTM vole le cookie de session, qui survit parfois au changement de mot de passe. L'attaquant crée vite une règle de transfert et ajoute sa propre méthode MFA : il faut inspecter les logs de connexion et l'Unified Audit Log.",
    say: "Après un phishing AiTM, il ne suffit pas de changer le mot de passe : il faut révoquer les sessions, vérifier les règles de transfert, les méthodes MFA et les applications OAuth."
  },
  {
    q: "Qu'est-ce que le consent phishing (illicit consent grant) dans Microsoft 365 ?",
    c: "Une attaque qui incite l'utilisateur à accorder à une application OAuth malveillante des permissions d'accès à sa messagerie et à ses fichiers",
    w: [
      "Une campagne de phishing imitant une bannière de consentement RGPD",
      "Le vol des cookies de consentement sur un site web public",
      "Le contournement du MFA par interception de SMS"
    ],
    ex: "L'attaquant n'a même pas besoin du mot de passe : l'application reçoit un jeton avec par exemple Mail.Read. Parade : interdire le consentement utilisateur aux applis non vérifiées, activer l'admin consent workflow et auditer les Applications d'entreprise.",
    say: "Le consent phishing pousse un utilisateur à autoriser une application OAuth malveillante à lire ses mails ou fichiers ; on s'en protège en bloquant le consentement utilisateur dans Entra ID."
  },
  {
    q: "Comment s'appelle l'indicateur de niveau de sécurité d'un tenant Microsoft 365 assorti de recommandations chiffrées (… Score) ?",
    ex: "Microsoft Secure Score évalue les mesures déjà activées (MFA, blocage de l'authentification héritée, politiques Defender) et le gain de points de chaque action. Très utile pour piloter le plan d'action et le reporting direction.",
    say: "Microsoft Secure Score mesure la posture de sécurité d'un tenant Microsoft 365 et hiérarchise les actions recommandées, ce qui est très pratique pour piloter l'amélioration continue."
  },
  {
    q: "Où investiguer les actions d'un attaquant dans une boîte aux lettres Exchange Online compromise (connexions, règles, lecture de mails) ?",
    c: "Dans les journaux de connexion (Sign-in logs) d'Entra ID et dans le journal d'audit unifié (Unified Audit Log) de Microsoft Purview",
    w: [
      "Dans l'Observateur d'événements Windows du poste de l'utilisateur",
      "Dans les journaux IIS d'un serveur Exchange on-premise",
      "Uniquement dans le suivi des messages (Message Trace)"
    ],
    ex: "Les Sign-in logs montrent l'IP, le pays, l'application et le MFA ; l'Unified Audit Log trace la création de règles (New-InboxRule), MailItemsAccessed et les changements de droits. Leur rétention étant limitée, il faut les exporter vers un SIEM.",
    say: "Pour investiguer une boîte Exchange Online compromise, j'analyse les Sign-in logs d'Entra ID et l'Unified Audit Log dans Purview afin de tracer les connexions, règles et accès aux messages."
  },
  {
    q: "Que sont les paramètres de sécurité par défaut (Security defaults) dans Entra ID ?",
    c: "Un socle gratuit activant le MFA pour tous, le blocage de l'authentification héritée et une protection renforcée des administrateurs",
    w: [
      "Des modèles préconfigurés d'Accès conditionnel réservés à Entra ID P2",
      "Un jeu de règles prédéfini pour Microsoft Defender for Endpoint",
      "Des mots de passe initiaux générés pour les nouveaux comptes"
    ],
    ex: "C'est adapté aux petits tenants sans licence P1. En revanche, on ne peut pas les cumuler avec ses propres politiques d'Accès conditionnel : il faut les désactiver lors du passage à Conditional Access.",
    say: "Les Security defaults offrent gratuitement un socle minimal avec MFA pour tous et blocage de l'authentification héritée, mais ils doivent être désactivés dès qu'on déploie l'Accès conditionnel."
  },
  {
    q: "Quelles mesures font partie du durcissement de base d'un tenant Microsoft 365 ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "MFA pour tous, et MFA résistant au phishing pour les administrateurs",
      "Blocage de l'authentification héritée (legacy authentication)",
      "Interdiction du transfert automatique d'e-mails vers l'extérieur",
      "Limiter le rôle Global Administrator à 2 à 4 comptes maximum"
    ],
    w: [
      "Désactiver le journal d'audit pour améliorer les performances",
      "Autoriser les utilisateurs à accorder leur consentement à toutes les applications"
    ],
    ex: "On complète ce socle par des comptes break-glass, PIM, Defender for Office 365, la restriction du partage externe SharePoint/OneDrive et le suivi régulier du Secure Score.",
    say: "Le durcissement de base d'un tenant Microsoft 365 repose sur le MFA généralisé, le blocage de l'authentification héritée, l'interdiction du transfert externe automatique et très peu de Global Admins."
  },
  {
    q: "Pourquoi interdit-on généralement le transfert automatique d'e-mails vers l'extérieur dans Exchange Online ?",
    c: "Parce qu'une boîte compromise munie d'une règle de transfert exfiltre discrètement les échanges vers l'attaquant",
    w: [
      "Principalement pour économiser de la bande passante réseau",
      "Parce que le RGPD interdit techniquement tout transfert de courriel",
      "Parce que le transfert automatique casse systématiquement la signature DKIM"
    ],
    ex: "Une règle de transfert caché est un marqueur classique de compromission, souvent en préparation d'une fraude au virement (FOVI). On la bloque via la stratégie anti-spam sortant, avec exceptions validées uniquement.",
    say: "On bloque le transfert automatique vers l'extérieur car c'est la technique classique d'un attaquant pour exfiltrer silencieusement une boîte compromise, notamment avant une fraude au virement."
  },
  {
    q: "Qu'est-ce que l'accès invité B2B (Entra External ID / B2B) ?",
    c: "Un utilisateur externe se connecte avec le compte de sa propre organisation et accède uniquement aux ressources que vous lui partagez",
    w: [
      "Un compte générique avec mot de passe partagé entre partenaires",
      "Un lien public anonyme vers un dossier SharePoint",
      "La création d'un tenant Microsoft 365 séparé pour chaque fournisseur"
    ],
    ex: "Le compte du partenaire reste géré par son entreprise (son MFA, sa désactivation en cas de départ), et vous avez un objet Guest chez vous. Il faut revoir régulièrement les invités via des revues d'accès (Access Reviews).",
    say: "L'accès invité B2B permet à un partenaire de se connecter avec son propre compte professionnel à des ressources ciblées, tout en gardant des revues d'accès régulières."
  },
  {
    q: "Quelle cmdlet PowerShell d'Exchange Online permet de lister les règles de boîte de réception d'un utilisateur ?",
    ex: "Get-InboxRule -Mailbox user@labcorp.fr. En investigation, on recherche surtout les règles de transfert externe, de suppression ou de déplacement vers des dossiers peu consultés (Flux RSS, Archives) pour masquer des réponses.",
    say: "Pour auditer les règles de boîte de réception d'un utilisateur compromis dans Exchange Online, j'utilise la cmdlet PowerShell Get-InboxRule afin de repérer les transferts ou suppressions cachés."
  },
  {
    q: "Quelle licence Microsoft 365 inclut à la fois l'Accès conditionnel et Intune pour une PME (jusqu'à 300 utilisateurs) ?",
    c: "Microsoft 365 Business Premium",
    w: [
      "Microsoft 365 Business Basic",
      "Exchange Online Plan 1",
      "Office 365 E1"
    ],
    ex: "Business Premium regroupe Entra ID P1 (Accès conditionnel), Intune et Defender for Business. Les licences Basic et Standard ne proposent que les Security defaults.",
    say: "Pour une PME jusqu'à 300 utilisateurs, c'est Microsoft 365 Business Premium qui inclut Entra ID P1 avec l'Accès conditionnel, Intune et Defender for Business."
  },
  {
    q: "Classez dans le bon ordre les étapes pour déployer en sécurité une politique d'Accès conditionnel à toute l'entreprise.",
    items: [
      "Créer les comptes break-glass et les exclure de la politique",
      "Créer la politique en mode Rapport uniquement (Report-only)",
      "Analyser les journaux de connexion et ajuster les exceptions",
      "Activer la politique sur un groupe pilote",
      "Activer pour tous les utilisateurs et surveiller les journaux"
    ],
    ex: "Le mode Report-only simule l'effet de la règle sans rien bloquer. On évite ainsi de se verrouiller hors du tenant ou de casser des scanners et comptes de service.",
    say: "Pour activer une politique d'Accès conditionnel sans risque, j'exclus d'abord les comptes break-glass, je lance en mode Report-only, j'analyse les logs, je teste sur un pilote puis je généralise."
  },
  {
    q: "Que permet Microsoft Entra Password Protection ?",
    c: "D'interdire les mots de passe faibles d'une liste globale et d'une liste personnalisée (nom de l'entreprise, ville), dans le cloud comme dans l'AD local",
    w: [
      "D'imposer l'expiration obligatoire des mots de passe tous les 90 jours",
      "De stocker les mots de passe utilisateurs dans un coffre-fort chiffré",
      "D'activer directement l'authentification sans mot de passe"
    ],
    ex: "Un agent déployé sur les contrôleurs de domaine applique les mêmes interdictions à l'AD on-premise. C'est bien plus efficace que les règles de complexité classiques qui poussent à choisir Labcorp2025!.",
    say: "Entra Password Protection bloque les mots de passe faibles courants ainsi qu'une liste personnalisée propre à l'entreprise, à la fois dans le cloud et sur l'Active Directory local."
  },
  {
    q: "Un collaborateur a été désactivé dans l'AD local, mais il lit encore ses e-mails sur son téléphone pendant 30 minutes. Pourquoi ?",
    c: "La synchronisation Entra Connect s'exécute toutes les 30 minutes et les jetons déjà émis restent valides jusqu'à leur expiration ou révocation",
    w: [
      "Exchange Online met en cache les mots de passe en clair",
      "La désactivation d'un compte dans l'AD local n'est jamais synchronisée vers le cloud",
      "Outlook Mobile fonctionne totalement hors ligne indéfiniment"
    ],
    ex: "Lors d'un départ sensible, il faut bloquer immédiatement la connexion dans Entra ID et cliquer sur « Révoquer les sessions » (Revoke sessions). Continuous Access Evaluation (CAE) réduit aussi fortement ce délai sur les applis compatibles.",
    say: "Par défaut, Entra Connect synchronise toutes les 30 minutes et les jetons restent valides ; lors d'un départ sensible, il faut bloquer le compte dans Entra ID et révoquer les sessions."
  },
  {
    q: "Comment Intune et l'Accès conditionnel interagissent-ils lorsqu'un utilisateur se connecte depuis un PC personnel ?",
    c: "L'Accès conditionnel vérifie si Intune marque le poste comme conforme ; sinon, il limite l'accès au web sans téléchargement ou bloque la connexion",
    w: [
      "Intune bloque directement lui-même la connexion à Outlook",
      "L'Accès conditionnel installe silencieusement l'agent Intune sur le PC personnel",
      "Il n'y a aucun lien, ce sont deux produits totalement indépendants"
    ],
    ex: "Schéma classique en entreprise : accès complet depuis les postes d'entreprise conformes dans Intune, et accès web restreint (sans téléchargement ni synchronisation) ou blocage depuis un PC personnel.",
    say: "Intune évalue la conformité du poste et l'Accès conditionnel applique la décision : accès complet sur un PC d'entreprise conforme, et accès web restreint ou blocage sur un PC personnel."
  },
  {
    q: "Que fait la réinitialisation de mot de passe en libre-service (SSPR) avec réécriture (Password Writeback) en environnement hybride ?",
    c: "Elle met à jour le mot de passe simultanément dans Entra ID et dans l'Active Directory local",
    w: [
      "Elle modifie le mot de passe uniquement dans le cloud Microsoft 365",
      "Elle envoie le nouveau mot de passe par e-mail à l'administrateur",
      "Elle ne fonctionne que pour les comptes purement cloud"
    ],
    ex: "Sans Password Writeback, un utilisateur synchronisé devrait quand même appeler le support. On sécurise la vérification avec les méthodes MFA plutôt que des questions secrètes faciles à deviner.",
    say: "Avec Password Writeback activé dans Entra Connect, le libre-service SSPR réinitialise le mot de passe dans Entra ID et dans l'Active Directory local, ce qui réduit les tickets N1."
  },
  {
    q: "Comment sécuriseriez-vous le tenant Microsoft 365 d'une PME de 150 personnes ?",
    ans: "Je commence par l'identité : MFA pour tous via l'Accès conditionnel (licence Business Premium), méthodes résistantes au phishing (FIDO2 ou Windows Hello) pour les administrateurs, blocage de l'authentification héritée, deux comptes break-glass surveillés par alerte et 2 à 4 Global Admins maximum avec des rôles moindres pour le reste. Ensuite, les postes : Intune avec stratégies de conformité et BitLocker, accès complet uniquement depuis des appareils conformes, et MAM pour les smartphones personnels. Côté messagerie : Defender for Office 365 (Safe Links, Safe Attachments), SPF/DKIM/DMARC et interdiction du transfert automatique externe. Côté données : restriction du partage externe dans SharePoint et OneDrive. Enfin, supervision : export des logs de connexion et d'audit vers un SIEM, alertes sur les connexions à risque, blocage du consentement utilisateur aux applications OAuth et suivi mensuel du Secure Score.",
    say: "Je sécurise d'abord l'identité avec MFA généralisé, blocage legacy auth, comptes break-glass et peu d'admins, puis les postes avec Intune, la messagerie avec Defender et DMARC, et la supervision via SIEM."
  },
  {
    q: "Expliquez la différence entre PHS, PTA et la fédération (AD FS), et indiquez quelle option vous choisiriez.",
    ans: "Ce sont les trois méthodes d'authentification hybride vers Entra ID. Avec PHS (Password Hash Synchronization), une dérivée du hachage du mot de passe est synchronisée dans le cloud : Entra ID valide la connexion même si l'AD local tombe et peut détecter les mots de passe compromis. Avec PTA (Pass-through Authentication), Entra ID relaie la vérification vers un agent installé sur le réseau local qui interroge l'AD : si les agents sont indisponibles, les utilisateurs ne peuvent plus se connecter. Avec la fédération (AD FS), l'authentification est redirigée vers une ferme AD FS interne : c'est flexible, mais lourd à exploiter (serveurs, certificats) et cela élargit la surface d'attaque (Golden SAML). Je choisirais PHS, complété si besoin par Seamless SSO, et je décommissionnerais AD FS, conformément aux recommandations de Microsoft.",
    say: "PHS valide le mot de passe dans le cloud même sans AD local, PTA passe par un agent interne et AD FS ajoute une ferme complexe ; je choisis PHS comme le recommande Microsoft."
  },
  {
    q: "En quoi Microsoft Entra ID diffère-t-il d'un Active Directory local (AD DS) ?",
    c: "Entra ID est un annuaire cloud (OAuth 2.0, OIDC, SAML) sans OU, ni GPO, ni LDAP : on utilise à la place des groupes, Intune et l'Accès conditionnel",
    w: [
      "Entra ID est simplement une interface web pour administrer les GPO",
      "Entra ID repose nativement sur Kerberos et LDAP sur Internet",
      "Entra ID remplace à l'identique les contrôleurs de domaine et les GPO du réseau local"
    ],
    ex: "La majorité des PME fonctionnent en mode hybride : AD local pour les serveurs internes et les GPO, plus Entra ID pour Microsoft 365 et les applications SaaS, reliés via Entra Connect.",
    say: "Entra ID est un annuaire cloud basé sur OAuth, OIDC et SAML, sans OU ni GPO ni LDAP : la configuration des postes y passe par Intune et l'Accès conditionnel."
  },
  {
    q: "Faut-il une licence pour une boîte aux lettres partagée (Shared Mailbox) dans Exchange Online ?",
    c: "Non, jusqu'à 50 Go aucune licence n'est requise ; on bloque la connexion directe et on attribue des délégations aux utilisateurs",
    w: [
      "Oui, une licence Business Standard est obligatoire dès la création",
      "Non, et son espace de stockage est totalement illimité",
      "Non, mais tous les salariés s'y connectent avec un mot de passe commun"
    ],
    ex: "Une licence n'est nécessaire qu'au-delà de 50 Go ou pour l'archivage en ligne / la conservation pour litige. Les trois permissions clés sont : Accès total (Full Access), Envoyer en tant que (Send As) et Envoyer de la part de (Send on Behalf).",
    say: "Une boîte aux lettres partagée Exchange Online est gratuite jusqu'à 50 Go : on bloque sa connexion directe et on délègue aux utilisateurs les droits Accès total, Send As ou Send on Behalf."
  },
  {
    q: "Quelle est la différence entre une liste de distribution et un groupe Microsoft 365 ?",
    c: "Une liste de distribution relaie uniquement les e-mails aux membres, tandis qu'un groupe Microsoft 365 crée aussi un espace Teams, un site SharePoint et un calendrier partagé",
    w: [
      "Un groupe Microsoft 365 ne peut pas recevoir d'e-mails",
      "Une liste de distribution provisionne automatiquement un site SharePoint",
      "Il n'y a aucune différence, c'est juste un changement de nom"
    ],
    ex: "On choisit une liste de distribution pour diffuser simplement des mails à un service (compta@), et un groupe Microsoft 365 dès qu'une équipe a besoin d'espace collaboratif (fichiers, chat, calendrier).",
    say: "Une liste de distribution sert uniquement à diffuser des e-mails à plusieurs destinataires, alors qu'un groupe Microsoft 365 fournit aussi un espace collaboratif avec Teams, SharePoint et un calendrier partagé."
  },
  {
    q: "Qu'apporte Microsoft 365 Business Standard par rapport à Business Basic ?",
    c: "Les applications Office de bureau (Word, Excel, Outlook) installables localement sur les PC",
    w: [
      "L'Accès conditionnel et Microsoft Intune",
      "Microsoft Defender for Endpoint",
      "Un stockage OneDrive illimité"
    ],
    ex: "Business Basic inclut uniquement les applis web/mobiles avec Exchange et Teams ; Business Standard ajoute la suite Office locale ; Business Premium ajoute Entra ID P1 (Accès conditionnel), Intune et Defender for Business.",
    say: "Business Basic offre uniquement les applications Office en ligne, Business Standard ajoute les applications Office installées sur le PC, et Business Premium complète avec l'Accès conditionnel, Intune et Defender."
  },
  {
    q: "Un collaborateur a perdu son téléphone et ne peut plus valider le MFA pour Microsoft 365. Que doit faire l'administrateur ?",
    c: "Après avoir vérifié son identité, ouvrir ses méthodes d'authentification dans Entra ID et demander une réinscription MFA (Require re-register MFA)",
    w: [
      "Désactiver temporairement le MFA pour toute l'entreprise",
      "Lui communiquer le mot de passe d'un compte break-glass",
      "Supprimer puis recréer entièrement son compte utilisateur"
    ],
    ex: "La vérification d'identité préalable est indispensable contre l'ingénierie sociale (appel vidéo, manager, RH). Ensuite, on force la réinscription MFA ou on génère un Temporary Access Pass (TAP) à durée limitée.",
    say: "Après avoir vérifié formellement l'identité du collaborateur contre l'ingénierie sociale, je lance une réinscription MFA dans Entra ID ou je lui délivre un Temporary Access Pass temporaire."
  },
  {
    q: "Faut-il une sauvegarde externe tierce (par exemple Veeam) pour Microsoft 365 ?",
    c: "Oui : Microsoft garantit la disponibilité de la plateforme, pas la restauration long terme de vos données après suppression accidentelle ou ransomware",
    w: [
      "Non, car Microsoft conserve indéfiniment tous les fichiers et e-mails supprimés",
      "Non, car OneDrive est totalement immunisé contre les ransomwares",
      "Uniquement pour les clients en licence Business Basic"
    ],
    ex: "Selon le modèle de responsabilité partagée, les corbeilles et durées de rétention M365 sont limitées : pour respecter la règle 3-2-1 et le PRA, une sauvegarde externe indépendante reste indispensable.",
    say: "Oui, selon le modèle de responsabilité partagée, Microsoft assure la disponibilité du service mais le client reste responsable de ses données : une sauvegarde tierce comme Veeam reste indispensable."
  }
];

// ---------- Модуль 28 (0..24): Эксплуатация и ITIL ----------
globalThis.TFR[28] = [
  {
    q: "Quelle est la différence entre un incident et un problème dans ITIL ?",
    c: "Un incident est une interruption ou dégradation de service à rétablir rapidement ; un problème est la cause racine d'un ou plusieurs incidents à éliminer durablement",
    w: [
      "Ce sont deux synonymes utilisés indifféremment",
      "Un problème est simplement un incident de faible priorité",
      "Un incident relève de la cybersécurité et un problème de l'exploitation classique"
    ],
    ex: "Redémarrer un serveur clôt l'incident. Si le serveur plante chaque semaine, on ouvre un problème pour rechercher la cause racine (root cause) et éviter que l'incident ne se reproduise.",
    say: "Dans ITIL, l'incident vise à rétablir le service le plus vite possible, alors que le problème consiste à trouver et corriger la cause racine d'incidents récurrents."
  },
  {
    q: "Un utilisateur demande l'installation de Microsoft Visio sur son poste. De quoi s'agit-il selon ITIL ?",
    c: "Une demande de service (service request)",
    w: [
      "Un incident",
      "Un problème",
      "Un changement d'urgence"
    ],
    ex: "Rien n'est en panne : c'est une sollicitation standard issue du catalogue de services. Les demandes suivent un circuit de validation et de traitement standardisé, différent de l'urgence de rétablissement d'un incident.",
    say: "Installer Visio est une demande de service dans ITIL, car rien n'est en panne : cela suit un flux standard avec validation éventuelle de licence, contrairement à un incident."
  },
  {
    q: "Comment détermine-t-on la priorité d'un incident en ITIL ?",
    c: "À l'aide de la matrice Impact (nombre d'utilisateurs et criticité du service) × Urgence (vitesse à laquelle le préjudice augmente)",
    w: [
      "Uniquement selon le niveau hiérarchique du demandeur",
      "Strictement par ordre chronologique d'arrivée des tickets",
      "Selon le degré d'insistance de l'utilisateur au téléphone"
    ],
    ex: "La matrice Impact × Urgence définit les niveaux P1 à P4. L'imprimante d'un directeur n'est pas un P1, mais toute la comptabilité bloquée le jour de la paie est un P1.",
    say: "La priorité d'un incident se calcule via la matrice Impact par Urgence, qui classe les tickets de P1 à P4 de manière objective plutôt qu'en fonction de qui appelle."
  },
  {
    q: "Quelle est la différence entre un SLA et un OLA ?",
    c: "Le SLA est un engagement de niveau de service envers les clients ou utilisateurs ; l'OLA est un accord interne entre équipes IT permettant de tenir ce SLA",
    w: [
      "Le SLA s'applique aux serveurs et l'OLA uniquement aux équipements réseau",
      "L'OLA désigne la pénalité financière payée en cas de dépassement du SLA",
      "Ce sont exactement deux termes pour le même contrat"
    ],
    ex: "Exemple : un SLA engage la DSI à résoudre un P2 en 8 heures ouvrées, et un OLA fixe que l'équipe réseau répond au support en 1 heure. Côté prestataires externes, on parle d'UC (Underpinning Contracts).",
    say: "Le SLA est l'engagement de niveau de service envers le client ou le métier, tandis que l'OLA est un accord entre équipes internes qui permet de respecter ce SLA."
  },
  {
    q: "Qu'est-ce que l'escalade N1 → N2 → N3 dans un centre de services ?",
    c: "Le transfert d'un ticket vers un niveau d'expertise supérieur lorsque le niveau actuel ne peut pas le résoudre dans les délais",
    w: [
      "L'augmentation automatique de la priorité d'un ticket",
      "Une réclamation formelle transmise à la direction générale",
      "La clôture anticipée d'un ticket sans solution"
    ],
    ex: "N1 gère le support de premier niveau (mots de passe, incidents courants), N2 regroupe les administrateurs systèmes et réseau, N3 les experts ou l'éditeur. On distingue escalade fonctionnelle (expertise) et hiérarchique (management).",
    say: "L'escalade fonctionnelle de N1 vers N2 puis N3 consiste à transférer un ticket à un niveau plus expert : du helpdesk vers les administrateurs, puis vers les experts ou l'éditeur."
  },
  {
    q: "Quel est l'acronyme ITIL de la base recensant les éléments de configuration (serveurs, applications, équipements) et leurs dépendances ?",
    ex: "La CMDB (Configuration Management Database) permet d'évaluer l'impact d'une intervention : quels services tombent si on redémarre ce serveur. Pour rester fiable, elle doit être alimentée automatiquement via des agents d'inventaire.",
    say: "La CMDB est la base de données qui recense les serveurs, les applications et leurs dépendances, ce qui est indispensable pour évaluer l'impact avant un changement ou un incident."
  },
  {
    q: "Quel outil open source français de ticketing ITIL et d'inventaire de parc est un standard dans de nombreuses PME et collectivités ?",
    ex: "GLPI (édité par Teclib) couvre la gestion des incidents et demandes, l'inventaire automatisé par agent, les contrats, les licences et la base de connaissances. Il est omniprésent sur le marché français.",
    say: "GLPI est l'outil open source français de référence dans les PME et collectivités pour le ticketing ITIL, l'inventaire automatisé du parc, le suivi des contrats et la base de connaissances."
  },
  {
    q: "Qu'est-ce qu'un changement standard (standard change) dans ITIL ?",
    c: "Un changement à faible risque, pré-approuvé et régi par une procédure connue, qui ne nécessite pas de passer en CAB à chaque exécution",
    w: [
      "Une modification réalisée directement en production sans aucun ticket",
      "N'importe quel changement effectué pendant les heures ouvrées",
      "Un changement validé oralement par la direction"
    ],
    ex: "Exemples : ajouter un utilisateur à un groupe ou étendre le disque d'une VM selon la procédure validée. Les changements normaux passent par le CAB ; les changements urgents suivent une validation accélérée puis une revue a posteriori.",
    say: "Un changement standard est une opération récurrente à faible risque, documentée et pré-approuvée, qu'on peut exécuter sans repasser en CAB à chaque fois, tout en gardant un ticket tracé."
  },
  {
    q: "Que doit contenir une demande de changement (RFC) bien préparée ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "La description précise et la justification du changement",
      "L'évaluation de l'impact et des risques",
      "Un plan de retour arrière (rollback)",
      "La fenêtre d'intervention et les personnes à notifier"
    ],
    w: [
      "Les mots de passe administrateur en clair",
      "Uniquement le nom du technicien exécutant"
    ],
    ex: "Un changement sans plan de retour arrière est un pari risqué. Une fois l'opération terminée, on vérifie le bon fonctionnement des services et on documente le bilan dans le ticket.",
    say: "Une demande de changement complète inclut toujours la justification, l'analyse d'impact et de risques, la fenêtre de maintenance, la communication prévue et surtout un plan de retour arrière testé."
  },
  {
    q: "Qu'est-ce que le CAB dans ITIL ?",
    c: "Le comité consultatif des changements (Change Advisory Board), qui évalue les risques et valide les changements normaux",
    w: [
      "Le cahier de brassage et de câblage réseau",
      "La console d'administration des sauvegardes",
      "Le catalogue des services informatiques"
    ],
    ex: "Le CAB réunit l'exploitation IT, la sécurité et les représentants métiers. Dans une PME, cela prend souvent la forme d'un point hebdomadaire de 15 minutes pour valider le planning des interventions.",
    say: "Le CAB, ou Change Advisory Board, est le comité qui réunit l'IT, la sécurité et les responsables métiers pour évaluer l'impact et approuver les changements normaux avant mise en production."
  },
  {
    q: "Quel est aujourd'hui le statut officiel de WSUS chez Microsoft ?",
    c: "Microsoft l'a annoncé déprécié : il fonctionne et reste supporté, mais ne reçoit plus de nouvelles fonctionnalités",
    w: [
      "Il a été totalement supprimé de Windows Server 2025",
      "Il a été remplacé par un service nommé Windows Update Classic",
      "C'est le nouveau service cloud de déploiement de Microsoft"
    ],
    ex: "Les nouveaux déploiements s'appuient sur Windows Update for Business / Intune (anneaux de déploiement) pour les postes, et Azure Update Manager pour les serveurs. En PME, WSUS reste toutefois encore très répandu.",
    say: "WSUS est aujourd'hui déprécié par Microsoft : il reste supporté et encore fréquent en PME, mais les nouveaux projets s'orientent vers Intune avec Windows Update for Business ou Azure Update Manager."
  },
  {
    q: "Classez dans le bon ordre les anneaux de déploiement (update rings) des mises à jour Windows.",
    items: [
      "Équipe IT (dès la publication des correctifs)",
      "Groupe pilote représentatif des différents services",
      "Majorité des postes utilisateurs",
      "Postes critiques et machines sensibles"
    ],
    ex: "On ménage quelques jours de décalage entre chaque anneau pour détecter une régression avant qu'elle ne touche toute l'entreprise. Pour une vulnérabilité zero-day activement exploitée, on accélère les délais.",
    say: "Je déploie les mises à jour Windows par anneaux progressifs : d'abord l'équipe IT, puis un groupe pilote métier, ensuite la majorité du parc, et enfin les machines critiques."
  },
  {
    q: "Pourquoi le patch management des applications tierces est-il tout aussi critique que celui de Windows ?",
    c: "Les navigateurs, lecteurs PDF, Java ou archiveurs sont des cibles fréquentes d'exploits, et ni Windows Update ni WSUS ne les mettent à jour",
    w: [
      "Parce que seul l'antivirus se charge normalement de les mettre à jour",
      "Parce que ces logiciels ne se connectent jamais au réseau",
      "Parce que Microsoft interdit techniquement leur mise à jour automatique"
    ],
    ex: "Il faut un outil dédié aux applications tierces : Intune, WAPT (très populaire en France), PDQ, Chocolatey ou un module RMM, couplé à un inventaire à jour pour savoir précisément ce qui est installé.",
    say: "Windows Update et WSUS ne corrigent pas les navigateurs, lecteurs PDF ou Java qui sont très ciblés ; il faut donc un outil dédié comme WAPT, Intune ou PDQ."
  },
  {
    q: "Quel est le rôle exact de VMware HA (High Availability) ?",
    c: "En cas de panne d'un hôte ESXi, redémarrer automatiquement ses machines virtuelles sur les autres hôtes sains du cluster",
    w: [
      "Déplacer une machine virtuelle allumée sans aucune coupure de service",
      "Équilibrer dynamiquement la charge CPU et RAM entre les hôtes",
      "Réaliser automatiquement des sauvegardes planifiées des machines virtuelles"
    ],
    ex: "HA implique un redémarrage (quelques minutes de coupure). À ne pas confondre avec vMotion (migration à chaud sans coupure), DRS (équilibrage automatique via vMotion) et FT (tolérance aux pannes sans coupure).",
    say: "VMware HA redémarre automatiquement les machines virtuelles sur un autre hôte ESXi en cas de panne matérielle, avec une courte coupure, contrairement à vMotion qui migre une VM à chaud."
  },
  {
    q: "Pourquoi de nombreuses PME envisagent-elles de quitter VMware aujourd'hui ?",
    c: "Depuis le rachat par Broadcom, le modèle de licences est passé à des abonnements en gros packs, faisant fortement grimper les coûts",
    w: [
      "Parce que VMware a abandonné la prise en charge des VM Linux",
      "Parce qu'ESXi a été interdit par l'ANSSI en France",
      "Parce que VMware ne prend plus en charge le stockage SSD"
    ],
    ex: "Les alternatives les plus étudiées sont Proxmox VE, Hyper-V, Nutanix ou XCP-ng. Une migration reste un vrai projet complet : conversion des VM, compatibilité des sauvegardes, supervision et montée en compétence de l'équipe.",
    say: "Depuis le rachat de VMware par Broadcom, le passage à des abonnements en gros packs a fait exploser les coûts, poussant de nombreuses PME à étudier Proxmox VE ou Hyper-V."
  },
  {
    q: "Pourquoi un cluster Proxmox VE nécessite-t-il au minimum 3 nœuds (ou un arbitre externe) ?",
    c: "Pour maintenir le quorum : en cas de coupure réseau, une majorité stricte reste active et évite le split-brain",
    w: [
      "Parce que la licence Proxmox bloque techniquement un cluster à 2 nœuds",
      "Uniquement pour disposer d'assez d'espace disque pour Ceph",
      "Parce que la migration à chaud ne fonctionne pas avec 2 nœuds"
    ],
    ex: "Avec seulement 2 nœuds isolés l'un de l'autre, aucun ne détient la majorité. Sur un petit cluster de 2 serveurs, on ajoute un dispositif de quorum externe léger appelé QDevice.",
    say: "Un cluster Proxmox a besoin d'au moins trois nœuds pour garantir le quorum et éviter le split-brain ; sur deux serveurs physiques, on ajoute un arbitre externe appelé QDevice."
  },
  {
    q: "Qu'apporte la fonctionnalité Instant Recovery de Veeam ?",
    c: "Démarrer une machine virtuelle en quelques minutes directement depuis le fichier de sauvegarde, puis la migrer vers le stockage de production ensuite",
    w: [
      "Restaurer uniquement un e-mail individuel dans Exchange",
      "Purger automatiquement les points de restauration expirés",
      "Répliquer en temps réel toutes les sauvegardes vers le cloud public"
    ],
    ex: "Instant Recovery réduit le RTO de plusieurs heures à quelques minutes. Les performances disque restent réduites tant que la VM n'a pas été basculée sur le datastore de production (Quick Migration / Storage vMotion).",
    say: "Instant Recovery de Veeam permet de redémarrer une VM en quelques minutes directement depuis la sauvegarde afin de réduire le RTO, avant de la migrer à chaud vers la production."
  },
  {
    q: "À quoi sert SureBackup dans Veeam ?",
    c: "À tester automatiquement les sauvegardes en démarrant les VM dans un réseau isolé (Virtual Lab) pour vérifier le boot, le réseau et les services",
    w: [
      "À chiffrer les fichiers de sauvegarde en AES-256",
      "À copier automatiquement les sauvegardes vers un bucket S3",
      "À calculer simplement la somme de contrôle SHA-256 des archives"
    ],
    ex: "Une sauvegarde jamais testée n'est qu'un espoir, pas une garantie. SureBackup automatise les tests de restauration réels et génère un rapport régulier.",
    say: "SureBackup automatise les tests de restauration en démarrant les VM sauvegardées dans un bac à sable réseau isolé pour vérifier le démarrage, le ping et les services métiers."
  },
  {
    q: "Qu'est-ce qu'un Hardened Repository dans Veeam ?",
    c: "Un dépôt Linux durci offrant des sauvegardes immuables : impossible de les modifier ou de les supprimer avant échéance, même avec les droits admin Veeam",
    w: [
      "Un lecteur de bandes magnétiques LTO hors ligne",
      "Une simple baie de stockage configurée en RAID 10",
      "Un compartiment de stockage cloud sans chiffrement"
    ],
    ex: "Il s'appuie sur l'attribut d'immuabilité du système de fichiers XFS et des identifiants à usage unique lors du déploiement. Même un ransomware disposant des droits Domain Admin ne peut pas détruire ces sauvegardes.",
    say: "Un Hardened Repository Veeam est un dépôt Linux durci sous XFS qui rend les sauvegardes immuables : même un attaquant avec les droits administrateur ne peut pas les supprimer avant échéance."
  },
  {
    q: "Pourquoi le serveur de sauvegarde (ex. Veeam) ne doit-il pas être joint au domaine Active Directory de production ?",
    c: "Parce qu'un attaquant ayant compromis un compte Domain Admin prendrait aussitôt le contrôle de la console de sauvegarde pour effacer les copies",
    w: [
      "Parce que l'appartenance au domaine ralentit fortement les sauvegardes",
      "Parce que le contrat de licence Veeam l'interdit",
      "Parce qu'Active Directory est incompatible avec la déduplication"
    ],
    ex: "On place le serveur de sauvegarde hors domaine (ou dans un domaine d'administration dédié), avec son propre MFA et des flux réseau strictement filtrés : les ransomwares ciblent prioritairement les serveurs Veeam.",
    say: "Le serveur de sauvegarde doit rester hors du domaine Active Directory de production, avec son propre MFA, sinon un attaquant devenu Domain Admin peut immédiatement supprimer toutes les sauvegardes."
  },
  {
    q: "Que doit contenir une bonne documentation d'infrastructure (DAT / DEX) ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "Les schémas réseau et le plan d'adressage IP",
      "L'inventaire des serveurs et services avec leurs responsables",
      "Les procédures clés : restauration, arrivée et départ d'un collaborateur",
      "Les contacts des prestataires et les numéros de contrats"
    ],
    w: [
      "Les mots de passe stockés dans un fichier Word sur un partage commun",
      "Des notes personnelles de l'administrateur inaccessibles au reste de l'équipe"
    ],
    ex: "Les mots de passe vont dans un gestionnaire dédié (KeePass, Bitwarden/Vaultwarden) avec contrôle d'accès. Le plan de reprise d'activité (PRA) doit aussi être disponible hors ligne ou imprimé.",
    say: "La documentation d'exploitation regroupe les schémas réseau, le plan IP, l'inventaire, les procédures de reprise et d'onboarding ainsi que les contacts prestataires, tandis que les mots de passe restent en coffre-fort."
  },
  {
    q: "Un serveur de fichiers plante chaque semaine et un redémarrage le remet en ligne à chaque fois. Quelle est la bonne démarche ITIL ?",
    c: "Clôturer chaque incident après rétablissement, mais ouvrir un problème pour analyser les logs et métriques, identifier la cause racine et la corriger",
    w: [
      "Planifier un redémarrage automatique chaque nuit et ne plus s'en occuper",
      "Continuer à le redémarrer sans rien tracer dans les tickets",
      "Commander immédiatement un serveur physique neuf sans diagnostic"
    ],
    ex: "Un redémarrage planifié peut servir de solution de contournement temporaire (workaround), mais pas de résolution. La cause identifiée et le contournement sont documentés dans la base des erreurs connues (KEDB).",
    say: "Redémarrer le serveur ne résout que l'incident : il faut ouvrir un problème ITIL pour collecter les journaux, identifier la cause racine et documenter l'erreur connue afin d'éviter la récidive."
  },
  {
    q: "Un correctif critique sort pour une faille activement exploitée sur votre passerelle VPN. Comment mener ce changement ?",
    c: "En changement d'urgence (Emergency Change) : approbation accélérée (ECAB), sauvegarde de la configuration, plan de retour arrière, notification puis revue post-implémentation",
    w: [
      "Attendre la prochaine réunion hebdomadaire du CAB la semaine suivante",
      "Appliquer le patch immédiatement sans sauvegarder la configuration ni prévenir personne",
      "Couper définitivement le service VPN pour toute l'entreprise"
    ],
    ex: "L'urgence ne dispense pas de rigueur : sauvegarde préalable, plan de rollback et traçabilité dans le ticket restent obligatoires. Une vulnérabilité exploitée sur un équipement périmétrique est le cas typique du changement d'urgence.",
    say: "Face à une faille VPN activement exploitée, je passe en changement d'urgence : validation accélérée, sauvegarde de configuration, plan de retour arrière, communication utilisateurs et revue a posteriori dans le ticket."
  },
  {
    q: "Comment organiseriez-vous la gestion des mises à jour (patch management) dans une PME de 200 postes et 30 serveurs ?",
    ans: "Je commence par un inventaire fiable des OS et logiciels installés via un agent GLPI, Intune ou un RMM. Pour les 200 postes Windows, je déploie des anneaux de mise à jour (IT, pilote métier, majorité du parc, machines sensibles) sous Intune ou WSUS avec quelques jours de décalage entre chaque vague. Pour les applications tierces (navigateurs, PDF, Java), j'utilise un outil dédié comme WAPT, Intune ou PDQ. Pour les 30 serveurs, j'organise une fenêtre de maintenance mensuelle avec sauvegarde ou snapshot préalable, mise à jour nœud par nœud pour les clusters, puis vérification des services ; sous Linux, unattended-upgrades pour la sécurité ou des playbooks Ansible. Enfin, pour les failles critiques activement exploitées (bulletins CERT-FR, catalogue KEV), j'applique une procédure de changement d'urgence hors cycle, et je produis chaque mois un rapport de conformité en encadrant les exceptions par des mesures compensatoires.",
    say: "J'organise le patch management par inventaire, anneaux progressifs pour les postes, outil tiers comme WAPT, fenêtre mensuelle sauvegardée pour les serveurs, et procédure d'urgence sur alertes CERT-FR."
  },
  {
    q: "À 3 heures du matin, un serveur critique pour la production tombe en panne. Décrivez votre démarche.",
    ans: "Je commence par confirmer l'ampleur de la panne — quels services et quels utilisateurs sont impactés — et j'ouvre un incident P1. J'informe rapidement le responsable d'astreinte et, si nécessaire, les interlocuteurs métiers avec ce que l'on sait et l'heure du prochain point. Je rétablis le service par le moyen sûr le plus rapide : vérification de l'hyperviseur, du stockage et du réseau, redémarrage du service ou de la VM, ou bascule via Veeam Instant Recovery si besoin. Je consigne chaque action horodatée dans le ticket. En parallèle, je vérifie l'absence de signes de cyberattaque : en cas de suspicion de ransomware, la priorité passe à l'isolation et à l'alerte de la cellule de crise plutôt qu'au redémarrage. Une fois le service rétabli et validé avec les utilisateurs, je mène en journée une analyse de cause racine, j'ouvre un problème ITIL et je propose des mesures préventives.",
    say: "J'évalue l'impact, j'ouvre un P1 et je préviens l'astreinte. Après avoir écarté une cyberattaque, je rétablis vite via redémarrage ou Instant Recovery en traçant tout, puis je mène l'analyse post-incident."
  }
];
