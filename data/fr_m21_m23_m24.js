/* Version francaise de toutes les cartes des Modules 21 (30), 23 (27) et 24 (26).
   Les index correspondent strictement a l'ordre des cartes dans data/m21.js, data/m23.js et data/m24.js. */
globalThis.TFR = globalThis.TFR || {};

// ---------- Module 21 (0..29) : PKI et TLS en pratique ----------
globalThis.TFR[21] = [
  {
    q: "Quels noms sont couverts par le certificat `*.labcorp.fr` ?",
    c: "www.labcorp.fr et mail.labcorp.fr",
    w: [
      "labcorp.fr et www.labcorp.fr",
      "a.b.labcorp.fr",
      "Tous les sous-domaines à n'importe quelle profondeur"
    ],
    ex: "L'astérisque remplace exactement un seul label à gauche. Le domaine nu (apex) labcorp.fr et les sous-domaines de second niveau (a.b.labcorp.fr) ne sont pas couverts : il faut les ajouter séparément dans le SAN.",
    say: "Un certificat wildcard ne couvre qu'un seul niveau de sous-domaine à gauche. Le domaine nu et les sous-domaines plus profonds doivent être déclarés séparément dans le SAN."
  },
  {
    q: "Un site s'ouvre sans erreur sur PC, mais renvoie « unable to get local issuer certificate » sur Android et avec curl. Quelle est la cause la plus probable ?",
    c: "Le serveur n'envoie pas le certificat intermédiaire",
    w: [
      "Le certificat racine a expiré",
      "Le nom dans le SAN est incorrect",
      "TLS 1.3 est désactivé sur le serveur"
    ],
    ex: "Les navigateurs sur PC reconstruisent souvent la chaîne eux-mêmes via leur cache ou le champ AIA, contrairement aux mobiles et à curl. Correctif : configurer la chaîne complète (fullchain.pem) sur le serveur.",
    say: "Si le site fonctionne sur PC mais échoue sur Android ou curl, c'est généralement que le serveur n'envoie pas le certificat intermédiaire ; il faut configurer la chaîne complète."
  },
  {
    q: "En quoi un certificat EV diffère-t-il d'un certificat DV sur le plan de la robustesse du chiffrement ?",
    c: "En rien : seule la vérification de l'identité du propriétaire diffère",
    w: [
      "Un certificat EV utilise une clé cryptographique plus longue",
      "Un certificat EV active la PFS, contrairement au DV",
      "Un certificat DV ne chiffre pas du tout le trafic"
    ],
    ex: "Le DV vérifie uniquement le contrôle du domaine et est émis automatiquement, tandis que l'OV et l'EV valident aussi l'entité juridique. La cryptographie utilisée est strictement identique.",
    say: "Il n'y a aucune différence cryptographique entre un certificat EV et un DV : le chiffrement est identique, seule la vérification de l'identité de l'organisation change."
  },
  {
    q: "Quelle extension de certificat limite son usage (serverAuth, clientAuth, codeSigning) ? Indiquez le sigle.",
    ex: "L'EKU (Extended Key Usage) précise à quoi le certificat peut servir. Un certificat limité à serverAuth ne pourra pas être utilisé pour l'authentification client 802.1X ni pour signer du code.",
    say: "L'extension EKU, pour Extended Key Usage, définit les usages autorisés d'un certificat, par exemple l'authentification serveur, l'authentification client ou la signature de code."
  },
  {
    q: "Que fait l'OCSP stapling (agrafage OCSP) ?",
    c: "Le serveur joint lui-même à la poignée de main TLS une réponse OCSP récente signée par l'autorité de certification",
    w: [
      "Le client met en cache la CRL pendant 7 jours",
      "L'autorité de certification révoque le certificat automatiquement",
      "Le serveur signe la CRL avec sa propre clé privée"
    ],
    ex: "Le client n'a plus besoin d'interroger lui-même le répondeur OCSP de l'AC : c'est plus rapide, plus fiable, et l'AC ne voit pas quels sites l'utilisateur consulte.",
    say: "Avec l'OCSP stapling, le serveur fournit directement une preuve de validité récente signée par l'autorité de certification pendant le handshake TLS, ce qui améliore la latence et la confidentialité."
  },
  {
    q: "Quelle est la principale différence entre TLS 1.3 et TLS 1.2 ?",
    c: "Une poignée de main en un seul aller-retour (1-RTT) et uniquement des échanges de clés éphémères, donc la PFS est toujours assurée",
    w: [
      "La prise en charge de l'échange de clés RSA statique par compatibilité",
      "L'ajout de nouveaux algorithmes RC4 et 3DES",
      "Un fonctionnement sans aucun certificat serveur"
    ],
    ex: "TLS 1.3 supprime l'échange RSA statique, le mode CBC, RC4 et SHA-1 pour ne garder que des chiffrements AEAD (AES-GCM, ChaCha20-Poly1305). Le handshake est plus rapide et la Perfect Forward Secrecy est obligatoire.",
    say: "TLS 1.3 réduit le handshake à un seul aller-retour, supprime les algorithmes obsolètes et impose des échanges éphémères qui garantissent systématiquement la Perfect Forward Secrecy."
  },
  {
    q: "Quelles versions de protocoles faut-il désactiver sur un serveur aujourd'hui ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "SSL 3.0",
      "TLS 1.0",
      "TLS 1.1"
    ],
    w: [
      "TLS 1.2",
      "TLS 1.3"
    ],
    ex: "SSL 3.0, TLS 1.0 et TLS 1.1 sont obsolètes (failles POODLE, BEAST, hachages faibles), abandonnés par les navigateurs et proscrits par l'ANSSI. TLS 1.2 reste acceptable avec ECDHE et AES-GCM, et TLS 1.3 est la référence.",
    say: "Il faut désactiver SSL 3.0, TLS 1.0 et TLS 1.1 conformément aux recommandations de l'ANSSI, et ne conserver que TLS 1.2 bien configuré et TLS 1.3."
  },
  {
    q: "À quoi sert l'extension SNI (Server Name Indication) ?",
    c: "Le client indique le nom d'hôte dans le ClientHello afin que le serveur sélectionne le bon certificat",
    w: [
      "À masquer le nom du site vis-à-vis du fournisseur d'accès Internet",
      "À vérifier le statut de révocation du certificat",
      "À accélérer la reprise de session TLS"
    ],
    ex: "Sans SNI, une même adresse IP sur le port 443 ne pouvait héberger qu'un seul site HTTPS. Le SNI circule en clair dans le ClientHello ; l'extension ECH (Encrypted Client Hello) vise justement à le chiffrer.",
    say: "Le SNI permet au client d'annoncer le nom de domaine demandé dès le ClientHello pour que le serveur présente le bon certificat sur une adresse IP partagée."
  },
  {
    q: "Quel est l'effet de l'en-tête HTTP Strict-Transport-Security (HSTS) ?",
    c: "Pendant la durée max-age, le navigateur n'accède plus au site qu'en HTTPS",
    w: [
      "Il bloque le chargement de scripts depuis des domaines tiers",
      "Il active la vérification OCSP côté client",
      "Il chiffre automatiquement le contenu des cookies"
    ],
    ex: "HSTS protège contre le SSL stripping : même si l'utilisateur saisit http://, le navigateur force directement le passage en HTTPS. La liste HSTS preload est intégrée directement dans les navigateurs.",
    say: "L'en-tête HSTS impose au navigateur de ne contacter le site qu'en HTTPS pendant la durée définie, ce qui empêche les attaques de rétrogradation en HTTP."
  },
  {
    q: "Qu'est-ce que le mTLS (mutual TLS) ?",
    c: "Une authentification mutuelle dans laquelle le serveur et le client présentent chacun un certificat",
    w: [
      "Un flux TLS encapsulé sur du trafic multicast",
      "Un double chiffrement successif du trafic applicatif",
      "Une connexion TLS s'appuyant sur plusieurs autorités racines"
    ],
    ex: "Le mTLS est utilisé entre microservices et API, pour des VPN, en 802.1X EAP-TLS et dans les architectures Zero Trust : un client sans certificat valide est immédiatement rejeté.",
    say: "Le mTLS est une authentification mutuelle où le serveur et le client prouvent tous les deux leur identité par certificat, très utilisée pour les API, le VPN ou le 802.1X."
  },
  {
    q: "Quelle commande openssl complète permet d'afficher les dates de validité du certificat cert.pem ?",
    ex: "La sous-commande x509 lit le certificat, -noout masque la sortie PEM en Base64 et -dates affiche notBefore et notAfter. Pour n'afficher que l'expiration, on utilise -enddate.",
    say: "Pour vérifier les dates de validité d'un certificat sous Linux, j'exécute openssl x509 tiret in cert point pem tiret noout tiret dates."
  },
  {
    q: "Quelle commande openssl complète permet d'afficher tous les champs du certificat cert.pem en format lisible ?",
    ex: "L'option -text détaille le sujet, le SAN, l'émetteur, les dates, Key Usage, EKU, CDP et AIA. C'est le premier réflexe lors d'un diagnostic de certificat.",
    say: "Pour inspecter tous les champs d'un certificat, notamment le SAN, l'émetteur et l'EKU, j'utilise openssl x509 tiret in cert point pem tiret noout tiret text."
  },
  {
    q: "Vous avez besoin d'un certificat wildcard *.labcorp.fr via Let's Encrypt. Comment le protocole ACME valide-t-il le contrôle du domaine ?",
    c: "Uniquement via le défi DNS-01 avec un enregistrement TXT _acme-challenge",
    w: [
      "Via le défi HTTP-01 avec un fichier dans /.well-known/",
      "Par un e-mail de confirmation envoyé à admin@labcorp.fr",
      "Par une vérification des informations WHOIS du domaine"
    ],
    ex: "Le défi HTTP-01 ne prouve le contrôle que sur un nom d'hôte précis. Pour un wildcard, Let's Encrypt impose DNS-01, idéalement automatisé via l'API DNS avec un jeton restreint à la zone ou à l'enregistrement concerné.",
    say: "Pour délivrer un certificat wildcard avec Let's Encrypt, seul le challenge DNS-01 est accepté, via un enregistrement TXT acme-challenge mis à jour par API."
  },
  {
    q: "Combien de jours un certificat Let's Encrypt est-il valide ? Indiquez uniquement le nombre.",
    ex: "Un certificat Let's Encrypt dure 90 jours ; certbot déclenche généralement le renouvellement 30 jours avant échéance. Cette durée courte pousse volontairement à tout automatiser.",
    say: "Un certificat Let's Encrypt est valide 90 jours, avec un renouvellement automatique déclenché par défaut environ 30 jours avant son expiration."
  },
  {
    q: "Pourquoi la durée de validité maximale des certificats TLS publics est-elle progressivement réduite (200 jours dès 2026, puis 47 jours d'ici 2029) ?",
    c: "Pour limiter la fenêtre d'exposition d'une clé compromise ou d'un certificat erroné et imposer le renouvellement automatisé",
    w: [
      "Pour augmenter les revenus des autorités de certification",
      "En raison de la migration vers les algorithmes post-quantiques",
      "Parce que le protocole OCSP a été supprimé"
    ],
    ex: "La révocation fonctionnant mal en pratique, des certificats à courte durée de vie constituent la meilleure défense. Conséquence opérationnelle : il faut automatiser via ACME, car le renouvellement manuel annuel ne sera plus tenable.",
    say: "La réduction de validité jusqu'à 47 jours limite l'impact d'une compromission de clé et impose l'automatisation complète du cycle de vie via ACME."
  },
  {
    q: "Selon les bonnes pratiques, l'autorité de certification racine (Root CA) d'une PKI interne AD CS doit être…",
    c: "Hors ligne (éteinte) : elle n'émet que le certificat de l'autorité intermédiaire et sa propre CRL",
    w: [
      "Installée directement sur le contrôleur de domaine principal",
      "Configurée pour délivrer directement les certificats aux utilisateurs",
      "Exposée publiquement sur Internet pour la validation"
    ],
    ex: "Compromettre la racine compromet toute la PKI. On maintient donc la Root CA hors ligne (VM éteinte ou HSM) en ne la démarrant qu'une fois par an ou tous les deux ans, tandis qu'une Enterprise CA intermédiaire gère l'émission quotidienne.",
    say: "En bonne pratique PKI, l'autorité racine reste hors ligne et éteinte pour ne signer que l'autorité intermédiaire et sa CRL, afin qu'aucune attaque réseau ne puisse compromettre la racine."
  },
  {
    q: "Qu'est-ce que l'inscription automatique (autoenrollment) dans AD CS ?",
    c: "Les postes et utilisateurs obtiennent et renouvellent eux-mêmes leurs certificats selon un modèle (template) activé par GPO",
    w: [
      "La génération automatique d'une nouvelle autorité racine chaque année",
      "L'import automatique des certificats publics Let's Encrypt dans AD",
      "La révocation automatique d'un certificat dès le départ d'un salarié"
    ],
    ex: "Le modèle définit les usages, la durée et qui a le droit d'inscrire un certificat. L'autoenrollment permet de déployer sans effort manuel les certificats pour le 802.1X, le VPN, LDAPS ou la signature.",
    say: "L'autoenrollment AD CS permet aux machines et aux utilisateurs d'obtenir et de renouveler automatiquement leurs certificats par GPO selon des modèles définis, par exemple pour le 802.1X ou LDAPS."
  },
  {
    q: "Les utilisateurs ne passent plus l'authentification 802.1X EAP-TLS avec l'erreur « revocation server offline ». Que vérifiez-vous en premier ?",
    c: "L'accessibilité des URL CDP et AIA inscrites dans les certificats ainsi que la date d'expiration de la CRL",
    w: [
      "Le mot de passe de l'utilisateur dans Active Directory",
      "La version TLS configurée sur le commutateur d'accès",
      "La date d'expiration de la Root CA prévue dans 10 ans"
    ],
    ex: "Si le serveur RADIUS ne parvient pas à télécharger une CRL valide et non expirée, le contrôle de révocation échoue et l'accès réseau est refusé. On publie la CRL en HTTP sur un serveur joignable et on supervise sa date de prochaine mise à jour.",
    say: "Face à une erreur revocation server offline en EAP-TLS, je vérifie immédiatement si le serveur RADIUS accède aux points de distribution CDP et AIA et si la CRL n'a pas expiré."
  },
  {
    q: "Que doit couvrir la supervision des certificats ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "La date d'expiration avec alertes préventives à 30 et 7 jours",
      "L'intégralité de la chaîne de certification servie par le serveur",
      "La date de validité de la CRL de l'autorité interne"
    ],
    w: [
      "La couleur de l'icône de cadenas dans le navigateur",
      "La taille en octets du fichier .pem"
    ],
    ex: "Un certificat ou une CRL expirés figurent parmi les pannes les plus courantes. Zabbix, Centreon ou un script openssl surveillent l'échéance, la chaîne et le nom, en complément d'un inventaire avec propriétaires désignés.",
    say: "La supervision des certificats doit contrôler les dates d'expiration avec seuils à 30 et 7 jours, la chaîne complète présentée par le serveur ainsi que la validité de la CRL interne."
  },
  {
    q: "Quel est le meilleur endroit pour stocker la clé privée d'une autorité de certification ou d'un service critique ?",
    c: "Dans un HSM, un module matériel sécurisé dont la clé ne peut jamais être extraite",
    w: [
      "Dans un fichier .pem protégé par des permissions 600",
      "Dans un dépôt Git sous forme d'archive chiffrée",
      "Dans un fichier PFX déposé sur un partage réseau interne"
    ],
    ex: "Le HSM exécute les opérations de signature en interne sans jamais exposer la clé privée à l'extérieur. Dans le cloud, on utilise des équivalents dédiés comme Azure Key Vault Managed HSM ou AWS CloudHSM.",
    say: "La clé privée d'une autorité de certification ou d'un service critique doit être stockée dans un HSM matériel ou managé dans le cloud, afin qu'elle signe en interne sans jamais pouvoir être extraite."
  },
  {
    q: "Comment s'appelle le format texte de certificat contenant l'en-tête -----BEGIN CERTIFICATE----- ?",
    ex: "PEM est un encodage Base64 avec délimiteurs texte, très courant sous Linux, nginx et Apache. DER est le même certificat en binaire, et PFX/P12 est un conteneur protégé par mot de passe incluant la clé privée (Windows, IIS).",
    say: "Le format PEM est la représentation texte en Base64 d'un certificat, reconnaissable à ses en-têtes BEGIN CERTIFICATE, par opposition au format binaire DER et au conteneur PFX."
  },
  {
    q: "Qu'est-ce que le certificate pinning (épinglage de certificat) et quel risque comporte-t-il ?",
    c: "L'application n'accepte qu'une clé ou un certificat connu à l'avance ; lors d'un renouvellement planifié, elle risque de ne plus fonctionner",
    w: [
      "L'association stricte d'un certificat à une adresse IP, ce qui casse le NAT",
      "Le stockage du certificat dans la puce TPM, ce qui empêche la virtualisation",
      "La double signature d'un certificat par deux AC, ce qui casse OCSP"
    ],
    ex: "Le pinning protège notamment les applications mobiles contre un MITM avec une fausse AC, mais impose une gestion rigoureuse des rotations de clés. Dans les navigateurs, HPKP a été abandonné précisément à cause du risque d'auto-blocage.",
    say: "Le certificate pinning force une application à n'accepter qu'un certificat ou une clé précise contre le MITM, mais le moindre renouvellement mal anticipé peut bloquer totalement l'application."
  },
  {
    q: "Le proxy d'entreprise déchiffre le trafic HTTPS (inspection TLS). Que faut-il déployer sur les postes de travail ?",
    c: "Le certificat racine de l'AC du proxy dans le magasin d'autorités de confiance, généralement par GPO",
    w: [
      "La clé privée de chaque site web visité",
      "Un certificat client propre à chaque utilisateur",
      "Rien du tout, car TLS 1.3 autorise l'inspection nativement"
    ],
    ex: "Le proxy génère à la volée des certificats signés par sa propre AC. Sans approbation de cette AC sur les postes, tous les navigateurs affichent une alerte. Les sites bancaires et de santé sont en général exclus pour des raisons légales et de confidentialité.",
    say: "Pour que l'inspection HTTPS d'un proxy fonctionne sans alerte navigateur, il faut déployer le certificat racine du proxy dans le magasin de confiance des postes par GPO, tout en excluant les sites bancaires et médicaux."
  },
  {
    q: "Remettez dans le bon ordre les étapes d'émission d'un certificat pour un serveur web via une autorité interne.",
    items: [
      "Générer la paire de clés directement sur le serveur",
      "Créer la requête CSR avec les noms attendus dans le SAN",
      "Soumettre la CSR à l'autorité de certification et récupérer le certificat signé",
      "Installer le certificat sur le serveur avec sa chaîne complète",
      "Vérifier avec openssl s_client et ajouter le certificat à la supervision des expirations"
    ],
    ex: "La clé privée est toujours générée sur la machine qui l'utilisera et ne quitte jamais ce serveur. L'AC ne reçoit et ne signe que la partie publique contenue dans la CSR.",
    say: "Pour émettre un certificat serveur, je génère la clé sur le serveur, je crée la CSR avec les SAN, je la fais signer par l'AC, j'installe la chaîne complète puis je teste avec openssl s client et je supervise l'expiration."
  },
  {
    q: "Que permet d'obtenir une attaque par relais NTLM vers l'interface web d'inscription AD CS (ESC8) ?",
    c: "Un certificat au nom de la machine victime, par exemple un contrôleur de domaine, permettant ensuite de s'authentifier à sa place",
    w: [
      "La liste complète de tous les certificats déjà délivrés",
      "La désactivation à distance de la publication de la CRL",
      "Des droits de modification sur tous les modèles de certificats"
    ],
    ex: "Scénario classique : forcer un contrôleur de domaine à s'authentifier (ex. PetitPotam), relayer la session NTLM vers /certsrv et obtenir son certificat machine. Remédiation : désactiver l'inscription HTTP ou imposer HTTPS avec EPA, et réduire NTLM.",
    say: "ESC8 permet de relayer une authentification NTLM forcée, par exemple celle d'un contrôleur de domaine, vers le portail certsrv pour obtenir un certificat machine et prendre le contrôle du domaine."
  },
  {
    q: "Pourquoi privilégie-t-on en TLS 1.2 les suites cryptographiques avec ECDHE plutôt que l'échange de clés RSA statique ?",
    c: "ECDHE assure la Perfect Forward Secrecy : le vol ultérieur de la clé privée du serveur ne permet pas de déchiffrer le trafic enregistré auparavant",
    w: [
      "L'échange RSA statique est dix fois plus lent",
      "L'échange RSA statique ne fonctionne pas avec des certificats",
      "ECDHE évite d'avoir besoin d'un certificat serveur"
    ],
    ex: "Avec l'échange RSA statique, la clé de session est chiffrée avec la clé publique du serveur : quiconque vole plus tard la clé privée peut déchiffrer toutes les captures passées. ECDHE négocie une clé éphémère unique à chaque session.",
    say: "En TLS 1.2, je choisis ECDHE plutôt que l'échange RSA statique car il apporte la Perfect Forward Secrecy : même si la clé privée du serveur est volée plus tard, le trafic enregistré reste illisible."
  },
  {
    q: "En quoi un certificat auto-signé pose-t-il problème sur un site interne ?",
    c: "Les utilisateurs prennent l'habitude de cliquer sur « Continuer » malgré l'alerte, ce qui rend une attaque MITM indétectable",
    w: [
      "Son chiffrement est cryptographiquement plus faible qu'un certificat d'AC",
      "Il est techniquement incompatible avec TLS 1.3",
      "Il est impossible de l'installer sur un serveur IIS"
    ],
    ex: "Le chiffrement est identique, mais l'authenticité du serveur n'est plus vérifiée. La bonne pratique consiste à utiliser une AC interne dont la racine est distribuée par GPO, ou un certificat public.",
    say: "Un certificat auto-signé chiffre de la même façon, mais il habitue les utilisateurs à ignorer les alertes navigateur, ce qui masque une éventuelle attaque de l'homme du milieu."
  },
  {
    q: "Que contient une requête de signature de certificat (CSR) ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "La clé publique",
      "Les informations du sujet et les noms alternatifs (SAN)",
      "La signature réalisée avec la clé privée du demandeur"
    ],
    w: [
      "La clé privée du serveur",
      "La signature de l'autorité de certification"
    ],
    ex: "La CSR est signée par la clé privée du demandeur pour prouver à l'AC qu'il possède bien la clé correspondant à la clé publique transmise. La clé privée elle-même n'est jamais incluse dans la CSR.",
    say: "Une CSR contient la clé publique, le sujet avec les noms SAN et une signature prouvant la possession de la clé privée, mais jamais la clé privée elle-même."
  },
  {
    q: "Comment organiseriez-vous la gestion des certificats dans une entreprise qui en compte 200 et subit régulièrement des expirations ?",
    ans: "Je commence par un inventaire complet : découvrir tous les certificats en production (scan des ports 443, 636, 8443, magasins Windows, répartiteurs de charge), identifier chaque propriétaire métier et les dates d'expiration. J'automatise ensuite le cycle de vie : protocole ACME (certbot, win-acme ou clients intégrés aux reverse proxies et load balancers) pour les certificats publics, et AD CS avec modèles dédiés et autoenrollment pour les certificats internes. Je mets en place une supervision dédiée dans Zabbix ou Centreon avec des alertes à 30 et 7 jours ainsi qu'un contrôle de la chaîne complète. Côté sécurité, aucune clé privée ne traîne sur un partage réseau, et les clés critiques sont protégées dans un HSM ou un Key Vault. Je formalise enfin la gouvernance (qui demande, qui approuve, comment révoquer en cas de compromission) et je prépare la réduction de durée de vie jusqu'à 47 jours en planifiant le remplacement de tout équipement non automatisable.",
    say: "Je commence par inventorier tous les certificats et leurs responsables, puis j'automatise le renouvellement avec ACME et l'autoenrollment AD CS, je supervise les échéances à 30 et 7 jours, je protège les clés critiques en HSM et j'anticipe le passage à 47 jours."
  },
  {
    q: "Expliquez comment un navigateur décide qu'il peut faire confiance au certificat d'un site web.",
    ans: "Lors de la poignée de main TLS, le serveur envoie son certificat accompagné des certificats intermédiaires. Le navigateur reconstruit la chaîne de certification jusqu'à une autorité racine présente dans son magasin de confiance et vérifie chaque signature cryptographique. Il contrôle ensuite la période de validité, la correspondance exacte du nom de domaine dans le champ SAN, la présence de l'usage serverAuth dans l'EKU, ainsi que le statut de non-révocation via OCSP stapling, CRL ou ses propres listes de révocation. Le serveur prouve également qu'il détient bien la clé privée correspondante en signant les paramètres du handshake. Ce n'est qu'une fois ces vérifications réussies que le client et le serveur négocient la clé de session via ECDHE et chiffrent les échanges de façon symétrique.",
    say: "Le navigateur vérifie la chaîne jusqu'à une racine de confiance, les signatures, les dates, le nom dans le SAN, l'usage serverAuth et la non-révocation, puis le serveur prouve qu'il détient la clé privée avant l'échange de clé de session ECDHE."
  }
];

// ---------- Module 23 (0..26) : Messagerie et anti-phishing ----------
globalThis.TFR[23] = [
  {
    q: "Quel est le port SMTP submission utilisé par un client de messagerie pour envoyer des e-mails avec authentification et STARTTLS ?",
    ex: "Le port 25 sert aux échanges entre serveurs SMTP, le 587 à la soumission client avec STARTTLS et le 465 à la soumission en TLS implicite (SMTPS). Les FAI bloquent souvent le port 25 sortant depuis les accès grand public contre le spam.",
    say: "Le port SMTP submission avec authentification et STARTTLS est le port 587, tandis que le 465 utilise TLS implicite et le 25 sert au relais entre serveurs."
  },
  {
    q: "Quel est le port du protocole IMAPS (IMAP sur TLS) ?",
    ex: "IMAP utilise le port 143, IMAPS le 993, POP3 le 110 et POP3S le 995. IMAP synchronise les messages en les conservant sur le serveur, alors que POP3 les télécharge habituellement sur le poste client.",
    say: "IMAPS fonctionne sur le port 993 en TLS, alors qu'IMAP en clair est sur le 143 et POP3S sur le 995."
  },
  {
    q: "Quelle est la différence entre l'adresse d'enveloppe (MAIL FROM / Return-Path) et l'en-tête From: ?",
    c: "L'enveloppe est utilisée par les serveurs pour l'acheminement et les rebonds, tandis que From: est affiché à l'utilisateur ; ils peuvent être différents",
    w: [
      "Ce sont exactement le même champ sous deux noms différents",
      "L'en-tête From: est toujours vérifié directement par SPF",
      "L'adresse d'enveloppe s'affiche directement en en-tête dans Outlook"
    ],
    ex: "C'est pourquoi un e-mail de phishing peut réussir le test SPF avec le propre domaine de l'attaquant dans l'enveloppe tout en usurpant votre domaine dans From:. DMARC relie les deux grâce à l'alignement (alignment).",
    say: "L'adresse d'enveloppe Return-Path sert au routage entre serveurs alors que From est ce que voit l'utilisateur ; sans DMARC, un attaquant peut utiliser un autre domaine dans l'enveloppe pour passer SPF."
  },
  {
    q: "Quel domaine est vérifié par SPF ?",
    c: "Le domaine de l'adresse d'enveloppe (Return-Path / MAIL FROM)",
    w: [
      "Le domaine de l'en-tête visible From:",
      "Le domaine indiqué dans Reply-To",
      "Le domaine de la signature DKIM"
    ],
    ex: "SPF vérifie si l'adresse IP du serveur émetteur est autorisée à envoyer des e-mails pour le domaine d'enveloppe. SPF ne contrôle pas l'en-tête visible From: : c'est le rôle de DMARC.",
    say: "SPF vérifie uniquement le domaine de l'adresse d'enveloppe Return-Path par rapport à l'IP du serveur émetteur, et non le champ visible From."
  },
  {
    q: "Quelle est la différence entre -all et ~all dans un enregistrement SPF ?",
    c: "-all applique un rejet strict (fail) aux autres serveurs, tandis que ~all applique un échec souple (softfail) où le message est souvent accepté et marqué",
    w: [
      "-all autorise tous les serveurs d'envoi",
      "~all interdit tout transfert d'e-mail",
      "Aucune, ce sont deux syntaxes strictement équivalentes"
    ],
    ex: "Avec DMARC activé, les deux provoquent un échec SPF pour un serveur non autorisé. On démarre souvent avec ~all le temps de recenser avec certitude toutes les sources d'envoi légitimes.",
    say: "Dans SPF, moins all indique un échec strict pour les serveurs non listés, alors que tilde all correspond à un softfail souvent utilisé durant la phase d'inventaire des sources légitimes."
  },
  {
    q: "Pourquoi ne peut-on pas ajouter des directives include: à l'infini dans un enregistrement SPF ?",
    c: "La validation SPF est limitée à 10 requêtes DNS ; au-delà, elle renvoie une erreur permerror et SPF échoue",
    w: [
      "Un enregistrement TXT DNS est limité à 50 caractères",
      "Chaque include ajoute une minute de latence à la livraison",
      "Microsoft interdit techniquement plus de trois include"
    ],
    ex: "Chaque mécanisme include, a, mx ou exists consomme une requête DNS (y compris en cascade). Solutions : nettoyer les services inutilisés, dédier des sous-domaines aux plateformes d'envoi ou aplatir (flattening) prudemment le SPF.",
    say: "SPF impose une limite stricte de 10 requêtes DNS ; au-delà on obtient une erreur permerror, donc il faut nettoyer les includes inutiles ou isoler les outils tiers sur des sous-domaines."
  },
  {
    q: "Où est publiée la clé publique DKIM ?",
    c: "Dans le DNS, sous un enregistrement TXT de la forme selector._domainkey.domaine",
    w: [
      "Directement dans les en-têtes de chaque e-mail envoyé",
      "Localement sur le serveur de messagerie du destinataire",
      "Dans l'enregistrement MX du domaine"
    ],
    ex: "L'e-mail comporte un en-tête DKIM-Signature précisant le domaine (d=) et le sélecteur (s=). Le serveur destinataire récupère la clé publique dans le DNS et contrôle l'intégrité des en-têtes et du corps du message.",
    say: "La clé publique DKIM est publiée dans le DNS sous un enregistrement TXT combinant le sélecteur et dot domainkey, que le destinataire interroge pour vérifier la signature."
  },
  {
    q: "Quelle condition doit être remplie pour qu'un e-mail réussisse la vérification DMARC ?",
    c: "SPF ou DKIM doit réussir, avec un alignement (alignment) de son domaine sur celui de l'en-tête From:",
    w: [
      "SPF et DKIM doivent réussir tous les deux, quels que soient les domaines",
      "L'e-mail doit obligatoirement être signé en S/MIME",
      "L'expéditeur doit figurer dans le carnet d'adresses du destinataire"
    ],
    ex: "L'alignement est essentiel : un SPF valide pour le domaine d'une plateforme de routage ne suffit pas si From: affiche votre domaine. On configure donc une signature DKIM avec votre propre domaine sur les outils tiers.",
    say: "Pour passer DMARC, il faut qu'au moins SPF ou DKIM réussisse et que le domaine validé soit aligné avec le domaine affiché dans le champ From."
  },
  {
    q: "Quelle balise DMARC permet de spécifier l'adresse destinataire des rapports agrégés ?",
    ex: "Exemple : rua=mailto:dmarc@labcorp.fr. Elle déclenche l'envoi quotidien de rapports XML détaillant quelles IP émettent au nom de votre domaine et si SPF/DKIM réussissent ; on les exploite via des outils d'analyse DMARC.",
    say: "La balise rua dans l'enregistrement DMARC indique l'adresse qui reçoit les rapports XML agrégés quotidiens permettant de cartographier toutes les sources d'envoi du domaine."
  },
  {
    q: "Le domaine labcorp-old.fr n'envoie aucun e-mail. Quels enregistrements DNS faut-il configurer ?",
    c: "Un SPF « v=spf1 -all » et un DMARC « p=reject »",
    w: [
      "Aucun : comme il n'envoie pas de mails, il n'y a rien à protéger",
      "Uniquement un enregistrement MX pointant vers 127.0.0.1",
      "Un enregistrement SPF « +all »"
    ],
    ex: "Les domaines parqués ou inactifs sont des cibles faciles pour usurper votre marque en phishing. Un SPF -all combiné à DMARC p=reject bloque l'usurpation ; on peut aussi ajouter un enregistrement MX nul (RFC 7505).",
    say: "Même sur un domaine qui n'envoie pas d'e-mails, il faut publier un SPF en moins all et un DMARC en p égal reject, éventuellement complétés par un MX nul, pour bloquer toute usurpation."
  },
  {
    q: "Contre quoi une politique DMARC en p=reject ne protège-t-elle PAS ?",
    c: "Contre les domaines sosies (typosquatting comme labc0rp.fr) et les e-mails envoyés depuis de vraies boîtes compromises",
    w: [
      "Contre l'usurpation exacte de votre domaine dans l'en-tête From:",
      "Contre les e-mails envoyés en votre nom depuis des serveurs tiers non autorisés",
      "Contre le spoofing direct de votre domaine officiel"
    ],
    ex: "DMARC ne protège que le nom exact de votre domaine. Contre le typosquatting, il faut surveiller les dépôts de domaines, afficher une bannière Expéditeur externe et sensibiliser ; contre la compromission de boîtes, il faut le MFA.",
    say: "DMARC en mode reject protège contre l'usurpation exacte de notre domaine, mais pas contre les domaines sosies ni contre les e-mails émis depuis un compte légitime piraté."
  },
  {
    q: "Remettez dans le bon ordre la lecture des en-têtes Received pour reconstituer le trajet d'un e-mail.",
    items: [
      "Le Received tout en bas correspond au premier serveur côté expéditeur",
      "Les Received suivants en remontant retracent les relais intermédiaires",
      "Le Received tout en haut est ajouté par votre propre serveur de réception"
    ],
    ex: "Chaque relais empile son en-tête Received au sommet du message. Les lignes supérieures ajoutées par vos propres serveurs sont fiables, tandis que les lignes les plus basses peuvent être falsifiées par l'expéditeur.",
    say: "Les en-têtes Received se lisent toujours de bas en haut, de l'expéditeur jusqu'à notre serveur de réception en haut, qui est la seule partie totalement fiable."
  },
  {
    q: "Un mail affiche From: directeur@labcorp.fr, Reply-To: directeur.labcorp@gmail.com et demande un virement urgent et confidentiel. De quoi s'agit-il ?",
    c: "D'une FOVI typique (fraude au président) : la réponse partira vers l'adresse Gmail de l'attaquant",
    w: [
      "D'un transfert normal depuis la messagerie personnelle du dirigeant",
      "D'une simple erreur de configuration DKIM",
      "D'une campagne légitime envoyée depuis le CRM"
    ],
    ex: "Un Reply-To détourné, l'urgence, la confidentialité et une demande de virement forment le schéma classique de la FOVI. Réflexe impératif : contre-appel sur un numéro connu d'avance, jamais sur celui du mail.",
    say: "Un Reply-To externe combiné à l'urgence, au secret et à une demande de virement est une fraude au président classique ; il faut toujours vérifier par contre-appel sur un numéro connu."
  },
  {
    q: "Quel en-tête de messagerie indique les résultats des vérifications SPF, DKIM et DMARC effectuées par votre serveur ?",
    c: "Authentication-Results",
    w: [
      "X-Mailer",
      "Message-ID",
      "Content-Type"
    ],
    ex: "Exemple : Authentication-Results: spf=pass … dkim=fail … dmarc=fail. Dans Microsoft 365, les en-têtes X-Forefront-Antispam-Report et Received-SPF apportent aussi des indices précieux.",
    say: "L'en-tête Authentication-Results résume les verdicts SPF, DKIM et DMARC évalués par notre serveur de réception, ce qui en fait le premier champ à inspecter lors d'une analyse."
  },
  {
    q: "Des utilisateurs ont reçu un e-mail de phishing contenant un lien malveillant. Quelles actions mener ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "Rechercher et purger l'e-mail dans les boîtes de tous les destinataires",
      "Bloquer le domaine et l'URL sur la passerelle mail et le proxy web",
      "Identifier dans les journaux proxy et d'authentification qui a cliqué ou saisi son mot de passe"
    ],
    w: [
      "Supprimer le message uniquement dans la boîte de la personne qui l'a signalé",
      "Couper la messagerie de toute l'entreprise pendant une semaine"
    ],
    ex: "Ensuite, on réinitialise les mots de passe et on révoque les sessions des utilisateurs touchés, on injecte les IoC dans le SIEM, on remercie le collaborateur ayant donné l'alerte et on diffuse un message de vigilance si nécessaire.",
    say: "Face à un phishing actif, je purge le mail chez tous les destinataires, je bloque le domaine et l'URL sur la passerelle et le proxy, puis j'identifie les victimes dans les logs pour révoquer leurs sessions."
  },
  {
    q: "Quel est le principe de Safe Links (ou de la réécriture d'URL sur la passerelle mail) ?",
    c: "Analyser la destination du lien au moment du clic, et pas uniquement lors de la réception du message",
    w: [
      "Supprimer automatiquement tous les liens hypertextes des e-mails",
      "Chiffrer l'URL afin qu'elle reste secrète pour le destinataire",
      "Raccourcir les adresses web trop longues"
    ],
    ex: "Les attaquants envoient souvent un lien inoffensif à la livraison puis redirigent la page vers un site malveillant une heure plus tard. La vérification au moment du clic (time-of-click) déjoue cette technique.",
    say: "Safe Links réécrit les URL pour les réévaluer au moment précis du clic, ce qui contre les attaquants qui activent leur page malveillante après la livraison du mail."
  },
  {
    q: "Dans une solution antispam, qu'est-ce que le sandboxing des pièces jointes (bac à sable) ?",
    c: "L'exécution de la pièce jointe dans une VM isolée afin d'observer son comportement avant de la remettre à l'utilisateur",
    w: [
      "Le stockage séparé de toutes les pièces jointes sur un serveur dédié",
      "La compression automatique des pièces jointes dans une archive ZIP protégée",
      "Une simple analyse par signatures antivirus classiques"
    ],
    ex: "Le bac à sable détecte des malwares inconnus sans signature préalable. Les attaquants tentent toutefois de le contourner via des archives chiffrées par mot de passe ou des liens vers le cloud, d'où l'intérêt d'une défense en profondeur.",
    say: "Le sandboxing ouvre chaque pièce jointe dans une machine virtuelle isolée pour détecter un comportement malveillant inconnu avant livraison, en complément de l'analyse par signatures."
  },
  {
    q: "Pourquoi ajoute-t-on une bannière ou balise « Expéditeur externe » sur les e-mails venant de l'extérieur ?",
    c: "Pour alerter immédiatement l'utilisateur lorsqu'un prétendu dirigeant écrit en réalité depuis l'extérieur de l'entreprise",
    w: [
      "Parce que c'est une obligation légale explicite du RGPD",
      "Pour que le message réussisse le contrôle DMARC",
      "Pour diminuer le volume global de spam entrant"
    ],
    ex: "C'est une mesure simple et très efficace contre la FOVI et les domaines sosies. Dans Exchange Online, elle s'active via une règle de transport ou le marquage natif ExternalInOutlook.",
    say: "La balise Expéditeur externe aide l'utilisateur à repérer tout de suite une usurpation de nom ou un domaine sosie, en particulier sur les tentatives de fraude au président."
  },
  {
    q: "À quoi sert MTA-STS ?",
    c: "À exiger des serveurs expéditeurs qu'ils livrent les e-mails vers votre domaine uniquement en TLS avec un certificat vérifié",
    w: [
      "À signer cryptographiquement les e-mails comme DKIM",
      "À filtrer le spam en fonction de la réputation IP",
      "À chiffrer les boîtes aux lettres au repos sur le disque"
    ],
    ex: "Par défaut, STARTTLS entre serveurs SMTP est opportuniste : un attaquant sur le chemin peut le rétrograder en clair. MTA-STS (politique hébergée en HTTPS + enregistrement DNS) et les rapports TLS-RPT corrigent cette faiblesse.",
    say: "MTA-STS impose un chiffrement TLS authentifié entre serveurs SMTP pour empêcher la rétrogradation de STARTTLS en clair lors du transit des e-mails."
  },
  {
    q: "Quelle plateforme open source est utilisée pour mener des campagnes de phishing pédagogiques ?",
    ex: "Gophish envoie les e-mails de simulation, suit les clics et saisies d'identifiants puis redirige vers une page de sensibilisation. L'objectif est pédagogique : ancrer le réflexe de signalement, jamais de sanctionner.",
    say: "Gophish est une plateforme open source très utilisée pour simuler des campagnes de phishing à visée pédagogique et entraîner les collaborateurs à signaler les messages suspects."
  },
  {
    q: "Quel est l'indicateur le plus important à mesurer lors d'une campagne de simulation de phishing ?",
    c: "Le taux de signalement et la rapidité de la première alerte",
    w: [
      "Uniquement le pourcentage d'utilisateurs ayant cliqué",
      "Le nombre de sanctions disciplinaires appliquées",
      "Le nombre d'e-mails bloqués dans les courriers indésirables"
    ],
    ex: "Quelqu'un finira toujours par cliquer. L'essentiel est qu'un collaborateur signale le message très vite : cette première alerte permet à l'IT de purger le phishing chez tout le monde avant que des identifiants ne soient compromis.",
    say: "Dans une simulation de phishing, le meilleur indicateur est le taux et la rapidité de signalement, car la première alerte permet de purger le mail chez tous les autres utilisateurs."
  },
  {
    q: "Un attaquant pirate la vraie boîte du comptable d'un fournisseur et vous écrit pour annoncer un changement de RIB. DMARC passe. Qu'est-ce qui protège l'entreprise ?",
    c: "La procédure métier : tout changement de coordonnées bancaires doit être confirmé par téléphone sur un numéro connu d'avance",
    w: [
      "Une politique DMARC en p=reject",
      "Un antivirus analysant les pièces jointes",
      "Un enregistrement SPF -all côté fournisseur"
    ],
    ex: "L'e-mail provient réellement du domaine légitime du fournisseur, donc tous les contrôles techniques réussissent. Seul un contrôle organisationnel (double vérification sur un canal indépendant) évite le virement frauduleux.",
    say: "Lorsque la vraie boîte d'un fournisseur est compromise, SPF, DKIM et DMARC passent tous ; seule une procédure de contre-appel sur un numéro connu d'avance protège contre la fraude au changement de RIB."
  },
  {
    q: "Les newsletters de l'entreprise partent via un outil externe ; après le passage de DMARC à p=reject, elles sont rejetées. Quelle est la bonne correction ?",
    c: "Configurer la signature DKIM du prestataire avec le domaine de l'entreprise (ou un sous-domaine dédié) et l'autoriser dans SPF",
    w: [
      "Revenir définitivement en p=none",
      "Supprimer l'enregistrement DMARC",
      "Envoyer les newsletters depuis une adresse gmail.com"
    ],
    ex: "Sans alignement SPF ou DKIM avec le domaine From:, DMARC rejette les messages. Bonne pratique : dédier un sous-domaine au marketing (ex. news.labcorp.fr) avec ses propres enregistrements SPF, DKIM et DMARC.",
    say: "Si un outil de routage externe est rejeté après le passage en DMARC reject, je configure sa signature DKIM avec notre domaine ou un sous-domaine dédié et je mets à jour son enregistrement SPF."
  },
  {
    q: "Un e-mail réussit le contrôle SPF, mais échoue au contrôle DMARC. Pourquoi cela arrive-t-il ?",
    c: "SPF a validé le domaine d'enveloppe, qui ne correspond pas au domaine du champ From:, et DKIM est absent ou non aligné",
    w: [
      "Parce que SPF et DMARC vérifient exactement la même chose",
      "Parce que DMARC ne tient compte que de DKIM",
      "Parce que le serveur destinataire ne supporte pas SPF"
    ],
    ex: "Cas classique d'un CRM : Return-Path bounce.crm.com (SPF pass), mais From: labcorp.fr. En l'absence de signature DKIM alignée sur labcorp.fr, le verdict DMARC est fail.",
    say: "Un mail peut passer SPF mais échouer DMARC si le domaine d'enveloppe validé par SPF n'est pas aligné avec le domaine visible From et qu'aucune signature DKIM alignée ne compense."
  },
  {
    q: "Pourquoi le transfert automatique d'un e-mail (forward) casse-t-il souvent SPF mais pas DKIM ?",
    c: "Le message repart depuis l'IP du serveur qui transfère, absente du SPF d'origine, alors que la signature DKIM reste intacte",
    w: [
      "Le transfert supprime systématiquement la signature DKIM",
      "SPF ne fonctionne pas sur les réseaux IPv6",
      "DKIM n'est vérifié que par le tout premier destinataire"
    ],
    ex: "C'est pourquoi DKIM est indispensable pour la fiabilité de DMARC : la signature survit au transfert tant que le contenu n'est pas altéré. Pour les listes de diffusion qui modifient le sujet ou le corps, on recourt au protocole ARC.",
    say: "Lors d'un transfert automatique, l'adresse IP change et fait échouer SPF, tandis que la signature cryptographique DKIM reste valide tant que le contenu n'est pas modifié."
  },
  {
    q: "Un utilisateur vous transfère un e-mail suspect. Comment procédez-vous pour l'analyser ?",
    ans: "Je n'ouvre jamais les liens ni les pièces jointes directement sur mon poste de production. J'examine d'abord les en-têtes complets : Authentication-Results pour SPF, DKIM et DMARC, la cohérence entre From, Return-Path et Reply-To, la recherche d'un éventuel domaine sosie, puis la chaîne Received de bas en haut pour identifier la vraie source. Je vérifie ensuite les URL réelles sans cliquer, en contrôlant leur réputation dans VirusTotal ou urlscan.io, et j'analyse l'empreinte (hash) ou le comportement de la pièce jointe en bac à sable (sandbox). Si le caractère malveillant est confirmé, je bloque le domaine, l'URL et le hash sur la passerelle mail et le proxy, je recherche et purge le message dans toutes les boîtes aux lettres, puis je croise les journaux proxy et d'authentification pour repérer qui a cliqué ou saisi ses identifiants afin de réinitialiser les mots de passe et révoquer les sessions. Enfin, j'intègre les IoC dans le SIEM et je remercie l'utilisateur pour son signalement.",
    say: "Sans cliquer ni ouvrir la pièce jointe, j'analyse les en-têtes SPF DKIM DMARC, Reply-To et Received, puis les URL et hash en sandbox ; si c'est malveillant, je bloque, je purge chez tout le monde et je vérifie les logs pour révoquer les sessions touchées."
  },
  {
    q: "Expliquez comment SPF, DKIM et DMARC fonctionnent ensemble.",
    ans: "SPF est un enregistrement DNS listant les serveurs IP autorisés à envoyer des e-mails pour le domaine d'enveloppe (Return-Path). DKIM appose une signature cryptographique sur les en-têtes et le corps du message avec la clé privée du domaine, vérifiable grâce à la clé publique publiée dans le DNS ; cette signature résiste au transfert automatique. Pris séparément, aucun des deux ne protège le champ visible From:. DMARC fait le lien entre eux : un message est validé si SPF ou DKIM réussit ET si son domaine est aligné avec le domaine affiché dans From:. DMARC définit en plus l'action à appliquer en cas d'échec — none, quarantine ou reject — et permet de recevoir des rapports agrégés (rua) pour recenser toutes les sources légitimes avant de durcir la politique étape par étape de none vers reject.",
    say: "SPF autorise les serveurs d'envoi pour l'enveloppe, DKIM signe cryptographiquement le message, et DMARC impose leur alignement avec le champ From en définissant une politique progressive de none à reject grâce aux rapports rua."
  }
];

// ---------- Module 24 (0..25) : Securisation d'Active Directory ----------
globalThis.TFR[24] = [
  {
    q: "Quels actifs appartiennent au niveau 0 (Tier 0) dans le modèle en tiers d'Active Directory ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "Les contrôleurs de domaine",
      "Le serveur Entra Connect",
      "L'autorité de certification AD CS",
      "Le serveur de sauvegarde des contrôleurs de domaine"
    ],
    w: [
      "Le serveur de fichiers d'un service métier",
      "Le poste de travail d'un comptable"
    ],
    ex: "Le Tier 0 regroupe tout composant capable d'administrer Active Directory ou d'accéder à ses secrets. Compromettre un seul de ces serveurs revient à compromettre tout le domaine : ils doivent tous recevoir le même niveau maximal de protection.",
    say: "Le Tier 0 regroupe les contrôleurs de domaine mais aussi tout actif pouvant prendre le contrôle de l'AD, comme Entra Connect, l'autorité AD CS et le serveur de sauvegarde des contrôleurs."
  },
  {
    q: "Pourquoi un administrateur de domaine ne doit-il jamais ouvrir de session sur un poste utilisateur, même pour dépanner ?",
    c: "Ses identifiants restent en mémoire sur le poste et un attaquant présent sur la machine peut les voler",
    w: [
      "Parce que c'est interdit par le RGPD",
      "Parce que son profil utilisateur sature le disque dur",
      "Parce que les GPO s'appliquent en double"
    ],
    ex: "Une ouverture de session interactive ou RDP laisse des empreintes NTLM et des tickets Kerberos dans LSASS. Si le poste est déjà compromis, l'attaquant devient Domain Admin. Le support utilisateur doit se faire avec un compte dédié Tier 2.",
    say: "Un administrateur de domaine ne se connecte jamais sur un poste utilisateur car ses secrets restent exposés en mémoire dans LSASS ; le dépannage de poste doit passer par un compte dédié Tier 2."
  },
  {
    q: "Qu'est-ce qu'un PAW (Privileged Access Workstation) ?",
    c: "Un poste d'administration dédié et durci, sans messagerie ni navigation Internet",
    w: [
      "Le mot de passe du compte administrateur Windows",
      "Un portail web de réinitialisation de mots de passe",
      "Un compte doté de privilèges sur tous les niveaux"
    ],
    ex: "Un poste d'administration (PAW) isole les tâches sensibles des usages bureautiques. Si un administrateur consulte ses mails et navigue sur le web depuis la même machine, un seul phishing donne immédiatement accès à ses privilèges.",
    say: "Un PAW est un poste d'administration dédié et durci, coupé de la messagerie et d'Internet, qui protège les comptes à privilèges contre le phishing et les compromissions bureautiques."
  },
  {
    q: "Outre l'unicité du mot de passe, qu'apporte Windows LAPS par rapport à un mot de passe d'administrateur local identique sur tous les postes ?",
    c: "Le mot de passe est stocké dans AD ou Entra ID avec contrôle d'accès et renouvelé automatiquement selon une fréquence définie",
    w: [
      "Il désactive complètement le compte administrateur local",
      "Il chiffre automatiquement le disque dur du poste",
      "Il bloque toute connexion réseau vers le poste"
    ],
    ex: "Seul le groupe de support habilité peut lire le mot de passe, chaque consultation est journalisée et on peut déclencher une rotation juste après usage. Windows LAPS est intégré nativement dans Windows depuis 2023.",
    say: "Windows LAPS génère un mot de passe administrateur local unique par machine, le stocke de façon sécurisée et auditée dans AD ou Entra ID, et assure sa rotation automatique."
  },
  {
    q: "Un compte de service ne peut pas être migré vers un gMSA. Comment réduire le risque de Kerberoasting ?",
    c: "Utiliser un mot de passe aléatoire d'au moins 25 caractères, imposer AES uniquement, appliquer le moindre privilège et superviser les demandes de tickets",
    w: [
      "Ajouter ce compte au groupe Protected Users",
      "Désactiver complètement Kerberos pour ce compte",
      "Lui donner les droits Domain Admin pour éviter les erreurs de droits"
    ],
    ex: "Le Kerberoasting casse le mot de passe hors ligne : un mot de passe long et aléatoire rend le cassage impraticable. Le groupe Protected Users ne convient pas aux comptes de service car il casse généralement le fonctionnement du service.",
    say: "Si un compte de service ne supporte pas le gMSA, je réduis le risque de Kerberoasting avec un mot de passe aléatoire d'au moins 25 caractères, du chiffrement AES uniquement, le moindre privilège et une surveillance SIEM."
  },
  {
    q: "Pourquoi réinitialise-t-on le mot de passe du compte krbtgt deux fois après une compromission d'Active Directory ?",
    c: "AD conserve le mot de passe actuel et le précédent de krbtgt : seules deux rotations invalident tous les Golden Tickets forgés",
    w: [
      "Parce que la première réinitialisation ne se réplique jamais",
      "Parce que c'est une exigence contractuelle de la licence Microsoft",
      "Parce que la seconde rotation sert uniquement à Entra ID"
    ],
    ex: "Il faut patienter entre les deux rotations plus longtemps que la durée de vie maximale d'un TGT (10 heures par défaut) et vérifier la réplication complète, sous peine de casser l'authentification. Microsoft fournit le script officiel New-KrbtgtKeys.ps1.",
    say: "Active Directory garde en mémoire le mot de passe actuel et le précédent de krbtgt ; il faut donc le réinitialiser deux fois en respectant un délai supérieur à la durée de vie des TGT pour invalider tout Golden Ticket."
  },
  {
    q: "Quel est le danger de la délégation Kerberos non contrainte (unconstrained delegation) sur un serveur ?",
    c: "Le serveur reçoit et conserve en mémoire le TGT de toute personne qui s'y connecte : sa compromission expose les tickets des administrateurs",
    w: [
      "Le serveur peut modifier les mots de passe de tous les utilisateurs",
      "Le serveur cesse de vérifier les signatures SMB",
      "Les tickets Kerberos sont émis sans date d'expiration"
    ],
    ex: "En forçant un contrôleur de domaine à s'authentifier vers ce serveur (attaque de coercition comme PrinterBug), un attaquant récupère le TGT du contrôleur. Il faut la remplacer par de la délégation contrainte ou RBCD.",
    say: "Un serveur en délégation Kerberos non contrainte stocke en mémoire le TGT de quiconque s'y connecte ; s'il est compromis, un attaquant peut récupérer le ticket d'un admin ou même d'un contrôleur de domaine."
  },
  {
    q: "Quel mot complète l'option de compte AD empêchant la délégation de ses identifiants (Account is … and cannot be delegated) ?",
    ex: "On coche cette option sur tous les comptes à privilèges. Les membres du groupe Protected Users bénéficient automatiquement de cette protection.",
    say: "L'option Account is sensitive and cannot be delegated empêche qu'un compte privilégié soit délégué via Kerberos ; elle s'applique aussi automatiquement aux membres du groupe Protected Users."
  },
  {
    q: "Qu'est-ce que cpassword dans les Group Policy Preferences (GPP) et pourquoi est-ce critique ?",
    c: "Un mot de passe stocké dans SYSVOL et chiffré avec une clé AES publiée par Microsoft : tout utilisateur du domaine peut le déchiffrer",
    w: [
      "Le condensat du mot de passe krbtgt stocké dans le registre",
      "Le mot de passe DSRM stocké dans la base NTDS.dit",
      "Une clé Wi-Fi enregistrée dans un profil GPO"
    ],
    ex: "Le partage SYSVOL est lisible par tous les utilisateurs authentifiés du domaine. On repère ces reliquats en cherchant cpassword dans les fichiers XML de SYSVOL ou avec PingCastle, puis on supprime ces réglages et on change les mots de passe exposés.",
    say: "Le champ cpassword dans les anciennes préférences GPO du partage SYSVOL utilise une clé de chiffrement publique de Microsoft ; n'importe quel utilisateur du domaine peut donc le déchiffrer."
  },
  {
    q: "Que permet de visualiser l'outil BloodHound ?",
    c: "Un graphe des chemins d'attaque montrant par quels groupes, droits ACL et sessions un utilisateur peut devenir Domain Admin",
    w: [
      "La liste des vulnérabilités CVE présentes sur les contrôleurs de domaine",
      "Le journal des ouvertures de session en temps réel",
      "La latence de réplication Active Directory entre sites"
    ],
    ex: "Utilisé aussi bien par les attaquants que par les défenseurs, BloodHound aide à repérer les chemins les plus courts vers Domain Admins afin de les couper (droits excessifs, sessions admin sur des postes utilisateurs).",
    say: "BloodHound cartographie les chemins d'attaque dans Active Directory à travers les groupes, les ACL et les sessions actives, ce qui permet d'identifier et de couper les accès menant à Domain Admins."
  },
  {
    q: "Quel outil gratuit de l'ANSSI sert à collecter les données d'Active Directory en vue d'un audit ?",
    ex: "ORADAD réalise la collecte des objets et configurations AD, ensuite analysés par l'ANSSI ou un auditeur. Pour une auto-évaluation rapide, PingCastle est également très populaire car il fournit directement un score de risque et des recommandations.",
    say: "ORADAD est l'outil gratuit fourni par l'ANSSI pour collecter les données d'un Active Directory lors d'un audit de sécurité, souvent complété par PingCastle pour le suivi régulier."
  },
  {
    q: "Quels droits ACL sur des objets Active Directory sont dangereux s'ils sont accordés à un utilisateur standard ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "GenericAll",
      "WriteDACL",
      "WriteOwner",
      "Replicating Directory Changes All sur le domaine"
    ],
    w: [
      "Read sur un objet utilisateur",
      "List Contents sur une OU"
    ],
    ex: "GenericAll et WriteDACL permettent de réinitialiser un mot de passe ou de s'octroyer tous les droits, WriteOwner de devenir propriétaire de l'objet, et les droits de réplication d'effectuer un DCSync. La lecture de l'annuaire est quant à elle accordée par défaut.",
    say: "Les droits ACL critiques à surveiller sur des comptes non privilégiés sont GenericAll, WriteDACL, WriteOwner et les droits de réplication du domaine qui permettent une attaque DCSync."
  },
  {
    q: "Quel est le rôle d'AdminSDHolder dans Active Directory ?",
    c: "Réappliquer toutes les heures son modèle de permissions ACL sur les membres des groupes protégés (Domain Admins, etc.)",
    w: [
      "Conserver une sauvegarde chiffrée des mots de passe administrateur",
      "Bloquer les connexions administrateur en dehors des heures ouvrées",
      "Signer cryptographiquement les objets GPO du domaine"
    ],
    ex: "C'est un mécanisme de protection contre une délégation accidentelle sur les comptes privilégiés. En revanche, si un attaquant modifie l'ACL d'AdminSDHolder lui-même, ses droits malveillants seront restaurés chaque heure comme une porte dérobée persistante : il faut donc surveiller toute modification.",
    say: "AdminSDHolder réécrit toutes les heures les ACL des comptes privilégiés pour éviter les délégations non voulues, mais s'il est modifié par un attaquant, il devient une porte dérobée persistante à superviser."
  },
  {
    q: "Qu'est-ce qu'un compte honeytoken (compte leurre) dans Active Directory ?",
    c: "Un compte appât inutilisé (par exemple doté d'un SPN) dont la moindre sollicitation trahit une attaque",
    w: [
      "Un compte de test utilisant un mot de passe faible",
      "Un compte temporaire créé pour un prestataire externe",
      "Un compte dédié aux essais de déploiement MFA"
    ],
    ex: "Lors d'une phase de reconnaissance ou d'un Kerberoasting, l'attaquant demande un ticket sur ce compte : l'événement 4769 déclenche aussitôt une alerte haute fidélité, quasiment sans faux positifs.",
    say: "Un compte honeytoken est un compte leurre sans usage légitime, souvent muni d'un SPN, de sorte que toute tentative de connexion ou demande de ticket déclenche immédiatement une alerte fiable."
  },
  {
    q: "Comment détecter une attaque DCSync dans les journaux d'un contrôleur de domaine ?",
    c: "Un événement 4662 comportant les GUID de droits de réplication, émis par un compte qui n'est pas un contrôleur de domaine",
    w: [
      "Un événement 4625 avec le code d'erreur 0xC000006A",
      "Un événement 1102 dans le journal Sécurité",
      "Un événement 4740 sur l'émulateur PDC"
    ],
    ex: "Seuls les contrôleurs de domaine (et le compte Entra Connect en mode PHS) doivent légitimement demander une réplication. Une requête provenant d'un poste utilisateur signale un DCSync. Il faut activer l'audit Directory Service Access ; Defender for Identity et les sondes NDR le détectent aussi très bien.",
    say: "On détecte un DCSync via l'événement Windows 4662 sur les GUID de réplication déclenché par un compte qui n'est pas un contrôleur de domaine, en complément d'une sonde réseau ou de Defender for Identity."
  },
  {
    q: "Pourquoi faut-il désactiver le chiffrement RC4 pour Kerberos dans un domaine Active Directory ?",
    c: "Les tickets chiffrés en RC4 se cassent beaucoup plus vite hors ligne, et une demande RC4 devient un signal fort de Kerberoasting",
    w: [
      "Parce que RC4 ne fonctionne plus sous Windows 11",
      "Parce que RC4 empêche la réplication entre contrôleurs de domaine",
      "Parce que RC4 exige une licence Windows Server spécifique"
    ],
    ex: "Lorsque seul AES reste autorisé, le Kerberoasting devient nettement plus lent et plus visible. Avant de couper RC4, on identifie les systèmes anciens et les comptes sans clés AES dont le mot de passe n'a pas changé depuis des années.",
    say: "Désactiver RC4 au profit d'AES ralentit fortement le cassage hors ligne des tickets Kerberos et rend toute demande RC4 immédiatement suspecte en supervision."
  },
  {
    q: "Quel mécanisme protège contre le relais NTLM au niveau du protocole SMB ?",
    c: "La signature SMB (SMB signing) activée et exigée sur les clients et les serveurs",
    w: [
      "L'activation du protocole SMBv1",
      "L'activation de NetBIOS sur TCP/IP",
      "L'ouverture du partage administratif IPC$"
    ],
    ex: "La signature empêche de relayer une authentification vers un autre serveur. Pour LDAP, on active la signature et le channel binding ; pour le web, on active l'EPA et on sort progressivement de NTLM. Sous Windows 11 24H2, la signature SMB est exigée par défaut.",
    say: "La signature SMB obligatoire sur les clients et les serveurs empêche le relais NTLM sur SMB, tandis qu'on applique la signature et le channel binding sur LDAP et l'EPA sur HTTP."
  },
  {
    q: "Que permet la corbeille Active Directory (AD Recycle Bin) ?",
    c: "Restaurer un objet supprimé avec tous ses attributs et appartenances aux groupes sans passer par une sauvegarde",
    w: [
      "Reconstruire entièrement la forêt après un ransomware",
      "Annuler automatiquement les modifications d'une GPO",
      "Récupérer des fichiers effacés sur un serveur de fichiers"
    ],
    ex: "Elle s'active une seule fois au niveau de la forêt de façon irréversible. La restauration se fait via Restore-ADObject ou le Centre d'administration AD, mais elle ne remplace pas un plan de reprise en cas de compromission du domaine.",
    say: "La corbeille Active Directory permet de restaurer rapidement un utilisateur ou un groupe supprimé avec tous ses attributs et appartenances sans restaurer une sauvegarde, mais elle ne protège pas contre une compromission du domaine."
  },
  {
    q: "Qu'est-ce que le mot de passe DSRM sur un contrôleur de domaine ?",
    c: "Le mot de passe du compte administrateur local utilisé en mode de restauration des services d'annuaire",
    w: [
      "Le mot de passe du compte krbtgt",
      "Le mot de passe du compte Administrator du domaine",
      "Le mot de passe de connexion à Entra ID"
    ],
    ex: "Il est indispensable pour une restauration faisant autorité. Il doit être unique par contrôleur, conservé en coffre-fort et renouvelé périodiquement via ntdsutil. Attention : si la connexion réseau DSRM est activée, un attaquant peut l'exploiter comme porte dérobée.",
    say: "Le mot de passe DSRM est le mot de passe administrateur local du contrôleur de domaine pour le mode de restauration d'annuaire ; il doit être unique, stocké en coffre-fort et changé régulièrement."
  },
  {
    q: "Remettez dans le bon ordre les priorités de réduction des risques AD après un audit PingCastle présentant un mauvais score.",
    items: [
      "Couper les chemins directs vers Domain Admins : membres superflus, ACL dangereuses, délégations",
      "Désactiver les protocoles obsolètes : SMBv1, NTLMv1, LLMNR, RC4",
      "Déployer LAPS et le modèle en tiers avec des comptes d'administration séparés",
      "Mettre en place la supervision des groupes privilégiés et des indicateurs d'attaque",
      "Relancer l'audit régulièrement et pérenniser les acquis par des procédures"
    ],
    ex: "On élimine d'abord ce qui donne directement les clés du domaine à un attaquant, puis on durcit les protocoles, avant de transformer l'architecture et de superviser dans la durée. L'audit doit être périodique, pas ponctuel.",
    say: "Après un mauvais score PingCastle, je coupe d'abord les chemins directs vers Domain Admins, puis je désactive les protocoles faibles, je déploie LAPS et le tiering, je supervise les groupes critiques et je réaudite régulièrement."
  },
  {
    q: "Que permet un silo de stratégie d'authentification (Authentication Policy Silo) dans Active Directory ?",
    c: "Restreindre les comptes privilégiés pour qu'ils ne puissent s'authentifier que sur des machines précises, comme les PAW et les contrôleurs de domaine",
    w: [
      "Stocker les mots de passe des utilisateurs dans un coffre chiffré",
      "Découper une forêt en plusieurs domaines indépendants",
      "Accorder des droits administrateur temporaires à la demande"
    ],
    ex: "C'est l'application technique du modèle en tiers : même si un administrateur tente de se connecter sur un poste bureautique, Kerberos refuse de délivrer un ticket. Cela nécessite un niveau fonctionnel de domaine 2012 R2 minimum.",
    say: "Un silo d'authentification AD applique techniquement le tiering au niveau Kerberos en n'autorisant les comptes privilégiés à s'ouvrir que sur des machines autorisées comme les PAW et les contrôleurs de domaine."
  },
  {
    q: "Pourquoi aucun compte de service ne doit-il figurer dans le groupe Domain Admins ?",
    c: "Leurs mots de passe sont souvent stockés dans des scripts ou configurations, changent rarement et exposent le domaine au Kerberoasting",
    w: [
      "Parce qu'un compte de service ne peut techniquement pas appartenir à un groupe",
      "Parce que cela bloque la réplication Active Directory",
      "Parce que les conditions de licence Microsoft l'interdisent"
    ],
    ex: "Lorsqu'un éditeur demande les droits Domain Admin pour un service, une délégation granulaire sur une OU précise suffit presque toujours. Compromettre un tel compte livre immédiatement tout le domaine.",
    say: "Mettre un compte de service dans Domain Admins est très risqué car son mot de passe change rarement et reste exposé au Kerberoasting ; il faut le remplacer par une délégation ciblée."
  },
  {
    q: "Que fait Windows Defender Credential Guard ?",
    c: "Il isole les condensats NTLM et les tickets Kerberos dans un conteneur virtualisé inaccessible même à un administrateur du système",
    w: [
      "Il chiffre l'intégralité du disque dur du poste",
      "Il bloque toute ouverture de session sans MFA",
      "Il interdit complètement l'exécution de PowerShell"
    ],
    ex: "Un outil comme Mimikatz exécuté en administrateur ne peut plus extraire les secrets en clair de LSASS. Credential Guard repose sur la sécurité basée sur la virtualisation (VBS, Secure Boot, TPM) et est activé par défaut sur Windows 11 Enterprise récent.",
    say: "Credential Guard isole les secrets NTLM et Kerberos dans un environnement virtualisé hors d'atteinte de l'OS, ce qui empêche des outils comme Mimikatz de les lire dans LSASS."
  },
  {
    q: "Un attaquant a obtenu les privilèges Domain Admin. Après avoir nettoyé les malwares, que faut-il impérativement faire sur les comptes AD ?",
    c: "Changer les mots de passe de tous les comptes privilégiés et de service, réinitialiser deux fois krbtgt et rechercher les portes dérobées (AdminSDHolder, SID History, GPO, délégations)",
    w: [
      "Il suffit de supprimer le compte utilisé par l'attaquant",
      "Réinstaller uniquement les contrôleurs de domaine sans toucher aux comptes",
      "Changer uniquement le mot de passe du compte Administrator"
    ],
    ex: "Avec les droits Domain Admin, l'attaquant a pu réaliser un DCSync, forger un Golden Ticket ou implanter des droits cachés. Dans bien des cas, une reconstruction complète de la forêt (forest recovery) accompagnée d'un prestataire PRIS ou de l'ANSSI reste la voie la plus sûre.",
    say: "Après une compromission Domain Admin, il faut changer les mots de passe des comptes critiques et de service, réinitialiser deux fois krbtgt et auditer toutes les persistances comme AdminSDHolder, SID History et les GPO."
  },
  {
    q: "Comment durciriez-vous l'Active Directory d'une entreprise où tous les administrateurs sont Domain Admins et travaillent depuis leurs PC bureautiques ?",
    ans: "Je démarre par un état des lieux complet avec PingCastle ou ORADAD et BloodHound afin de cartographier les chemins vers Domain Admins. J'instaure ensuite le modèle en tiers : limiter Domain Admins à 2 ou 3 personnes avec des comptes Tier 0 dédiés utilisés uniquement depuis des PAW vers les contrôleurs de domaine, créer des comptes séparés Tier 1 pour les serveurs et Tier 2 pour les postes avec délégation sur les OU, et bloquer les connexions inter-tiers par GPO ou Authentication Policy Silos. Je déploie Windows LAPS sur toutes les machines, le groupe Protected Users pour les administrateurs et Credential Guard. Je sors tous les comptes de service de Domain Admins en les migrant vers des gMSA ou des mots de passe aléatoires très longs. Côté protocoles, je coupe SMBv1, NTLMv1, LLMNR, NBT-NS et RC4, j'impose les signatures SMB et LDAP, et j'élimine les délégations non contraintes ainsi que les mots de passe GPP. Enfin, je supervise dans le SIEM les groupes privilégiés et les signaux de Kerberoasting ou DCSync, je sécurise des sauvegardes System State hors ligne des contrôleurs et je réaudite l'AD tous les six mois.",
    say: "Je commence par un audit PingCastle et BloodHound, puis j'applique le modèle en tiers avec PAW et silos, je déploie LAPS, Protected Users et Credential Guard, je coupe les protocoles faibles et je mets en place la supervision SIEM et des sauvegardes hors ligne."
  },
  {
    q: "Que vérifieriez-vous dans un Active Directory pour savoir si un attaquant peut devenir rapidement administrateur de domaine ?",
    ans: "Je vérifie d'abord la composition des groupes privilégiés (Domain Admins, Enterprise Admins, Administrators, Account Operators, Backup Operators, Schema Admins) pour repérer les comptes superflus et les comptes de service. Je cherche les comptes avec SPN au mot de passe faible (Kerberoasting) et ceux sans pré-authentification Kerberos (AS-REP roasting), ainsi que les serveurs en délégation non contrainte. J'audite les ACL dangereuses (GenericAll, WriteDACL, WriteOwner, droits de réplication DCSync) et toute altération d'AdminSDHolder. Je contrôle la présence de mots de passe dans les GPP (cpassword), les modèles vulnérables d'AD CS (ESC1, ESC8), le déploiement de LAPS par opposition à un mot de passe local partagé, et la présence de sessions d'administrateurs sur des postes bureautiques via BloodHound. Enfin, je vérifie les protocoles exposés (SMBv1, NTLMv1, LLMNR, absence de signature SMB ou LDAP) en m'appuyant sur PingCastle, BloodHound et ORADAD.",
    say: "Pour repérer les chemins rapides vers Domain Admin, j'audite avec PingCastle, BloodHound et ORADAD les groupes privilégiés, les comptes exposés au Kerberoasting ou AS-REP, les délégations, les ACL critiques, les failles AD CS, LAPS, les sessions admin et les protocoles faibles."
  }
];
