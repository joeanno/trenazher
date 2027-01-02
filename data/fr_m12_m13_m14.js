/* Version française de toutes les cartes des modules 12 (29 cartes), 13 (28 cartes) et 14 (21 cartes).
   Les indices correspondent exactement à l'ordre des cartes dans data/m12.js, data/m13.js et data/m14.js
   (les identifiants SM-2 des cartes ne changent pas). */
globalThis.TFR = globalThis.TFR || {};

// ---------- Module 12 (0..28) : Fondamentaux sécurité, cryptographie, PKI ----------
globalThis.TFR[12] = [
  // 0 (o)
  {
    q: "La triade DIC en français : classez ses trois piliers dans l'ordre de l'acronyme.",
    items: [
      "Disponibilité",
      "Intégrité",
      "Confidentialité"
    ],
    ex: "On ajoute souvent la Traçabilité pour former le modèle DICT (équivalent francophone de la triade CIA).",
    say: "Dans l'ordre de l'acronyme, la triade DIC désigne la Disponibilité, l'Intégrité et la Confidentialité ; on ajoute souvent la Traçabilité pour parler de DICT."
  },
  // 1 (m)
  {
    q: "Qu'est-ce que le risque résiduel ?",
    c: "Le risque qui subsiste après la mise en place des mesures de sécurité et qui est accepté par la direction",
    w: [
      "Un risque impossible à mesurer ou à évaluer",
      "Un risque provenant uniquement du matériel obsolète",
      "Un risque entièrement transféré à un assureur"
    ],
    ex: "Face à un risque, quatre options existent : le réduire, le transférer, l'éviter ou l'accepter. Le risque résiduel est la part restante assumée par la direction.",
    say: "Le risque résiduel est la part de risque qui subsiste après l'application des mesures de sécurité et qui est formellement acceptée par la direction."
  },
  // 2 (m)
  {
    q: "Qu'est-ce que la défense en profondeur (defense in depth) ?",
    c: "Plusieurs couches de protection indépendantes : si l'une est franchie, la suivante prend le relais",
    w: [
      "Un pare-feu unique très puissant en périphérie",
      "Le chiffrement intégral du disque dur",
      "L'inspection approfondie des paquets réseau"
    ],
    ex: "On superpose des barrières indépendantes : pare-feu, segmentation, MFA, EDR, sauvegardes et sensibilisation. Si une couche cède, l'attaquant reste arrêté par la suivante.",
    say: "La défense en profondeur consiste à empiler plusieurs couches de sécurité indépendantes, comme le pare-feu, la segmentation, le MFA, l'EDR et les sauvegardes, pour qu'une couche prenne le relais si une autre cède."
  },
  // 3 (m)
  {
    q: "Quel est le principe fondamental du modèle Zero Trust ?",
    c: "Ne faire confiance à personne par défaut, même sur le réseau interne : vérifier l'identité, l'appareil et le contexte à chaque accès",
    w: [
      "Supprimer totalement l'usage des mots de passe",
      "Couper l'accès à Internet sur l'ensemble du réseau",
      "Faire automatiquement confiance à tout utilisateur connecté en VPN"
    ],
    ex: "Le Zero Trust s'appuie sur la micro-segmentation, le MFA, le contrôle de conformité du poste et le moindre privilège.",
    say: "L'idée centrale du Zero Trust est de ne faire confiance à personne par défaut, même en interne, et de vérifier l'identité, l'état du poste et le contexte à chaque accès."
  },
  // 4 (x)
  {
    q: "Quels exemples constituent une véritable authentification multifacteur (MFA) ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "Mot de passe + clé de sécurité FIDO2",
      "Mot de passe + code issu d'une application d'authentification sur téléphone",
      "Carte à puce + code PIN"
    ],
    w: [
      "Mot de passe + question secrète",
      "Deux mots de passe différents"
    ],
    ex: "Le MFA exige au moins deux facteurs de catégories différentes : connaissance (mot de passe, PIN), possession (clé FIDO2, téléphone, carte à puce) ou inhérence (biométrie).",
    say: "Une véritable authentification multifacteur associe au moins deux facteurs de nature différente, par exemple un mot de passe avec une clé FIDO2, un code sur téléphone ou une carte à puce avec un code PIN."
  },
  // 5 (m)
  {
    q: "Quelle est la différence entre le hachage et le chiffrement ?",
    c: "Le hachage est irréversible et sert à l'intégrité ; le chiffrement est réversible avec une clé et assure la confidentialité",
    w: [
      "Le hachage est réversible à l'aide d'une clé",
      "Ce sont deux synonymes pour la même opération",
      "Le chiffrement est une opération irréversible"
    ],
    ex: "Le hachage est irréversible, sans clé et produit une empreinte de taille fixe : il vérifie l'intégrité et sert au stockage des mots de passe (avec sel et fonction lente). Le chiffrement est réversible avec une clé pour garantir la confidentialité.",
    say: "Le hachage est irréversible et sans clé : il sert à vérifier l'intégrité et à stocker les mots de passe, tandis que le chiffrement est réversible avec une clé et assure la confidentialité."
  },
  // 6 (x)
  {
    q: "Quelles fonctions de hachage sont considérées comme obsolètes ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "MD5",
      "SHA-1"
    ],
    w: [
      "SHA-256",
      "SHA-3",
      "SHA-512"
    ],
    ex: "Des collisions pratiques ont été démontrées pour MD5 et SHA-1 : on peut fabriquer deux fichiers différents produisant la même empreinte. Ils sont bannis des signatures et certificats ; on utilise SHA-256 ou supérieur, et bcrypt, scrypt ou Argon2 pour les mots de passe.",
    say: "MD5 et SHA-1 sont obsolètes car on sait produire des collisions pratiques. Aujourd'hui on utilise SHA-256 ou supérieur, et pour les mots de passe on choisit bcrypt, scrypt ou Argon2."
  },
  // 7 (m)
  {
    q: "Qu'est-ce que le chiffrement symétrique ?",
    c: "Une seule clé partagée pour chiffrer et déchiffrer, très rapide",
    w: [
      "Une paire de clés publique et privée",
      "Une fonction mathématique irréversible",
      "Un mécanisme utilisé uniquement pour la signature numérique"
    ],
    ex: "Une même clé secrète chiffre et déchiffre : c'est très rapide et adapté aux gros volumes (AES-256-GCM, ChaCha20). La difficulté consiste à échanger la clé en sécurité, ce que résout la cryptographie asymétrique.",
    say: "Le chiffrement symétrique utilise une seule clé partagée pour chiffrer et déchiffrer, comme avec AES-256-GCM : il est très rapide pour les gros volumes, mais l'échange de la clé passe par l'asymétrique."
  },
  // 8 (m)
  {
    q: "Pour envoyer un message confidentiel à Alice en cryptographie asymétrique, Bob chiffre le message avec…",
    c: "La clé publique d'Alice",
    w: [
      "La clé privée d'Alice",
      "Sa propre clé privée",
      "Sa propre clé publique"
    ],
    ex: "Seule Alice pourra déchiffrer le message grâce à sa clé privée correspondante.",
    say: "Pour envoyer un secret à Alice, Bob chiffre avec la clé publique d'Alice afin qu'elle seule puisse déchiffrer le message avec sa clé privée."
  },
  // 9 (m)
  {
    q: "Comment crée-t-on et vérifie-t-on une signature numérique ?",
    c: "On la crée avec la clé privée de l'auteur et on la vérifie avec sa clé publique",
    w: [
      "On la crée avec la clé publique du destinataire",
      "On la crée avec un secret partagé uniquement",
      "On utilise un simple hachage sans clé"
    ],
    ex: "La signature numérique garantit l'intégrité, l'authenticité et la non-répudiation.",
    say: "Une signature numérique se crée avec la clé privée de l'auteur et se vérifie avec sa clé publique ; elle apporte l'intégrité, l'authenticité et la non-répudiation."
  },
  // 10 (m)
  {
    q: "Pourquoi TLS utilise-t-il à la fois la cryptographie asymétrique et le chiffrement symétrique ?",
    c: "L'asymétrique sert à l'authentification et à l'échange de clé, puis le symétrique chiffre rapidement les données",
    w: [
      "Uniquement pour rester compatible avec les anciens navigateurs",
      "Parce que la cryptographie asymétrique est plus rapide",
      "Parce que le chiffrement symétrique est nécessaire pour signer les certificats"
    ],
    ex: "L'asymétrique (certificat et ECDHE) authentifie le serveur et permet de convenir d'une clé de session, mais elle est lente. Les données elles-mêmes sont ensuite chiffrées rapidement en symétrique (AES-GCM) avec cette clé.",
    say: "TLS combine les deux : l'asymétrique avec le certificat et ECDHE authentifie le serveur et négocie la clé de session, puis le symétrique comme AES-GCM chiffre rapidement le trafic."
  },
  // 11 (m)
  {
    q: "Qu'apporte la confidentialité persistante (PFS — Perfect Forward Secrecy) ?",
    c: "Le vol ultérieur de la clé privée du serveur ne permet pas de déchiffrer le trafic enregistré auparavant",
    w: [
      "Elle accélère nettement la négociation TLS",
      "Elle protège le serveur contre les attaques DDoS",
      "Elle permet de se passer de certificats X.509"
    ],
    ex: "Des clés éphémères ECDHE sont générées pour chaque session ; la PFS est obligatoire dans TLS 1.3.",
    say: "La confidentialité persistante, ou PFS, repose sur des clés éphémères ECDHE par session : même si la clé privée du serveur est volée plus tard, le trafic capturé auparavant reste indéchiffrable."
  },
  // 12 (m)
  {
    q: "Avec quel type d'algorithme doit-on stocker les mots de passe en base de données ?",
    c: "bcrypt, scrypt, Argon2 ou PBKDF2 avec un sel",
    w: [
      "SHA-256 sans sel",
      "MD5",
      "Base64"
    ],
    ex: "L'association d'une fonction volontairement lente et d'un sel unique rend le cassage par force brute très coûteux.",
    say: "En base de données, on stocke les mots de passe avec un algorithme lent et un sel, comme Argon2, bcrypt, scrypt ou PBKDF2, pour rendre le cassage très coûteux."
  },
  // 13 (m)
  {
    q: "À quoi sert le sel (salt) lors du hachage des mots de passe ?",
    c: "Deux mots de passe identiques produisent des hachages différents, ce qui rend les tables arc-en-ciel inutiles",
    w: [
      "À raccourcir la taille du hachage stocké",
      "À pouvoir restaurer le mot de passe en clair en cas d'oubli",
      "À accélérer la vérification lors de la connexion"
    ],
    ex: "Le sel est une valeur aléatoire unique pour chaque mot de passe, stockée à côté de l'empreinte.",
    say: "Le sel est une valeur aléatoire unique pour chaque compte : grâce à lui, deux mots de passe identiques donnent des hachages différents et les tables arc-en-ciel deviennent inutiles."
  },
  // 14 (m)
  {
    q: "Base64 est-il un chiffrement ?",
    c: "Non, c'est un encodage sans clé",
    w: [
      "Oui, un chiffrement faible",
      "Oui, un chiffrement symétrique",
      "Oui, si la chaîne dépasse 64 caractères"
    ],
    ex: "Base64 encode des données binaires en texte ASCII sans aucune clé : n'importe qui peut le décoder (`base64 -d`). Un mot de passe en Base64 dans un script ou dans un Secret Kubernetes reste du texte en clair.",
    say: "Non, Base64 n'est pas du chiffrement mais un simple encodage sans clé : n'importe qui peut le décoder immédiatement, donc un mot de passe en Base64 dans un script ou un Secret Kubernetes équivaut à du texte en clair."
  },
  // 15 (i)
  {
    q: "Quelle est la longueur minimale recommandée aujourd'hui pour une clé RSA (en bits) ?",
    ex: "2048 bits est le minimum ; pour une sécurité sur le long terme, l'ANSSI recommande 3072 bits et plus. Les courbes elliptiques offrent une robustesse équivalente avec des clés bien plus courtes : ECC 256 bits ≈ RSA 3072 bits.",
    say: "La longueur minimale recommandée pour une clé RSA est de 2048 bits, et l'ANSSI recommande 3072 bits pour la durée ; avec les courbes elliptiques, 256 bits donnent une robustesse équivalente."
  },
  // 16 (o)
  {
    q: "Classez la chaîne de confiance des certificats de haut en bas.",
    items: [
      "Autorité de certification racine (Root CA)",
      "Autorité de certification intermédiaire (Intermediate CA)",
      "Certificat du serveur"
    ],
    ex: "L'autorité de certification racine est conservée hors ligne et émet uniquement le certificat de l'autorité intermédiaire.",
    say: "De haut en bas, la chaîne de confiance se compose de l'autorité de certification racine conservée hors ligne, de l'autorité intermédiaire et enfin du certificat du serveur."
  },
  // 17 (m)
  {
    q: "Quel champ du certificat les navigateurs vérifient-ils pour valider le nom d'un site ?",
    c: "SAN (Subject Alternative Name)",
    w: [
      "Uniquement le champ CN",
      "Issuer",
      "Serial number"
    ],
    ex: "Les navigateurs comparent le nom de domaine uniquement au champ SAN (Subject Alternative Name) et ignorent le CN depuis longtemps. Tous les noms du site (avec et sans www) doivent figurer dans le SAN.",
    say: "Les navigateurs valident le nom d'un site uniquement dans le champ SAN, Subject Alternative Name, car le champ CN n'est plus pris en compte."
  },
  // 18 (x)
  {
    q: "Que vérifie un client sur le certificat d'un serveur TLS ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "La signature de la chaîne jusqu'à une autorité racine de confiance",
      "La correspondance du nom d'hôte dans le SAN",
      "La période de validité",
      "L'absence de révocation (CRL / OCSP)"
    ],
    w: [
      "La taille du site web",
      "Le pays d'hébergement du serveur"
    ],
    ex: "Le client vérifie également l'usage autorisé du certificat (EKU — Extended Key Usage), notamment Server Authentication.",
    say: "Un client vérifie la signature de la chaîne jusqu'à une racine de confiance, le nom du site dans le champ SAN, la date de validité, l'absence de révocation via CRL ou OCSP, ainsi que l'usage serveur."
  },
  // 19 (m)
  {
    q: "Qu'est-ce qu'une CSR (Certificate Signing Request) ?",
    c: "Une demande de certificat générée avec une clé privée qui reste sur le serveur",
    w: [
      "La liste des certificats révoqués",
      "Un certificat d'autorité racine",
      "Un fichier contenant la clé privée envoyé à l'autorité de certification"
    ],
    ex: "La CSR contient la clé publique et les informations du sujet, signées avec la clé privée du demandeur. La clé privée reste sur le serveur et n'est jamais transmise ; l'AC ne signe que la partie publique.",
    say: "Une CSR est une demande de signature de certificat contenant la clé publique et l'identité du serveur ; la clé privée associée ne quitte jamais le serveur."
  },
  // 20 (m)
  {
    q: "Quel format permet de stocker un certificat avec sa clé privée protégée par mot de passe ?",
    c: "PFX / PKCS#12",
    w: [
      "PEM sans clé",
      "DER",
      "CSR"
    ],
    ex: "PFX (PKCS#12) est un conteneur réunissant certificat, chaîne et clé privée sous mot de passe, pratique pour Windows et IIS. PEM est du texte Base64 (Linux, Nginx) et DER est le même certificat en binaire.",
    say: "Le format PFX, ou PKCS 12, est un conteneur protégé par mot de passe qui rassemble le certificat, la chaîne et la clé privée, très utilisé sous Windows et IIS."
  },
  // 21 (m)
  {
    q: "Comment vérifier si un certificat a été révoqué ?",
    c: "CRL ou OCSP",
    w: [
      "DNS SRV",
      "SNMP",
      "Kerberos"
    ],
    ex: "Avec l'OCSP stapling, c'est le serveur lui-même qui joint la réponse OCSP signée lors de la connexion TLS.",
    say: "On vérifie la révocation d'un certificat par CRL ou par OCSP ; avec l'OCSP stapling, le serveur joint directement la preuve OCSP signée."
  },
  // 22 (i)
  {
    q: "Quelle sous-commande d'OpenSSL se connecte à un serveur TLS et affiche sa chaîne de certificats ? (openssl …)",
    ex: "Commande de référence : `openssl s_client -connect host:443 -showcerts`.",
    say: "La sous-commande openssl s_client avec les options connect et showcerts permet de se connecter à un serveur TLS et d'afficher toute sa chaîne de certificats."
  },
  // 23 (mC)
  {
    q: "Pourquoi un modèle de certificat AD CS de type ESC1 est-il dangereux ?",
    c: "Un utilisateur peut renseigner librement le SAN et obtenir un certificat au nom d'un administrateur du domaine",
    w: [
      "Les certificats sont émis sans date d'expiration",
      "Le modèle supprime automatiquement la CRL",
      "Il désactive l'authentification Kerberos"
    ],
    ex: "Outils d'audit : Certipy, Locksmith, PSPKIAudit. AD CS est un composant critique de niveau Tier 0.",
    say: "Un modèle AD CS vulnérable à ESC1 permet à un utilisateur de choisir le champ SAN et d'obtenir un certificat d'administrateur du domaine, car AD CS est un composant Tier 0."
  },
  // 24 (mC)
  {
    q: "Quel modèle de contrôle d'accès prend sa décision selon des attributs et le contexte (appareil, pays, horaire) ?",
    c: "ABAC",
    w: [
      "DAC",
      "MAC",
      "RBAC"
    ],
    ex: "ABAC décide d'après les attributs de l'utilisateur, de la ressource et du contexte (appareil, pays, horaire, niveau de risque), alors que RBAC se base uniquement sur le rôle. L'Accès conditionnel dans Entra ID illustre ABAC.",
    say: "C'est le modèle ABAC, pour Attribute-Based Access Control : il évalue l'utilisateur, la ressource et le contexte comme le pays ou l'appareil, à l'image de l'Accès conditionnel dans Entra ID."
  },
  // 25 (mC)
  {
    q: "Pourquoi le SMS est-il un second facteur d'authentification faible ?",
    c: "Le SIM swapping et les proxys de phishing (AiTM) permettent de voler le code et la session",
    w: [
      "Les SMS ne sont jamais chiffrés sur aucun réseau",
      "Le SMS n'est pas considéré comme un facteur de possession",
      "Les SMS sont interdits par le RGPD"
    ],
    ex: "Pour résister au phishing, on privilégie les clés FIDO2, les passkeys et les cartes à puce.",
    say: "Le SMS est un second facteur faible à cause du SIM swapping et des proxys de phishing AiTM qui volent le code et la session ; les méthodes résistantes au phishing sont FIDO2, les passkeys et les cartes à puce."
  },
  // 26 (mC)
  {
    q: "Qu'est-ce qu'une solution PAM ?",
    c: "La gestion des accès à privilèges : coffre-fort de mots de passe, sessions via bastion avec enregistrement et accès temporaires",
    w: [
      "Le module d'authentification de Linux uniquement",
      "Un protocole de tunnel VPN",
      "Un type de pare-feu réseau"
    ],
    ex: "PAM (Privileged Access Management) : mots de passe d'administration en coffre-fort avec rotation, accès via bastion avec enregistrement de session et droits juste-à-temps. Exemples : CyberArk, Wallix (éditeur français), Delinea.",
    say: "Le PAM, ou gestion des accès à privilèges, sécurise les comptes administrateurs avec un coffre-fort à rotation de mots de passe, un bastion enregistrant les sessions et des droits temporaires, comme Wallix ou CyberArk."
  },
  // 27 (q)
  {
    q: "Expliquez la différence entre le hachage, le chiffrement symétrique et le chiffrement asymétrique, et où chacun est utilisé.",
    ans: "Le hachage est une fonction à sens unique, de longueur fixe et sans clé, qu'on ne peut pas inverser : il sert à vérifier l'intégrité des fichiers, à stocker les mots de passe (avec un sel et des fonctions lentes comme bcrypt ou Argon2) et dans les signatures. Le chiffrement symétrique utilise une seule clé partagée et est très rapide : AES pour chiffrer les disques (BitLocker), les VPN et les flux de données dans TLS. Le chiffrement asymétrique utilise une paire de clés : on chiffre avec la clé publique et on déchiffre avec la clé privée, tandis qu'on signe avec la clé privée et on vérifie avec la clé publique ; comme il est plus lent, il sert à l'authentification, à la signature et à l'échange de clés. Dans TLS, on combine les deux : certificat et ECDHE pour authentifier et négocier la clé, puis AES-GCM pour chiffrer les données.",
    say: "Le hachage est une fonction irréversible sans clé utilisée pour l'intégrité des fichiers et le stockage des mots de passe avec un sel et bcrypt ou Argon2. Le chiffrement symétrique utilise une clé partagée très rapide, comme AES pour BitLocker, les VPN et les données TLS. L'asymétrique utilise une paire de clés publique et privée pour l'authentification, la signature et l'échange de clés. TLS réunit les deux : certificat et ECDHE au début de la connexion, puis AES-GCM pour chiffrer les données."
  },
  // 28 (q)
  {
    q: "Comment fonctionne une PKI en entreprise et comment la déploieriez-vous ?",
    ans: "Je mettrais en place une hiérarchie à deux niveaux : une autorité de certification racine hors ligne, auto-signée, allumée uniquement pour signer l'autorité intermédiaire et publier la CRL. L'autorité intermédiaire (AD CS d'entreprise dans le domaine) délivre les certificats à partir de modèles dédiés : serveurs, postes pour le 802.1X et le VPN, utilisateurs et LDAPS. Le certificat racine est distribué dans les autorités de confiance via GPO, et les certificats machines sont émis automatiquement (auto-enrôlement). Je publie la CRL et l'OCSP en HTTP, je supervise les dates d'expiration et j'automatise le renouvellement. Côté sécurité : AD CS relève du Tier 0, les droits sur les modèles sont restreints sans laisser l'utilisateur choisir le SAN (protection contre ESC1), avec un audit régulier via Certipy ou Locksmith, la sauvegarde des clés de l'AC et la journalisation des émissions.",
    say: "Je déploierais une PKI à deux niveaux : une autorité racine hors ligne allumée uniquement pour signer l'autorité intermédiaire et la CRL, et une autorité intermédiaire AD CS qui émet les certificats par modèles pour les serveurs, le 802.1X, le VPN et LDAPS. Le certificat racine et l'auto-enrôlement sont déployés par GPO, avec publication CRL et OCSP en HTTP. Comme AD CS est Tier 0, je verrouille les modèles contre ESC1, je sauvegarde les clés et j'audite régulièrement avec Certipy ou Locksmith."
  }
];

// ---------- Module 13 (0..27) : Attaques réseau, AD, web, ingénierie sociale, malwares ----------
globalThis.TFR[13] = [
  // 0 (o)
  {
    q: "Classez les étapes de la Cyber Kill Chain dans l'ordre.",
    items: [
      "Reconnaissance",
      "Armement (Weaponization)",
      "Livraison (Delivery)",
      "Exploitation",
      "Installation",
      "Commande et contrôle (C2)",
      "Actions sur les objectifs"
    ],
    ex: "Modèle de Lockheed Martin : plus on rompt la chaîne tôt, moins l'incident coûte cher.",
    say: "Dans l'ordre, les sept étapes de la Cyber Kill Chain de Lockheed Martin sont la reconnaissance, l'armement, la livraison, l'exploitation, l'installation, la commande et contrôle, et enfin les actions sur les objectifs."
  },
  // 1 (m)
  {
    q: "Qu'est-ce que MITRE ATT&CK ?",
    c: "Une base de connaissances des tactiques et techniques des attaquants pour décrire les incidents et évaluer la détection",
    w: [
      "Un scanner de vulnérabilités",
      "Une norme française de sécurité informatique",
      "Un antivirus d'entreprise"
    ],
    ex: "La tactique répond au « pourquoi » (Persistence) et la technique au « comment » (T1003 Credential Dumping).",
    say: "MITRE ATT&CK est une base de connaissances qui classe les tactiques et techniques des attaquants pour décrire un incident et évaluer notre capacité de détection."
  },
  // 2 (i)
  {
    q: "Quel service public français publie les avis et alertes sur les vulnérabilités et les menaces ? (acronyme)",
    ex: "Le CERT-FR fait partie de l'ANSSI. Pour les petites organisations et particuliers, il existe aussi cybermalveillance.gouv.fr.",
    say: "C'est le CERT-FR, rattaché à l'ANSSI, qui publie les bulletins d'alertes et de vulnérabilités ; pour les petites structures, il existe aussi cybermalveillance point gouv point fr."
  },
  // 3 (m)
  {
    q: "Qu'est-ce que le password spraying ?",
    c: "Essayer un même mot de passe courant sur de nombreux comptes afin de ne pas déclencher le verrouillage",
    w: [
      "Tester un grand nombre de mots de passe sur un seul compte",
      "Intercepter des mots de passe sur un réseau Wi-Fi",
      "Casser un hachage hors ligne"
    ],
    ex: "Indice typique : une rafale d'événements 4625 ou 4771 visant de nombreux comptes différents depuis une même source.",
    say: "Le password spraying consiste à tester un mot de passe courant sur beaucoup de comptes différents pour éviter le verrouillage ; on le repère avec de nombreux événements 4625 ou 4771 issus d'une même source."
  },
  // 4 (m)
  {
    q: "Que permet l'empoisonnement LLMNR / NBT-NS (avec Responder) ?",
    c: "Intercepter des hachages NTLM en répondant aux requêtes de résolution de noms diffusées en local",
    w: [
      "Pirater un réseau Wi-Fi WPA2",
      "Remplacer le serveur DNS du fournisseur d'accès",
      "Contourner le MFA"
    ],
    ex: "Protection : désactiver LLMNR et NetBIOS par GPO et activer la signature SMB (SMB signing).",
    say: "L'empoisonnement LLMNR et NetBIOS, souvent réalisé avec Responder, capte des hachages NTLM en répondant aux requêtes de noms en diffusion locale ; on s'en protège en désactivant LLMNR et NetBIOS par GPO et en activant la signature SMB."
  },
  // 5 (m)
  {
    q: "Quelle protection contre l'ARP spoofing active-t-on sur un commutateur ?",
    c: "DAI associé à DHCP Snooping",
    w: [
      "Port Security uniquement",
      "STP BPDU Guard",
      "VTP"
    ],
    ex: "DAI (Dynamic ARP Inspection) compare chaque trame ARP à la table de liaisons IP/MAC construite par DHCP Snooping.",
    say: "Sur un commutateur, on bloque l'ARP spoofing en combinant Dynamic ARP Inspection et DHCP Snooping afin de vérifier les paquets ARP face à la table de liaisons légitimes."
  },
  // 6 (m)
  {
    q: "Quelles cibles l'attaque Kerberoasting vise-t-elle ?",
    c: "Les comptes dotés d'un SPN : on peut demander leur ticket TGS puis casser leur mot de passe hors ligne",
    w: [
      "Directement le compte krbtgt",
      "Les administrateurs locaux des postes",
      "Les réseaux Wi-Fi en clé pré-partagée PSK"
    ],
    ex: "Protection : comptes gMSA, mots de passe de 25 caractères ou plus, chiffrement AES au lieu de RC4.",
    say: "Le Kerberoasting vise les comptes avec un SPN : l'attaquant demande leur ticket TGS et casse le mot de passe hors ligne. On s'en protège avec des comptes gMSA, des mots de passe longs et AES plutôt que RC4."
  },
  // 7 (m)
  {
    q: "Dans quel cas l'attaque AS-REP Roasting est-elle possible ?",
    c: "Lorsque la pré-authentification Kerberos est désactivée sur un compte",
    w: [
      "Lorsque le compte appartient au groupe Protected Users",
      "Lorsque LAPS est activé",
      "Lorsque le mot de passe dépasse 20 caractères"
    ],
    ex: "Sans pré-authentification, le KDC renvoie à n'importe qui une réponse AS-REP dont une partie est chiffrée avec une clé dérivée du mot de passe de l'utilisateur, que l'attaquant casse hors ligne (Hashcat). La parade est d'activer la pré-authentification pour tous les comptes.",
    say: "L'AS-REP Roasting est possible quand la pré-authentification Kerberos est désactivée sur un compte : le KDC renvoie alors des données chiffrées avec le mot de passe qui peuvent être cassées hors ligne."
  },
  // 8 (m)
  {
    q: "Qu'est-ce que l'attaque Pass-the-Hash ?",
    c: "S'authentifier en NTLM directement avec le hachage, sans connaître le mot de passe en clair",
    w: [
      "Casser un hachage avec un dictionnaire",
      "Transmettre un mot de passe par SMS",
      "Falsifier un certificat numérique"
    ],
    ex: "Protection : LAPS, tiering, Credential Guard et restriction de NTLM.",
    say: "Le Pass-the-Hash permet de s'authentifier en NTLM directement avec le hachage sans connaître le mot de passe en clair ; on le contre avec LAPS, le tiering, Credential Guard et la limitation de NTLM."
  },
  // 9 (m)
  {
    q: "Que permet l'attaque DCSync ?",
    c: "À un compte disposant de droits de réplication d'extraire tous les hachages du domaine depuis un contrôleur de domaine",
    w: [
      "De synchroniser l'heure sur le domaine",
      "De copier des GPO entre forêts",
      "De mettre à jour les enregistrements DNS"
    ],
    ex: "Détection : événement 4662 avec les GUID de réplication déclenché par un compte qui n'est pas un contrôleur de domaine.",
    say: "DCSync permet à un compte ayant des droits de réplication de récupérer tous les hachages du domaine auprès d'un contrôleur ; on la détecte avec l'événement 4662 sur les GUID de réplication hors contrôleur de domaine."
  },
  // 10 (m)
  {
    q: "De quoi a-t-on besoin pour forger un Golden Ticket ?",
    c: "Le hachage (ou la clé) du compte krbtgt",
    w: [
      "Le mot de passe d'un utilisateur quelconque",
      "Un accès au réseau Wi-Fi",
      "Le certificat TLS d'un serveur"
    ],
    ex: "Réponse à l'incident : double réinitialisation du mot de passe du compte krbtgt et sécurisation du Tier 0.",
    say: "Un Golden Ticket exige le hachage ou la clé du compte krbtgt ; pour y remédier, il faut changer deux fois le mot de passe krbtgt et sécuriser le Tier 0."
  },
  // 11 (x)
  {
    q: "Quelles mesures protègent contre le dump mémoire de LSASS ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "Credential Guard",
      "RunAsPPL activé pour LSASS",
      "Un minimum d'administrateurs locaux"
    ],
    w: [
      "Un SSID Wi-Fi masqué",
      "La désactivation du DHCP"
    ],
    ex: "L'EDR et Sysmon repèrent aussi les tentatives d'accès suspect au processus LSASS.",
    say: "Pour protéger LSASS contre le dump d'identifiants, on active Credential Guard et RunAsPPL, on réduit les administrateurs locaux au minimum, et on détecte les accès suspects avec l'EDR et Sysmon."
  },
  // 12 (x)
  {
    q: "Quelles mesures empêchent le relais NTLM (NTLM relay) ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "La signature SMB (SMB signing)",
      "La signature LDAP et le LDAP Channel Binding",
      "La désactivation de LLMNR et NBT-NS"
    ],
    w: [
      "L'activation de WDigest",
      "L'autorisation de NTLMv1"
    ],
    ex: "Le relais NTLM vise souvent l'interface web d'AD CS (ESC8), où il faut également imposer HTTPS et l'EPA.",
    say: "Pour contrer le relais NTLM, on impose la signature SMB, la signature et le channel binding LDAP, on désactive LLMNR et NetBIOS, et on active l'EPA sur AD CS contre ESC8."
  },
  // 13 (m)
  {
    q: "De quelle catégorie du Top 10 OWASP une faille IDOR est-elle un exemple ?",
    c: "Broken Access Control",
    w: [
      "Cryptographic Failures",
      "Injection",
      "Logging Failures"
    ],
    ex: "En changeant un identifiant dans l'URL, on accède aux données d'un autre utilisateur : le contrôle des droits doit toujours être effectué côté serveur.",
    say: "Une vulnérabilité IDOR appartient à la catégorie Broken Access Control d'OWASP : modifier un identifiant dans l'URL donne accès aux données d'un autre compte faute de vérification côté serveur."
  },
  // 14 (m)
  {
    q: "Quelle est la bonne protection contre l'injection SQL ?",
    c: "Les requêtes paramétrées (prepared statements)",
    w: [
      "Filtrer simplement les guillemets",
      "Masquer les messages d'erreur SQL",
      "S'appuyer uniquement sur un WAF"
    ],
    ex: "On ajoute le moindre privilège sur le compte de base de données et un WAF comme couche supplémentaire.",
    say: "La protection de référence contre l'injection SQL repose sur les requêtes paramétrées, complétées par des droits minimaux en base de données et un WAF en couche additionnelle."
  },
  // 15 (m)
  {
    q: "Qu'est-ce qu'une faille XSS ?",
    c: "Un script injecté s'exécute dans le navigateur d'autres utilisateurs",
    w: [
      "Une usurpation de réponse DNS",
      "Une attaque par force brute sur un mot de passe",
      "Une attaque contre un réseau Wi-Fi"
    ],
    ex: "Protection : encodage des sorties, politique CSP (Content Security Policy) et cookies avec l'attribut `HttpOnly`.",
    say: "Une faille XSS permet d'exécuter un script injecté dans le navigateur des autres utilisateurs ; on la bloque par l'encodage des sorties, la politique CSP et des cookies HttpOnly."
  },
  // 16 (m)
  {
    q: "Qu'est-ce qu'une attaque CSRF ?",
    c: "Un site tiers amène le navigateur de l'utilisateur à exécuter une action en son nom",
    w: [
      "Le serveur applicatif interroge une URL fournie par l'attaquant",
      "Une injection de code SQL dans une requête",
      "Le vol d'un cookie via une faille XSS"
    ],
    ex: "Le site de l'attaquant déclenche une requête vers un site où la victime est connectée, et le navigateur envoie automatiquement le cookie de session. Protection : jetons anti-CSRF dans les formulaires, cookies `SameSite` et re-saisie du mot de passe pour les actions critiques.",
    say: "Une attaque CSRF fait envoyer une requête au nom d'un utilisateur déjà connecté grâce à son cookie de session ; on s'en protège avec des jetons anti-CSRF, l'attribut SameSite et une re-authentification pour les actions sensibles."
  },
  // 17 (m)
  {
    q: "Qu'est-ce qu'une vulnérabilité SSRF ?",
    c: "Le serveur exécute lui-même une requête vers une URL choisie par l'attaquant (par exemple vers les métadonnées cloud)",
    w: [
      "Une usurpation de session côté client",
      "Une attaque par déni de service",
      "Une attaque par devinette de mot de passe"
    ],
    ex: "L'application appelle l'URL fournie par l'attaquant et atteint des ressources internes : consoles d'administration, bases ou service de métadonnées cloud (`169.254.169.254`) exposant des clés. Protection : listes blanches d'adresses, IMDSv2 sur AWS et blocage des appels vers le réseau interne.",
    say: "Dans une faille SSRF, le serveur appelle lui-même une URL choisie par l'attaquant, ce qui peut exposer des services internes ou les métadonnées cloud sur 169.254.169.254 ; on bloque cela par liste blanche et IMDSv2 sur AWS."
  },
  // 18 (m)
  {
    q: "À quelle catégorie OWASP correspond la faille Log4Shell ?",
    c: "Vulnerable and Outdated Components",
    w: [
      "Insecure Design",
      "Broken Access Control",
      "SSRF"
    ],
    ex: "Elle souligne le besoin d'un inventaire des composants logiciels (SBOM) et d'une capacité de mise à jour rapide.",
    say: "Log4Shell relève de la catégorie Vulnerable and Outdated Components d'OWASP, ce qui montre l'importance d'un inventaire des dépendances SBOM et de correctifs rapides."
  },
  // 19 (m)
  {
    q: "Qu'est-ce que la FOVI ?",
    c: "Une fraude aux faux ordres de virement en usurpant l'identité d'un dirigeant",
    w: [
      "Une norme française de VPN",
      "Une famille de virus informatique",
      "Un protocole d'authentification"
    ],
    ex: "FOVI : Fraude aux Faux Ordres de Virement Internationaux. La parade clé reste la vérification par contre-appel sur un numéro connu.",
    say: "La FOVI est la fraude aux faux ordres de virement au nom d'un dirigeant ; la meilleure défense est la vérification par contre-appel sur un numéro déjà connu."
  },
  // 20 (m)
  {
    q: "En quoi le spear phishing se distingue-t-il du phishing classique ?",
    c: "Il est ciblé : le message est conçu pour une personne précise avec des détails contextuels",
    w: [
      "Il passe uniquement par SMS",
      "Il ne contient aucun lien",
      "Il vise exclusivement les dirigeants"
    ],
    ex: "À retenir également : whaling (dirigeants), vishing (appel vocal), smishing (SMS) et quishing (QR code).",
    say: "Le spear phishing est un hameçonnage ciblé et personnalisé pour une victime précise ; on distingue aussi le whaling pour les dirigeants, le vishing par téléphone, le smishing par SMS et le quishing par QR code."
  },
  // 21 (m)
  {
    q: "En quoi un ver (worm) diffère-t-il d'un virus ?",
    c: "Il se propage automatiquement sur le réseau sans intervention de l'utilisateur",
    w: [
      "Il n'infecte que les fichiers Word",
      "Il n'occasionne aucun dégât",
      "Il fonctionne uniquement sous Linux"
    ],
    ex: "Un virus nécessite une exécution par l'utilisateur (fichier infecté), alors qu'un ver se réplique seul via une faille réseau. WannaCry (2017) était un ver rançongiciel exploitant SMBv1 (EternalBlue).",
    say: "Contrairement au virus qui demande une action de l'utilisateur, un ver se propage seul sur le réseau via une vulnérabilité, comme le ver rançongiciel WannaCry avec EternalBlue sur SMBv1."
  },
  // 22 (m)
  {
    q: "Qu'est-ce que la double extorsion d'un rançongiciel (ransomware) ?",
    c: "Chiffrer les données et menacer de publier les données volées auparavant",
    w: [
      "Chiffrer les fichiers avec deux clés successives",
      "Mener deux attaques le même jour",
      "Réclamer deux rançons à deux personnes différentes"
    ],
    ex: "L'attaquant exfiltre d'abord les données, puis les chiffre et menace de les divulguer. Les sauvegardes rétablissent l'activité mais n'annulent pas la fuite : il faut aussi segmenter, filtrer les flux sortants et détecter l'exfiltration.",
    say: "La double extorsion combine le chiffrement des données et la menace de publier des données exfiltrées avant le chiffrement ; les sauvegardes permettent de repartir, mais n'effacent pas la fuite de données."
  },
  // 23 (m)
  {
    q: "Qu'est-ce que la technique « Living off the Land » ?",
    c: "Mener une attaque avec les outils natifs du système (PowerShell, WMI, certutil) sans déposer de fichiers malveillants dédiés",
    w: [
      "Une attaque ciblant les réseaux agricoles",
      "Une intrusion via le Wi-Fi des voisins",
      "Le minage caché de cryptomonnaies"
    ],
    ex: "On la détecte par le comportement : EDR, journaux PowerShell et événement 4688 avec la ligne de commande.",
    say: "Living off the Land consiste à détourner des outils légitimes du système comme PowerShell, WMI ou certutil sans déposer de malware dédié ; on la repère par détection comportementale avec l'EDR, les logs PowerShell et l'événement 4688."
  },
  // 24 (xC)
  {
    q: "Quels sont les vecteurs d'accès initial fréquents dans les incidents réels ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "Le phishing",
      "Les identifiants volés sans MFA",
      "Les VPN et pare-feu vulnérables en périphérie",
      "Le service RDP exposé sur Internet"
    ],
    w: [
      "BitLocker activé sur les postes",
      "Un réseau interne segmenté"
    ],
    ex: "Les équipements de périphérie doivent être corrigés en priorité : l'exploitation commence souvent quelques jours après la publication d'une faille.",
    say: "Dans les incidents réels, les vecteurs d'accès initial les plus courants sont le phishing, les comptes volés sans MFA, les VPN ou pare-feu non patchés en périphérie et le RDP exposé sur Internet."
  },
  // 25 (mC)
  {
    q: "Quelles sont les trois questions du défenseur face à chaque attaque ?",
    c: "Comment prévenir, comment détecter et comment limiter l'impact",
    w: [
      "Qui, où et quand",
      "Combien ça coûte, qui paie et qui est fautif",
      "Quel port, quel protocole et quel VLAN"
    ],
    ex: "Prévenir (correctifs, MFA, segmentation), détecter (journaux, EDR, SIEM) et limiter l'impact (sauvegardes, segmentation, plan de réponse à incident).",
    say: "Face à chaque attaque, un défenseur se pose trois questions : comment la prévenir, comment la détecter et comment en limiter l'impact."
  },
  // 26 (q)
  {
    q: "Décrivez une attaque typique par rançongiciel contre une entreprise du début à la fin, et à quelles étapes on peut l'arrêter.",
    ans: "Accès initial : phishing, identifiants volés sans MFA ou VPN vulnérable. Persistance : tâche planifiée, service ou outil de prise en main à distance. Reconnaissance Active Directory (BloodHound) et vol d'identifiants dans LSASS. Mouvement latéral via RDP, PsExec ou WMI et élévation de privilèges jusqu'à Domain Admin. Ensuite, suppression des sauvegardes, désactivation des protections, exfiltration des données et chiffrement massif, souvent par GPO, avec double extorsion. On peut stopper l'attaque à chaque étape : MFA et correctifs de périphérie, EDR et détection dans le SIEM, LAPS et tiering contre le mouvement latéral, segmentation réseau, sauvegardes isolées et immuables, et plan de réponse à incident entraîné.",
    say: "Une attaque par rançongiciel débute souvent par du phishing, un compte sans MFA ou un VPN vulnérable, puis enchaîne persistance, reconnaissance Active Directory avec BloodHound, dump de LSASS et mouvement latéral jusqu'à Domain Admin, avant de supprimer les sauvegardes, exfiltrer les données et chiffrer le parc. On peut la bloquer à chaque étape grâce au MFA, aux correctifs de périphérie, à l'EDR et au SIEM, à LAPS et au tiering, à la segmentation et à des sauvegardes immuables."
  },
  // 27 (q)
  {
    q: "Expliquez le Kerberoasting : comment il fonctionne, comment le détecter et comment s'en protéger.",
    ans: "Tout utilisateur du domaine peut demander au contrôleur de domaine un ticket de service (TGS) pour un compte possédant un SPN. Une partie du ticket est chiffrée avec une clé dérivée du mot de passe de ce compte, ce qui permet à l'attaquant de récupérer le ticket et de casser le mot de passe hors ligne sans solliciter davantage le domaine. C'est critique lorsqu'un compte de service a un mot de passe faible et des privilèges élevés. Détection : événements 4769, surtout avec chiffrement RC4, nombreuses demandes TGS d'un même utilisateur vers différents services, ou compte leurre (honeypot) doté d'un SPN. Protection : comptes gMSA à mots de passe longs automatiques, mots de passe de 25 caractères ou plus pour les autres comptes de service, chiffrement AES au lieu de RC4, moindre privilège et audit régulier des SPN.",
    say: "Dans le Kerberoasting, n'importe quel utilisateur du domaine peut demander un ticket TGS pour un compte de service avec un SPN et casser son mot de passe hors ligne. On le détecte via les événements 4769 surtout en RC4, les multiples demandes d'un même utilisateur ou un compte leurre avec SPN. On s'en protège avec des gMSA, des mots de passe d'au moins 25 caractères, AES au lieu de RC4 et le moindre privilège."
  }
];

// ---------- Module 14 (0..20) : Durcissement (ANSSI, CIS, postes de travail, EDR, messagerie) ----------
globalThis.TFR[14] = [
  // 0 (i)
  {
    q: "Combien de mesures contient le Guide d'hygiène informatique de l'ANSSI ?",
    ex: "Le Guide d'hygiène informatique de l'ANSSI rassemble 42 règles : c'est la meilleure check-list à maîtriser pour un entretien en France.",
    say: "Le Guide d'hygiène informatique de l'ANSSI compte 42 mesures, une référence incontournable en entretien technique en France."
  },
  // 1 (m)
  {
    q: "Quelle est la différence entre les CIS Benchmarks et les CIS Controls ?",
    c: "Les Benchmarks détaillent les réglages ligne par ligne de systèmes précis ; les Controls regroupent 18 familles de mesures par priorité",
    w: [
      "Ce sont exactement les mêmes référentiels",
      "Les Controls concernent Linux et les Benchmarks concernent Windows",
      "Les Benchmarks s'appliquent uniquement au cloud"
    ],
    ex: "Les Benchmarks distinguent les niveaux L1 et L2, tandis que les Controls s'organisent en groupes d'implémentation IG1 à IG3.",
    say: "Les CIS Benchmarks donnent les paramètres de configuration précis de chaque système avec les niveaux L1 et L2, alors que les CIS Controls forment 18 groupes de mesures priorisés de IG1 à IG3."
  },
  // 2 (o)
  {
    q: "Classez dans le bon ordre les étapes de mise en œuvre d'un durcissement (hardening).",
    items: [
      "Inventaire et analyse d'écart",
      "Test sur un groupe pilote",
      "Déploiement progressif",
      "Documentation des exceptions",
      "Nouvelle mesure de contrôle"
    ],
    ex: "Comparer avec un référentiel (CIS, ANSSI), valider sur un groupe pilote, déployer par étapes, documenter les exceptions puis remesurer. Tout appliquer d'un coup en production garantit des régressions.",
    say: "Un durcissement bien mené suit cinq étapes : inventaire et analyse d'écart, test sur un groupe pilote, déploiement progressif, documentation des exceptions et nouvelle mesure."
  },
  // 3 (m)
  {
    q: "Quelle mesure sur les postes de travail apporte le plus d'efficacité ?",
    c: "Retirer les droits d'administrateur local aux utilisateurs et déployer LAPS",
    w: [
      "Changer le fond d'écran des postes",
      "Installer un second antivirus",
      "Masquer le disque C:"
    ],
    ex: "Sans privilèges administrateur, la plupart des malwares et mécanismes de persistance ne peuvent plus s'installer.",
    say: "La mesure la plus efficace sur les postes de travail consiste à retirer les droits d'administrateur local aux utilisateurs et à activer LAPS."
  },
  // 4 (m)
  {
    q: "Que sont AppLocker et WDAC ?",
    c: "Des mécanismes de contrôle d'exécution des applications par liste blanche",
    w: [
      "Des outils de chiffrement de disque",
      "Le pare-feu réseau de Windows",
      "Des solutions de sauvegarde"
    ],
    ex: "On commence toujours en mode audit (événements 8003 et 8004) avant de passer en mode blocage (enforce).",
    say: "AppLocker et WDAC permettent de contrôler le lancement des applications par liste blanche ; on commence toujours en mode audit avant de passer en blocage."
  },
  // 5 (m)
  {
    q: "Contre quoi BitLocker protège-t-il les ordinateurs portables ?",
    c: "La lecture des données en cas de vol ou de perte de l'appareil",
    w: [
      "Le phishing",
      "Les rançongiciels",
      "Les attaques Pass-the-Hash"
    ],
    ex: "On s'appuie sur la puce TPM (plus un code PIN recommandé sur les portables), avec sauvegarde des clés de récupération dans AD ou Entra ID.",
    say: "BitLocker protège contre la lecture des données en cas de vol ou de perte du PC portable, avec TPM, un code PIN recommandé et les clés de récupération sauvegardées dans AD ou Entra ID."
  },
  // 6 (x)
  {
    q: "Quels protocoles ou mécanismes obsolètes faut-il désactiver sur les postes de travail ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "SMBv1",
      "LLMNR",
      "NetBIOS over TCP/IP",
      "WDigest",
      "PowerShell v2"
    ],
    w: [
      "Kerberos",
      "TLS 1.3"
    ],
    ex: "SMBv1 expose à EternalBlue ; LLMNR et NetBIOS permettent la capture de hachages via Responder ; WDigest laisse les mots de passe en clair en mémoire ; PowerShell v2 contourne la journalisation et AMSI. On désactive aussi NTLMv1.",
    say: "Sur les postes Windows, on désactive SMBv1, LLMNR, NetBIOS sur TCP/IP, WDigest, PowerShell v2 ainsi que NTLMv1, car ils facilitent la propagation, le vol d'identifiants et le contournement des journaux."
  },
  // 7 (x)
  {
    q: "Quelles options de journalisation faut-il activer sur les postes de travail ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "Sysmon",
      "PowerShell Script Block Logging",
      "L'événement 4688 avec la ligne de commande"
    ],
    w: [
      "Désactiver le journal Sécurité",
      "Ne conserver les journaux en local qu'une journée"
    ],
    ex: "Sysmon journalise les processus avec leur empreinte et leur parent, le réseau et le DNS ; Script Block Logging (4104) enregistre le code PowerShell même obfusqué ; 4688 avec ligne de commande montre exactement ce qui a été exécuté. Le tout est remonté vers le SIEM.",
    say: "Pour bien détecter sur les postes, on active Sysmon, le Script Block Logging de PowerShell et l'événement 4688 avec la ligne de commande, puis on envoie tous ces journaux vers le SIEM."
  },
  // 8 (m)
  {
    q: "En quoi un EDR se distingue-t-il d'un antivirus classique ?",
    c: "Il enregistre le comportement, détecte des chaînes suspectes sans malware connu et permet d'investiguer et d'isoler la machine",
    w: [
      "Un EDR est simplement un antivirus avec une base de signatures plus large",
      "Un EDR ne fonctionne que sur les serveurs Linux",
      "Un EDR remplace le pare-feu"
    ],
    ex: "Le XDR élargit la visibilité à la messagerie, aux identités, au réseau et au cloud ; le MDR ajoute une équipe d'analystes 24/7.",
    say: "L'EDR enregistre le comportement en continu, détecte des séquences suspectes même sans signature connue et permet d'investiguer ou d'isoler un poste à distance."
  },
  // 9 (x)
  {
    q: "Quels EDR français sont certifiés par l'ANSSI ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "HarfangLab",
      "Tehtris"
    ],
    w: [
      "CrowdStrike",
      "SentinelOne"
    ],
    ex: "Un repère important pour le secteur public et les entreprises françaises privilégiant des solutions souveraines.",
    say: "HarfangLab et Tehtris sont deux EDR français certifiés par l'ANSSI, souvent retenus dans le secteur public et par les entreprises cherchant des solutions souveraines."
  },
  // 10 (m)
  {
    q: "Que faut-il pour qu'un EDR protège réellement l'entreprise ?",
    c: "Une couverture de 100 % des machines, la protection anti-sabotage (tamper protection) et une équipe qui traite les alertes",
    w: [
      "L'installer uniquement sur le PC du directeur",
      "Désactiver les notifications d'alerte",
      "Le réinstaller tous les ans"
    ],
    ex: "Les machines sans agent créent des angles morts. La tamper protection empêche l'attaquant de couper l'EDR. Et sans équipe pour qualifier les alertes (SOC interne ou MDR), l'outil reste quasiment inefficace.",
    say: "Pour qu'un EDR soit vraiment utile, il faut couvrir 100 pour cent des machines, activer la tamper protection et avoir un SOC interne ou un MDR pour traiter les alertes."
  },
  // 11 (o)
  {
    q: "Classez les étapes du déploiement progressif de DMARC pour votre domaine.",
    items: [
      "SPF et DKIM configurés",
      "DMARC en p=none avec rapports",
      "Analyse des rapports",
      "p=quarantine",
      "p=reject"
    ],
    ex: "Passer directement à `p=reject` risque de bloquer des e-mails légitimes émis par des services tiers.",
    say: "Pour déployer DMARC sans bloquer de courriels légitimes, on configure SPF et DKIM, on active DMARC en p égal none avec rapports, on analyse les rapports, puis on passe à quarantine et enfin à reject."
  },
  // 12 (x)
  {
    q: "Quelles sont les mesures clés de protection de Microsoft 365 ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "Désactiver l'authentification héritée (legacy authentication)",
      "Interdire le transfert automatique vers l'extérieur",
      "Limiter le consentement des utilisateurs aux applications OAuth",
      "Activer Safe Links et Safe Attachments"
    ],
    w: [
      "Autoriser l'authentification basique pour les anciens téléphones",
      "Désactiver le journal d'audit"
    ],
    ex: "Les attaquants dissimulent souvent des e-mails via des règles de boîte aux lettres : il faut aussi les auditer régulièrement.",
    say: "Pour sécuriser Microsoft 365, on désactive l'authentification héritée, on interdit le transfert automatique externe, on restreint le consentement OAuth des utilisateurs, on active Safe Links et Safe Attachments et on audite les règles de boîte."
  },
  // 13 (m)
  {
    q: "Quand sort le Patch Tuesday de Microsoft ?",
    c: "Le deuxième mardi du mois",
    w: [
      "Le premier lundi du mois",
      "Chaque vendredi",
      "Une fois par trimestre"
    ],
    ex: "Les correctifs urgents pour failles critiques sortent séparément hors calendrier (out-of-band).",
    say: "Le Patch Tuesday de Microsoft a lieu le deuxième mardi de chaque mois, avec des correctifs hors cycle en cas de faille critique urgente."
  },
  // 14 (x)
  {
    q: "Quels critères prendre en compte pour prioriser les correctifs (patchs) ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "Le score CVSS",
      "L'exploitation active de la faille (catalogue CISA KEV)",
      "La probabilité d'exploitation (EPSS)",
      "La criticité et l'exposition de l'actif"
    ],
    w: [
      "L'ordre alphabétique des logiciels",
      "La taille du correctif en mégaoctets"
    ],
    ex: "Les équipements de périphérie et les vulnérabilités activement exploitées se corrigent en quelques heures ou jours, le reste selon le cycle habituel.",
    say: "Pour prioriser les correctifs, on tient compte du score CVSS, de l'exploitation active dans le catalogue CISA KEV, du score EPSS ainsi que de la criticité et de l'exposition de la machine."
  },
  // 15 (m)
  {
    q: "Depuis où un administrateur doit-il réaliser ses actions d'administration selon l'ANSSI ?",
    c: "Depuis un poste d'administration dédié et sécurisé (PAW) ou via un bastion dans le réseau d'administration",
    w: [
      "Depuis son PC bureautique habituel avec sa messagerie",
      "Depuis son ordinateur portable personnel",
      "Depuis n'importe quel poste du domaine"
    ],
    ex: "Un e-mail de phishing ouvert sur la messagerie de l'administrateur ne doit jamais pouvoir compromettre les contrôleurs de domaine.",
    say: "L'ANSSI recommande d'administrer depuis un poste dédié durci ou via un bastion dans un réseau d'administration isolé, jamais depuis un poste bureautique exposé à la messagerie."
  },
  // 16 (m)
  {
    q: "Que faire en priorité pour durcir un équipement réseau ?",
    c: "SSH au lieu de Telnet, AAA, SNMPv3, désactiver les ports inutilisés et sauvegarder les configurations",
    w: [
      "Activer l'interface HTTP pour plus de confort",
      "Laisser le mot de passe par défaut",
      "Autoriser l'administration depuis tous les VLAN"
    ],
    ex: "Il faut également maintenir les firmwares à jour et envoyer les journaux vers un serveur Syslog.",
    say: "En priorité sur un équipement réseau, on utilise SSH plutôt que Telnet, on configure AAA et SNMPv3, on coupe les ports inutilisés, on sauvegarde les configurations, on met à jour le firmware et on envoie les logs en Syslog."
  },
  // 17 (mC)
  {
    q: "À quoi sert le mode audit avant le blocage pour AppLocker, les règles ASR ou WDAC ?",
    c: "Identifier ce qui risque de casser et établir la liste des exceptions avant d'activer le blocage",
    w: [
      "Économiser des licences logicielles",
      "Accélérer les performances du poste",
      "Il est inutile, autant bloquer directement"
    ],
    ex: "Le mode audit journalise ce qui aurait été bloqué sans rien interrompre. À partir des journaux, on définit les exceptions légitimes puis on passe en blocage : c'est la phase pilote de la stratégie.",
    say: "Le mode audit enregistre ce qui aurait été bloqué sans perturber les utilisateurs : il permet d'analyser les journaux et de créer les exceptions nécessaires avant d'activer le blocage."
  },
  // 18 (mC)
  {
    q: "Qu'est-ce que la technique BYOVD ?",
    c: "Charger un pilote légitime mais vulnérable afin de désactiver l'EDR",
    w: [
      "Une politique encadrant les appareils personnels",
      "Un type de tunnel VPN",
      "Une méthode de sauvegarde des pilotes"
    ],
    ex: "BYOVD signifie Bring Your Own Vulnerable Driver. Protection : liste de blocage des pilotes vulnérables de Microsoft et WDAC.",
    say: "BYOVD, pour Bring Your Own Vulnerable Driver, consiste à charger un pilote légitime mais vulnérable pour neutraliser l'EDR ; on s'en protège avec la liste de blocage Microsoft et WDAC."
  },
  // 19 (q)
  {
    q: "Comment durciriez-vous un parc de 300 postes de travail Windows ? Par quoi commenceriez-vous ?",
    ans: "Je commence par l'inventaire (versions d'OS, logiciels, comptes administrateurs locaux) et une analyse d'écart basée sur le Guide d'hygiène de l'ANSSI et CIS IG1. Ensuite, je déploie les mesures à plus fort impact par GPO ou Intune sur un groupe pilote : retrait des droits d'administrateur local et activation de LAPS, correction des failles critiques et mise en place d'un cycle de mises à jour OS et applicatives, EDR sur 100 % des postes, BitLocker sur les portables, blocage des macros venues d'Internet, désactivation de SMBv1, LLMNR, NetBIOS et WDigest, puis AppLocker en mode audit avant de passer en blocage. Les journaux — Sysmon, PowerShell et 4688 — sont envoyés au SIEM. Enfin, je mesure les résultats avant et après, comme je l'ai fait en stage : par exemple le nombre d'exécutables accessibles en écriture et les applications validées sans droits administrateur.",
    say: "Je commence par l'inventaire du parc et une analyse d'écart selon l'ANSSI et CIS IG1. Puis je déploie via GPO ou Intune avec un groupe pilote les actions à plus fort impact : retrait des droits admin locaux avec LAPS, patching régulier, EDR sur tout le parc, BitLocker sur les portables, blocage des macros, désactivation de SMBv1, LLMNR, NetBIOS et WDigest, puis AppLocker d'abord en audit. Je remonte Sysmon, PowerShell et 4688 dans le SIEM et je mesure les indicateurs avant et après, comme lors de mon stage."
  },
  // 20 (q)
  {
    q: "Que savez-vous de la protection de la messagerie électronique en entreprise ?",
    ans: "La messagerie est le premier vecteur d'attaque, donc la défense repose sur plusieurs couches. En entrée, une passerelle assure antispam, antivirus, bac à sable (sandboxing) pour les pièces jointes, réécriture et vérification des liens, blocage des types de fichiers dangereux et des macros, et marquage des e-mails externes, ainsi que le contrôle SPF, DKIM et DMARC de l'expéditeur. Pour notre propre domaine : SPF, DKIM et DMARC avec une montée progressive de p=none vers quarantine puis reject. Dans Microsoft 365 : désactiver l'authentification héritée, imposer le MFA, bloquer le transfert automatique externe, encadrer les applications OAuth et auditer les règles de boîte aux lettres. Côté utilisateurs : sensibilisation, campagnes de phishing simulé, bouton de signalement relié au SOC et procédure de vérification des demandes de virement contre la FOVI.",
    say: "Comme la messagerie est le principal vecteur d'attaque, on applique une défense en plusieurs couches : passerelle antispam, antivirus, bac à sable des pièces jointes, analyse des liens, blocage des macros et marquage des courriels externes. On déploie SPF, DKIM et DMARC progressivement de p égal none à quarantine puis reject. Dans Microsoft 365, on coupe l'authentification héritée, on impose le MFA, on bloque le transfert externe et on surveille OAuth et les règles de boîte. Enfin, on forme les utilisateurs avec des simulations, un bouton de signalement pour le SOC et un contre-appel contre la FOVI."
  }
];
