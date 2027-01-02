/* Version francaise de toutes les cartes du Module 25 (26 cartes) et du Module 26 (25 cartes).
   Les indices correspondent strictement a l'ordre des cartes dans data/m25.js et data/m26.js (les ID SM-2 ne changent pas). */
globalThis.TFR = globalThis.TFR || {};

// ---------- Module 25 (0..25) : Securite web ----------
globalThis.TFR[25] = [
  // 0 (m)
  {
    q: "Quelle catégorie occupe la première place de l'OWASP Top 10 (en version 2021 comme en 2025) ?",
    c: "Broken Access Control",
    w: [
      "Injection",
      "Cryptographic Failures",
      "Security Misconfiguration"
    ],
    ex: "Les défauts de contrôle d'accès (IDOR, contournement de privilèges, accès aux données d'autrui) sont les plus fréquents. La catégorie Injection est passée troisième en 2021 et encore plus bas en 2025.",
    say: "La première catégorie de l'OWASP Top 10 est Broken Access Control, c'est-à-dire le contrôle d'accès défaillant, comme les failles IDOR ou le contournement de droits, devant les injections."
  },
  // 1 (m)
  {
    q: "En quoi une XSS stockée (stored XSS) diffère-t-elle d'une XSS réfléchie (reflected XSS) ?",
    c: "Le script est enregistré sur le serveur (commentaire, profil) et s'exécute chez chaque utilisateur qui affiche la page",
    w: [
      "Le script s'exécute côté serveur",
      "Elle ne fonctionne que sur d'anciens navigateurs",
      "La victime doit obligatoirement cliquer sur un lien piégé"
    ],
    ex: "Une XSS réfléchie transite dans un paramètre d'URL et nécessite un clic de la victime. Une XSS stockée est plus dangereuse car elle touche tous les visiteurs de la page, y compris les administrateurs.",
    say: "Contrairement à une XSS réfléchie qui nécessite un clic sur un lien piégé, une XSS stockée est enregistrée sur le serveur et s'exécute dans le navigateur de chaque visiteur de la page, y compris les administrateurs."
  },
  // 2 (m)
  {
    q: "Quel attribut (flag) d'un cookie empêche JavaScript d'y accéder ?",
    c: "HttpOnly",
    w: [
      "Secure",
      "SameSite=Strict",
      "Path=/"
    ],
    ex: "HttpOnly empêche une faille XSS de voler le cookie de session via document.cookie. Secure impose une transmission uniquement en HTTPS, et SameSite limite l'envoi du cookie lors de requêtes initiées par un site tiers.",
    say: "L'attribut HttpOnly interdit l'accès au cookie depuis JavaScript, ce qui empêche une faille XSS de voler le cookie de session depuis le navigateur, en complément de Secure pour HTTPS et de SameSite."
  },
  // 3 (m)
  {
    q: "Quel attribut protège contre les attaques CSRF au niveau du cookie ?",
    c: "SameSite=Lax ou Strict",
    w: [
      "HttpOnly",
      "Secure",
      "Domain=.labcorp.fr"
    ],
    ex: "Avec SameSite, le navigateur n'envoie pas le cookie avec les requêtes déclenchées depuis un site tiers. On complète cette mesure par un jeton anti-CSRF dans les formulaires. Chrome et Edge appliquent Lax par défaut si l'attribut n'est pas précisé.",
    say: "Au niveau du cookie, c'est l'attribut SameSite en mode Lax ou Strict qui protège contre le CSRF, car le navigateur n'envoie plus le cookie sur les requêtes issues d'un site tiers, en complément d'un jeton anti-CSRF."
  },
  // 4 (m)
  {
    q: "Qu'est-ce que l'en-tête Content-Security-Policy (CSP) ?",
    c: "Un en-tête HTTP listant les sources autorisées depuis lesquelles le navigateur peut charger scripts, styles et frames",
    w: [
      "La politique de mots de passe d'une application web",
      "Un certificat servant à signer le contenu de la page",
      "Une règle WAF dédiée au blocage des injections SQL"
    ],
    ex: "Une CSP stricte (sans 'unsafe-inline', avec nonce) neutralise la majorité des XSS, car le navigateur refuse d'exécuter le script injecté. On la déploie d'abord en mode Report-Only pour éviter de casser l'application.",
    say: "La Content Security Policy est un en-tête HTTP qui indique au navigateur les sources autorisées pour les scripts, les styles et les frames ; déployée d'abord en mode Report-Only puis de manière stricte, elle limite fortement l'impact des XSS."
  },
  // 5 (m)
  {
    q: "Qu'est-ce qu'une vulnérabilité de path traversal (traversée de répertoire) ?",
    c: "Sortir du répertoire autorisé en injectant des séquences ../ dans un chemin de fichier",
    w: [
      "L'énumération automatisée des URL d'un site web",
      "Le contournement d'un proxy via un tunnel chiffré",
      "Le détournement de routes dans le protocole BGP"
    ],
    ex: "Exemple : download?file=../../../etc/passwd. Contre-mesures : ne pas construire de chemin directement depuis l'entrée utilisateur, valider le chemin canonique résolu et exécuter le service avec le moindre privilège.",
    say: "Le path traversal permet de sortir du dossier autorisé en manipulant un chemin de fichier pour lire des fichiers sensibles du serveur ; on s'en protège en ne construisant pas le chemin à partir des entrées utilisateur et en appliquant le moindre privilège."
  },
  // 6 (m)
  {
    q: "Pourquoi la fonctionnalité d'envoi de fichiers (file upload) sur un site web est-elle risquée ?",
    c: "Un script malveillant téléversé (web shell) peut être exécuté côté serveur",
    w: [
      "Les fichiers risquent simplement de saturer le disque",
      "Les fichiers corrompent le cache du navigateur",
      "Les fichiers invalident la politique CSP"
    ],
    ex: "Contre-mesures : liste blanche de types vérifiés par leur contenu réel, renommage aléatoire, stockage hors de la racine web ou dans un stockage objet dédié, interdiction d'exécution dans le dossier d'upload et analyse antivirus.",
    say: "Un téléversement de fichiers mal sécurisé permet de déposer un web shell exécuté par le serveur ; il faut donc vérifier le type réel par liste blanche, renommer les fichiers, les stocker hors racine web sans droit d'exécution et les analyser."
  },
  // 7 (m)
  {
    q: "Pourquoi une faille SSRF (Server-Side Request Forgery) est-elle particulièrement critique dans le cloud ?",
    c: "On peut forcer le serveur à interroger le service de métadonnées 169.254.169.254 pour récupérer les identifiants temporaires de son rôle",
    w: [
      "Parce qu'il n'existe pas de pare-feu dans le cloud",
      "Parce que les serveurs cloud ne prennent pas en charge HTTPS",
      "Parce que le cloud ne conserve aucun journal d'activité"
    ],
    ex: "C'est ainsi que la fuite de données Capital One a eu lieu en 2019. Protection : imposer IMDSv2 sur AWS (qui exige un jeton de session), filtrer les destinations par liste blanche et bloquer les requêtes de l'application vers le réseau interne.",
    say: "Dans le cloud, une faille SSRF est critique car l'attaquant peut faire interroger le service de métadonnées par le serveur afin de récupérer les clés temporaires de son rôle IAM ; on s'en protège notamment avec IMDSv2 et des listes blanches de destinations."
  },
  // 8 (m)
  {
    q: "Qu'est-ce qu'une injection de commandes (command injection) ?",
    c: "L'entrée utilisateur est passée à une commande système, ce qui permet à l'attaquant d'enchaîner sa propre commande avec ; ou |",
    w: [
      "L'injection de code SQL dans une requête de base de données",
      "L'altération d'une annonce de routage BGP",
      "L'exécution d'une macro malveillante dans un document bureautique"
    ],
    ex: "Exemple : ping?host=8.8.8.8;cat /etc/passwd. Contre-mesures : ne pas invoquer le shell système, utiliser les API natives du langage à la place des commandes externes et valider strictement l'entrée par liste blanche.",
    say: "Une injection de commandes survient lorsqu'une donnée utilisateur est concaténée dans une commande système, permettant d'exécuter d'autres commandes ; on l'évite en n'appelant pas le shell et en validant strictement les entrées par liste blanche."
  },
  // 9 (m)
  {
    q: "En quoi un reverse proxy (proxy inverse) renforce-t-il la sécurité d'une architecture web ?",
    c: "Il masque les serveurs internes et centralise en un point unique la terminaison TLS, le filtrage et la journalisation des requêtes",
    w: [
      "Il chiffre les communications directes d'utilisateur à utilisateur",
      "Il remplace l'antivirus installé sur les serveurs applicatifs",
      "Il sert de passerelle de sortie Internet pour les postes utilisateurs"
    ],
    ex: "Point d'exposition unique : gestion centralisée des certificats, des en-têtes de sécurité, du WAF et du rate limiting. Un forward proxy joue le rôle inverse en relayant le trafic sortant des utilisateurs.",
    say: "Un reverse proxy masque les serveurs internes et centralise au même endroit la terminaison TLS, les en-têtes de sécurité, le WAF, le rate limiting et la journalisation des requêtes."
  },
  // 10 (m)
  {
    q: "Vers quel serveur l'algorithme de répartition de charge « least connections » envoie-t-il la requête ?",
    c: "Vers le serveur qui compte le moins de connexions actives",
    w: [
      "À tour de rôle vers le serveur suivant dans la liste",
      "Systématiquement vers le premier serveur du pool",
      "Vers le serveur possédant la plus petite adresse IP"
    ],
    ex: "Le round robin distribue à tour de rôle et convient aux requêtes courtes et homogènes. Least connections s'adapte mieux aux sessions longues, et le hachage par IP source assure la persistance de session (sticky sessions).",
    say: "L'algorithme least connections dirige chaque nouvelle requête vers le serveur ayant le moins de connexions actives, ce qui est plus adapté que le round robin lorsque les sessions ont des durées très variables."
  },
  // 11 (m)
  {
    q: "À quoi servent les health checks (contrôles de santé) sur un répartiteur de charge (load balancer) ?",
    c: "À retirer automatiquement du pool un serveur en panne et à le réintégrer dès qu'il redevient opérationnel",
    w: [
      "À vérifier la validité des certificats clients",
      "À comptabiliser le volume de trafic pour la facturation",
      "À installer automatiquement les mises à jour système des serveurs"
    ],
    ex: "Sans health checks, le load balancer continue d'envoyer des utilisateurs vers un serveur hors service. Il vaut mieux tester un point de terminaison applicatif (/health) plutôt qu'un simple ping ou un port ouvert.",
    say: "Les health checks permettent au load balancer d'écarter automatiquement un serveur tombé puis de le réintégrer après reprise ; l'idéal est de tester un point de contrôle applicatif plutôt qu'un simple ping."
  },
  // 12 (i)
  {
    q: "Dans quel en-tête HTTP un reverse proxy transmet-il à l'application l'adresse IP réelle du client ?",
    ex: "L'application ne voit que l'IP du proxy, qui ajoute donc X-Forwarded-For. Il ne faut faire confiance à cet en-tête que s'il provient de ses propres proxies, sinon un client peut le forger et usurper une IP dans les journaux.",
    say: "Un reverse proxy transmet l'IP réelle du client dans l'en-tête X-Forwarded-For, auquel l'application ne doit faire confiance que lorsqu'il provient d'un proxy de confiance."
  },
  // 13 (m)
  {
    q: "Dans quel mode active-t-on un WAF avant de le passer en production ?",
    c: "D'abord en mode détection seule (journalisation), puis en mode blocage après avoir réglé les exceptions",
    w: [
      "Directement en mode blocage avec toutes les règles actives",
      "Désactivé jusqu'à ce qu'une première attaque survienne",
      "Uniquement sur les pages d'administration"
    ],
    ex: "Les jeux de règles comme OWASP CRS génèrent des faux positifs sur des formulaires légitimes. On observe les journaux pendant une à deux semaines, on ajuste les exceptions, puis on bascule en mode blocage.",
    say: "On active toujours un WAF d'abord en mode détection pour repérer et corriger les faux positifs pendant une ou deux semaines avant de basculer en mode blocage en production."
  },
  // 14 (m)
  {
    q: "Qu'apporte la limitation de débit (rate limiting) sur une page de connexion ?",
    c: "Elle limite le nombre de tentatives par adresse IP ou par compte et freine les attaques par force brute",
    w: [
      "Elle chiffre le mot de passe pendant son transport sur le réseau",
      "Elle verrouille définitivement le compte dès la première erreur",
      "Elle accélère la vitesse d'authentification des utilisateurs"
    ],
    ex: "Elle se combine avec le MFA, un CAPTCHA après plusieurs échecs et des alertes. Tout verrouillage doit rester temporaire afin d'éviter qu'un attaquant ne provoque facilement un déni de service sur les comptes.",
    say: "Le rate limiting sur la page de connexion limite le nombre d'essais par IP ou par compte pour freiner la force brute, en complément du MFA et avec un blocage temporaire pour éviter le déni de service."
  },
  // 15 (m)
  {
    q: "Une API utilisant des cookies d'authentification renvoie Access-Control-Allow-Origin en recopiant n'importe quel en-tête Origin reçu. Quel est le risque ?",
    c: "N'importe quel site web peut lire les réponses de l'API depuis le navigateur de l'utilisateur en son nom",
    w: [
      "CORS chiffre les réponses de l'API et les rend illisibles",
      "Cela casse le chiffrement HTTPS du serveur",
      "L'API cesse de répondre aux requêtes GET"
    ],
    ex: "CORS autorise le navigateur à exposer une réponse à un autre domaine ; ce n'est pas une protection côté serveur. Il faut n'autoriser qu'une liste blanche explicite de domaines de confiance.",
    say: "Recopier aveuglément l'en-tête Origin dans Access-Control-Allow-Origin avec des cookies permet à n'importe quel site malveillant de lire les réponses de l'API au nom de l'utilisateur ; il faut une liste blanche stricte de domaines autorisés."
  },
  // 16 (m)
  {
    q: "Quelles informations convient-il de retirer des réponses HTTP d'un serveur web ?",
    c: "Les en-têtes Server et X-Powered-By exposant les versions des logiciels",
    w: [
      "L'en-tête Content-Type",
      "L'en-tête Date",
      "Le code de statut HTTP 200"
    ],
    ex: "Exposer les numéros de version aide un attaquant à cibler rapidement un exploit connu. On les masque avec server_tokens off sous nginx, ServerTokens Prod sous Apache et expose_php = Off en PHP.",
    say: "Il faut masquer les en-têtes Server et X-Powered-By qui révèlent les versions des logiciels et facilitent le ciblage d'exploits, par exemple avec server tokens off sous nginx ou expose PHP à off."
  },
  // 17 (m)
  {
    q: "Qu'est-ce que le clickjacking (détournement de clic) ?",
    c: "Un site attaquant intègre votre site dans une frame invisible pour pousser l'utilisateur à cliquer sur un bouton à son insu",
    w: [
      "L'enregistrement des clics de souris par un logiciel espion",
      "La génération artificielle de clics sur des bannières publicitaires",
      "L'empoisonnement du cache DNS"
    ],
    ex: "Protection : directive CSP frame-ancestors 'self' (ou l'ancien en-tête X-Frame-Options: DENY), qui interdit d'embarquer votre site dans une page tierce.",
    say: "Le clickjacking consiste à charger votre site dans une frame invisible pour tromper le clic de l'utilisateur ; on s'en protège avec la directive CSP frame-ancestors ou l'en-tête X-Frame-Options."
  },
  // 18 (i)
  {
    q: "Quel est l'équivalent gratuit et open source de Burp Suite proposé par l'OWASP pour tester les applications web ?",
    ex: "ZAP intercepte les requêtes, effectue des scans automatisés et s'intègre facilement en CI. Burp Suite Community est une version gratuite limitée, tandis que Burp Suite Professional reste la référence des pentesteurs.",
    say: "L'alternative gratuite et open source de l'OWASP à Burp Suite est OWASP ZAP, qui permet d'intercepter les requêtes, de lancer des scans automatisés et de s'intégrer dans un pipeline CI."
  },
  // 19 (m)
  {
    q: "Pourquoi un WAF ne remplace-t-il pas la correction d'une vulnérabilité dans le code ?",
    c: "Il bloque surtout des signatures d'attaques connues, qu'un attaquant peut contourner par encodage ou en reformulant la requête",
    w: [
      "Parce qu'un WAF ne peut pas inspecter le trafic HTTPS",
      "Parce qu'un WAF ne protège que les applications PHP",
      "Parce qu'un WAF divise les performances du site par dix"
    ],
    ex: "Le WAF sert de couche de défense supplémentaire et de correctif virtuel temporaire (virtual patching). Il faut toujours corriger la faille à la source dans le code, car le premier contournement suffit à compromettre le site.",
    say: "Un WAF repose sur des motifs d'attaque connus qu'on peut contourner par encodage ou variante de requête ; c'est un filet de sécurité et du virtual patching, jamais un substitut à la correction du code."
  },
  // 20 (m)
  {
    q: "Un serveur accepte des jetons JWT avec l'algorithme « alg: none ». Quel est le danger ?",
    c: "Un attaquant peut forger n'importe quel jeton sans signature, par exemple avec le rôle admin",
    w: [
      "Le jeton devient trop volumineux pour les en-têtes HTTP",
      "Le jeton expire immédiatement après son émission",
      "Aucun risque, le champ alg n'influe que sur les performances"
    ],
    ex: "Le serveur doit imposer explicitement l'algorithme attendu et toujours vérifier la signature cryptographique, tout en appliquant une durée de vie courte et en contrôlant les champs aud et iss.",
    say: "Si le serveur accepte alg none sur un JWT, un attaquant peut forger un jeton administrateur sans signature ; il faut imposer côté serveur l'algorithme attendu, vérifier systématiquement la signature et limiter la durée de vie."
  },
  // 21 (m)
  {
    q: "Où et comment stocker les journaux d'une application web pour pouvoir investiguer une attaque ?",
    c: "De manière centralisée dans un SIEM, avec les vraies IP clientes, une horloge synchronisée par NTP et sans mots de passe ni jetons",
    w: [
      "Uniquement en local sur le serveur web lui-même",
      "Directement dans le navigateur de l'utilisateur",
      "Nulle part, car le RGPD interdirait toute journalisation"
    ],
    ex: "S'il compromet le serveur, un attaquant effacera les journaux locaux. L'absence de journalisation et d'alerting constitue une catégorie à part entière de l'OWASP Top 10 (Logging and Monitoring Failures).",
    say: "Les journaux web doivent être centralisés dans un SIEM, avec les vraies IP clientes et l'heure synchronisée par NTP, sans jamais enregistrer de mots de passe ni de jetons, afin qu'un attaquant ne puisse pas effacer ses traces."
  },
  // 22 (o)
  {
    q: "Dans quel ordre publier sur Internet une nouvelle application web interne ?",
    items: [
      "Placer le serveur en DMZ derrière un reverse proxy",
      "Configurer TLS avec un certificat valide et activer HSTS",
      "Ajouter les en-têtes de sécurité et activer le WAF en mode détection",
      "Réaliser un scan de vulnérabilités ou un test d'intrusion (pentest)",
      "Envoyer les journaux vers le SIEM avec supervision, puis passer le WAF en mode blocage"
    ],
    ex: "Exposer directement un serveur du réseau interne par redirection de port est dangereux : la compromission de l'application donne aussitôt pied dans le réseau interne.",
    say: "Pour exposer une application web, on la place en DMZ derrière un reverse proxy, on configure TLS et HSTS, on ajoute les en-têtes de sécurité et le WAF en détection, on réalise un scan ou un pentest, puis on relie les journaux au SIEM avant de passer le WAF en blocage."
  },
  // 23 (mC)
  {
    q: "Votre site est derrière un reverse proxy et, dans les journaux de l'application, toutes les requêtes proviennent de 10.0.0.5. Quel est le problème ?",
    c: "L'application journalise l'IP du proxy au lieu de celle du client : il faut lire l'en-tête X-Forwarded-For transmis par le proxy de confiance",
    w: [
      "Tous les utilisateurs sortent derrière le même NAT",
      "Une attaque provient d'une seule adresse IP",
      "Il s'agit d'une erreur de résolution DNS"
    ],
    ex: "Sans l'IP réelle du client, impossible d'investiguer une attaque ou de bannir une source malveillante. Sous nginx, on configure le module real_ip avec la directive set_real_ip_from pointant vers les adresses des proxies.",
    say: "Si toutes les requêtes apparaissent avec la même adresse interne dans les logs, c'est que l'application enregistre l'IP du reverse proxy : il faut configurer la lecture de X-Forwarded-For uniquement depuis le proxy de confiance."
  },
  // 24 (q)
  {
    q: "Comment sécuriseriez-vous une application web d'entreprise publiée sur Internet ?",
    ans: "Je publie l'application uniquement derrière un reverse proxy placé en DMZ, avec TLS 1.2 ou 1.3, renouvellement automatique du certificat et HSTS. J'ajoute les en-têtes de sécurité (CSP, X-Content-Type-Options: nosniff, frame-ancestors) et je configure les cookies de session avec Secure, HttpOnly et SameSite. Je déploie un WAF (ModSecurity avec OWASP CRS ou solution cloud), d'abord en mode détection avant le blocage. Je mets en place du rate limiting et du MFA à l'authentification, et je restreins l'interface d'administration au VPN. Côté système, le serveur est durci, l'application tourne avec le moindre privilège et le compte de base de données n'a aucun droit administrateur. Je maintiens à jour le CMS et les bibliothèques, je réalise un scan de vulnérabilités et un pentest avant la mise en ligne puis régulièrement. Enfin, je centralise les journaux avec l'IP réelle du client dans le SIEM avec des alertes sur les pics d'erreurs 401, 403 et 500, et je m'appuie sur des sauvegardes testées et un plan de reprise.",
    say: "Je publie l'application en DMZ derrière un reverse proxy avec TLS, HSTS, en-têtes de sécurité, cookies sécurisés et un WAF d'abord en détection. J'ajoute le rate limiting, le MFA, l'accès d'administration par VPN, le durcissement au moindre privilège, les mises à jour, les tests d'intrusion, les logs dans le SIEM et les sauvegardes."
  },
  // 25 (qC)
  {
    q: "Un développeur vous dit : « Nous avons un WAF, les injections SQL ne sont pas un problème ». Que répondez-vous ?",
    ans: "Un WAF est une couche de défense utile, mais ce n'est pas une correction. Il détecte surtout des motifs d'attaque connus, alors qu'une injection peut être encodée ou découpée pour contourner les règles : le contournement de WAF est tout un domaine de techniques. La vraie protection repose sur les requêtes préparées (paramétrées) ou un ORM bien utilisé, une validation stricte des entrées par liste blanche et un compte de base de données au moindre privilège. On conserve le WAF pour la défense en profondeur et le virtual patching le temps de corriger le code, en ajoutant des tests SAST et DAST dans la CI ainsi que la journalisation pour repérer les tentatives.",
    say: "Le WAF est une couche de défense en profondeur et du virtual patching, pas une correction : ses règles peuvent être contournées par encodage. La vraie protection contre les injections SQL passe par les requêtes préparées, la validation des entrées, le moindre privilège sur la base et des tests SAST et DAST dans la CI."
  }
];

// ---------- Module 26 (0..24) : Conteneurs et DevSecOps ----------
globalThis.TFR[26] = [
  // 0 (m)
  {
    q: "Quelle est la différence entre une image et un conteneur ?",
    c: "L'image est un modèle immuable composé de couches ; le conteneur est une instance en cours d'exécution de cette image avec sa propre couche d'écriture",
    w: [
      "Ce sont exactement deux termes pour la même chose",
      "L'image est un processus en cours d'exécution et le conteneur un fichier sur disque",
      "Le conteneur est stocké dans le registre (registry) et l'image uniquement sur l'hôte"
    ],
    ex: "À partir d'une même image, on peut lancer de nombreux conteneurs. Les modifications effectuées dans le conteneur disparaissent à sa suppression : c'est pourquoi les données persistantes sont placées dans des volumes.",
    say: "Une image est un modèle immuable en couches, tandis qu'un conteneur est une instance lancée à partir de cette image avec sa couche d'écriture éphémère ; les données durables doivent donc être stockées dans des volumes."
  },
  // 1 (m)
  {
    q: "Où stocker les données d'une base de données exécutée dans un conteneur ?",
    c: "Dans un volume dont le cycle de vie est indépendant de celui du conteneur",
    w: [
      "Dans la couche d'écriture du conteneur",
      "Dans l'image, en la reconstruisant après chaque modification",
      "Dans les variables d'environnement"
    ],
    ex: "Les conteneurs sont jetables : mettre à jour consiste à supprimer l'ancien conteneur et à en recréer un depuis une nouvelle image. Le volume survit à cette opération et se sauvegarde séparément.",
    say: "Les données d'une base conteneurisée doivent être stockées dans un volume indépendant du cycle de vie du conteneur, car le conteneur est jetable lors des mises à jour alors que le volume persiste et se sauvegarde."
  },
  // 2 (m)
  {
    q: "Pourquoi donner accès à /var/run/docker.sock depuis un conteneur est-il dangereux ?",
    c: "Ce socket permet de lancer un conteneur privilégié montant le système de fichiers de l'hôte, ce qui équivaut à un accès root sur l'hôte",
    w: [
      "Parce que le socket expose directement les mots de passe des utilisateurs",
      "Parce que le socket ralentit fortement tous les conteneurs",
      "Parce que le socket ne permet que de lire les journaux système"
    ],
    ex: "L'API Docker sans restriction donne un contrôle total sur l'hôte. Pour la même raison, appartenir au groupe docker équivaut à être root. Si un outil a besoin du socket, on place un proxy d'API limitant strictement les appels autorisés.",
    say: "Monter le socket Docker dans un conteneur équivaut à donner un accès root sur l'hôte, car on peut lancer un conteneur privilégié et monter le disque de l'hôte ; c'est aussi pour cela que le groupe docker équivaut à root."
  },
  // 3 (m)
  {
    q: "Qu'accorde le lancement d'un conteneur avec l'option --privileged ?",
    c: "La quasi-totalité des capabilities du noyau et l'accès aux périphériques de l'hôte, rendant l'évasion du conteneur triviale",
    w: [
      "Une priorité CPU plus élevée pour le conteneur",
      "Un accès direct à Internet sans passer par le NAT",
      "Le chiffrement automatique du système de fichiers du conteneur"
    ],
    ex: "Un conteneur privilégié peut monter directement le disque de l'hôte. Au lieu de --privileged, on n'ajoute que les capabilities strictement nécessaires (--cap-add), et mieux encore, on les retire toutes quand c'est possible.",
    say: "L'option privileged accorde presque toutes les capacités du noyau et l'accès aux périphériques de l'hôte, ce qui rend l'évasion du conteneur triviale ; on la bannit au profit de capabilities précises ou aucune."
  },
  // 4 (m)
  {
    q: "Docker publie le port -p 5432:5432 tandis qu'ufw bloque ce port. La base de données est-elle accessible depuis le réseau ?",
    c: "Oui : Docker insère ses propres règles iptables, qui s'appliquent avant celles d'ufw",
    w: [
      "Non, les règles ufw ont toujours la priorité absolue",
      "Uniquement en IPv6",
      "Uniquement depuis localhost"
    ],
    ex: "Erreur classique : une base exposée sur Internet alors que le pare-feu semble actif. Solutions : écouter uniquement sur 127.0.0.1 (-p 127.0.0.1:5432:5432), filtrer dans la chaîne iptables DOCKER-USER ou utiliser un pare-feu réseau externe.",
    say: "Oui, Docker ajoute ses propres règles iptables qui passent avant ufw : une base publiée sur toutes les interfaces peut se retrouver exposée. Il faut la lier à l'adresse locale, filtrer dans la chaîne DOCKER-USER ou s'appuyer sur un pare-feu externe."
  },
  // 5 (m)
  {
    q: "Pourquoi le tag « latest » est-il déconseillé en production ?",
    c: "Il pointe vers des versions différentes au fil du temps : les déploiements ne sont plus reproductibles et on risque de tirer une image cassée ou compromise",
    w: [
      "Parce que latest désigne toujours la version la plus ancienne",
      "Parce que latest ne peut pas être téléchargé sans authentification",
      "Parce que latest ne prend pas en charge les volumes"
    ],
    ex: "On fige une version précise (nginx:1.27.3) et, idéalement, son empreinte sha256 (digest). Les mises à jour se font de manière contrôlée via la CI, avec tests et scan de vulnérabilités.",
    say: "Le tag latest est à proscrire en production car son contenu change dans le temps et casse la reproductibilité : on fige une version précise, voire son empreinte sha256, et on met à jour de façon contrôlée via la CI."
  },
  // 6 (i)
  {
    q: "Quel est le scanner open source populaire d'Aqua Security utilisé pour détecter les vulnérabilités dans les images de conteneurs ?",
    ex: "La commande trivy image nginx:1.27 liste les CVE présentes dans les paquets de l'image. Trivy analyse aussi l'IaC et les secrets, et peut générer un SBOM. Grype est une alternative connue.",
    say: "Trivy, édité par Aqua Security, est un scanner open source très répandu pour détecter les vulnérabilités dans les images de conteneurs, l'Infrastructure as Code et les secrets, tout en générant des SBOM."
  },
  // 7 (m)
  {
    q: "À quoi sert l'instruction USER dans un Dockerfile ?",
    c: "À exécuter le processus du conteneur avec un compte non root",
    w: [
      "À déclarer le propriétaire de l'image dans le registre",
      "À créer un compte utilisateur sur le système hôte",
      "À activer la connexion SSH vers le conteneur"
    ],
    ex: "En cas de compromission de l'application, l'attaquant n'obtient que des droits limités, ce qui complique fortement une évasion vers l'hôte. Pour aller plus loin, on utilise Docker en mode rootless ou Podman.",
    say: "L'instruction USER dans un Dockerfile évite de faire tourner le conteneur en root, ce qui limite l'impact d'une compromission applicative ; on peut renforcer encore l'isolation avec Docker rootless ou Podman."
  },
  // 8 (m)
  {
    q: "Qu'est-ce qu'un Pod dans Kubernetes ?",
    c: "La plus petite unité déployable : un ou plusieurs conteneurs partageant le même réseau et les mêmes volumes",
    w: [
      "Un serveur physique membre du cluster",
      "Un groupe de nœuds situés dans une même zone de disponibilité",
      "Le fichier de configuration principal du cluster"
    ],
    ex: "Les Pods sont éphémères et peuvent être recréés à tout moment. Un Service fournit une adresse réseau stable et un Deployment maintient le nombre souhaité de réplicas.",
    say: "Un Pod est la plus petite unité exécutée dans Kubernetes : il regroupe un ou plusieurs conteneurs qui partagent le réseau et le stockage, tandis qu'un Service offre une adresse stable et qu'un Deployment gère les réplicas."
  },
  // 9 (m)
  {
    q: "Comment un objet Secret est-il stocké par défaut dans Kubernetes ?",
    c: "Dans etcd encodé en Base64, ce qui est un simple encodage et non un chiffrement",
    w: [
      "Chiffré par défaut en AES-256 avec la clé du cluster",
      "Uniquement en mémoire vive sur chaque nœud",
      "Dans le module matériel HSM du fournisseur cloud"
    ],
    ex: "Il faut activer le chiffrement au repos dans etcd, restreindre strictement les droits RBAC en lecture sur les Secrets et idéalement utiliser un coffre-fort externe (HashiCorp Vault, External Secrets Operator).",
    say: "Par défaut, un Secret Kubernetes est stocké dans etcd simplement encodé en Base64, sans chiffrement : il faut donc activer le chiffrement d'etcd, durcir le RBAC et idéalement recourir à un coffre-fort externe comme Vault."
  },
  // 10 (m)
  {
    q: "Quel est le rôle d'une NetworkPolicy dans Kubernetes ?",
    c: "Contrôler quels Pods et quelles adresses réseau sont autorisés à communiquer avec un Pod donné",
    w: [
      "Attribuer une adresse IP publique à un Pod",
      "Chiffrer automatiquement le trafic entre les nœuds du cluster",
      "Plafonner la consommation CPU d'un Pod"
    ],
    ex: "Par défaut, tous les Pods du cluster peuvent se parler librement : un front-end compromis pourrait contacter directement la base. Une politique de type « tout refuser par défaut, puis autoriser le nécessaire » suit la même logique qu'une matrice de flux.",
    say: "Une NetworkPolicy joue le rôle de pare-feu entre les Pods dans Kubernetes : comme tout communique par défaut, on applique une logique de matrice de flux en bloquant tout puis en autorisant uniquement les échanges nécessaires."
  },
  // 11 (m)
  {
    q: "Quelle ressource Kubernetes expose des services HTTP vers l'extérieur avec un routage par nom d'hôte et par chemin ?",
    c: "Ingress (ou Gateway API)",
    w: [
      "Un NodePort ouvert sur chaque nœud",
      "Une ConfigMap",
      "Un DaemonSet"
    ],
    ex: "Un contrôleur Ingress (nginx, Traefik) agit comme le reverse proxy du cluster : terminaison TLS, routage par nom de domaine et par chemin URL, et souvent intégration d'un WAF.",
    say: "Dans Kubernetes, c'est l'Ingress ou la Gateway API qui expose les services HTTP vers l'extérieur selon le nom de domaine et le chemin, en s'appuyant sur un contrôleur qui joue le rôle de reverse proxy avec TLS."
  },
  // 12 (m)
  {
    q: "Qu'est-ce que le SAST (Static Application Security Testing) ?",
    c: "L'analyse statique du code source sans l'exécuter afin de repérer des vulnérabilités",
    w: [
      "Le test boîte noire d'une application déjà démarrée",
      "La vérification des licences des bibliothèques tierces",
      "Un test de montée en charge de l'application"
    ],
    ex: "Le SAST (Semgrep, SonarQube) intervient dès le commit. Le DAST (ZAP) teste l'application en fonctionnement et le SCA contrôle les dépendances tierces : ces trois approches sont complémentaires.",
    say: "Le SAST analyse le code source sans l'exécuter dès le commit, avec des outils comme Semgrep ou SonarQube, en complément du SCA pour les dépendances et du DAST sur l'application démarrée."
  },
  // 13 (m)
  {
    q: "Que recherche un outil SCA (Software Composition Analysis) ?",
    c: "Les vulnérabilités connues et les risques de licence dans les bibliothèques tierces",
    w: [
      "Les bugs de logique dans le code écrit en interne",
      "Les secrets laissés dans l'historique Git",
      "Les mots de passe faibles des utilisateurs finaux"
    ],
    ex: "Une grande part d'une application moderne provient de dépendances externes. Principaux outils : Dependabot, Renovate, OWASP Dependency-Check, Snyk et Trivy.",
    say: "Le SCA identifie les vulnérabilités connues et les problèmes de licence dans les bibliothèques tierces utilisées par l'application, avec des outils comme Dependabot, Renovate, Snyk ou Trivy."
  },
  // 14 (m)
  {
    q: "Qu'est-ce qu'un SBOM (Software Bill of Materials) ?",
    c: "L'inventaire détaillé de tous les composants logiciels et de leurs versions entrant dans une application",
    w: [
      "Une sauvegarde complète de l'artefact compilé",
      "Le schéma réseau reliant les conteneurs",
      "Le journal d'exécution des builds en CI"
    ],
    ex: "Lorsqu'une faille critique comme Log4Shell sort, un SBOM permet de savoir en quelques minutes quelles applications embarquent la bibliothèque concernée. Les formats standards sont CycloneDX et SPDX, et le règlement européen Cyber Resilience Act l'exige également.",
    say: "Un SBOM est la nomenclature complète des composants et versions d'un logiciel, au format CycloneDX ou SPDX ; face à une faille comme Log4Shell, il permet de repérer en quelques minutes les applications exposées."
  },
  // 15 (m)
  {
    q: "Que signifie l'approche « shift left » en DevSecOps ?",
    c: "Intégrer les contrôles de sécurité le plus tôt possible, dès le code et la CI, plutôt qu'à la veille de la mise en production",
    w: [
      "Externaliser toute la sécurité à un prestataire tiers",
      "Décaler systématiquement les mises en production d'un mois",
      "Stocker les journaux sur un serveur distinct à gauche des bases"
    ],
    ex: "Une faille corrigée au moment du commit coûte beaucoup moins cher qu'en production. Les contrôles doivent toutefois rester rapides et pertinents, sinon les développeurs finiront par les contourner.",
    say: "Le shift left consiste à intégrer la sécurité le plus tôt possible dans le cycle de développement, dès le commit et la CI, car corriger une vulnérabilité en amont coûte bien moins cher qu'en production."
  },
  // 16 (x)
  {
    q: "Quels contrôles convient-il d'intégrer dans un pipeline CI/CD ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "Détection de secrets dans les commits",
      "Analyses SAST et SCA",
      "Scan des images de conteneurs",
      "Analyse de l'IaC (Terraform)"
    ],
    w: [
      "Validation manuelle de chaque commit par la direction",
      "Désactivation des tests pour accélérer les déploiements"
    ],
    ex: "On complète par la signature des artefacts et un scan DAST sur l'environnement de recette. Les vulnérabilités critiques bloquent le pipeline, tandis que les autres alimentent le backlog de correction.",
    say: "Un pipeline CI CD sécurisé combine la détection de secrets dans les commits, le SAST, le SCA, le scan des images et de l'Infrastructure as Code, ainsi que la signature des artefacts et le DAST en recette."
  },
  // 17 (m)
  {
    q: "Qu'est-ce qu'une attaque sur la chaîne d'approvisionnement logicielle (supply chain attack) ?",
    c: "La compromission d'un éditeur, d'une dépendance ou d'un pipeline de build afin de livrer un code malveillant via une mise à jour légitime",
    w: [
      "Le vol physique d'un chargement de serveurs pendant le transport",
      "Une attaque DDoS contre le site vitrine d'un fournisseur",
      "Une campagne de phishing ciblant uniquement le service achats"
    ],
    ex: "Exemples marquants : SolarWinds (2020), la porte dérobée dans xz-utils (2024) et les paquets piégés sur npm ou PyPI. Protection : versions figées, vérification des signatures, SBOM et runners CI durcis.",
    say: "Une attaque supply chain consiste à compromettre un éditeur, une bibliothèque ou la chaîne de build pour diffuser un malware dans une mise à jour légitime, comme SolarWinds ou xz-utils ; on s'en protège par le verrouillage des versions, les signatures et le SBOM."
  },
  // 18 (m)
  {
    q: "Qu'est-ce que le typosquatting dans les dépôts de paquets (npm, PyPI) ?",
    c: "Un paquet malveillant publié sous un nom très proche d'une bibliothèque populaire (par exemple reqeusts au lieu de requests)",
    w: [
      "Une faute de syntaxe dans un fichier Dockerfile",
      "L'usurpation DNS du domaine d'un registre privé",
      "La suppression soudaine d'un paquet populaire par son auteur"
    ],
    ex: "Une simple faute de frappe lors d'un pip install suffit à introduire un malware dans le build. Protection : dépôt proxy interne ne servant que des paquets approuvés, fichiers lock et analyse SCA.",
    say: "Le typosquatting dans les dépôts de paquets consiste à publier un paquet malveillant au nom presque identique à une librairie populaire pour piéger une faute de frappe ; on le contre avec un dépôt proxy interne, des fichiers lock et le SCA."
  },
  // 19 (m)
  {
    q: "Pourquoi faut-il protéger strictement le fichier d'état Terraform (terraform.tfstate) ?",
    c: "Il peut contenir en clair des mots de passe, des clés secrètes ainsi que la cartographie complète de l'infrastructure",
    w: [
      "Parce qu'il est indispensable pour s'authentifier sur la console cloud",
      "Parce qu'il contient tout le code source de l'application",
      "Parce qu'il regroupe les journaux d'accès des utilisateurs"
    ],
    ex: "Le fichier state doit être stocké dans un backend distant chiffré avec verrouillage d'état et contrôle d'accès strict (S3 avec KMS, Terraform Cloud, GitLab), et jamais versionné dans Git.",
    say: "Le fichier d'état Terraform peut contenir des secrets en clair et toute la carte de l'infrastructure : il ne doit jamais aller dans Git, mais dans un backend distant chiffré avec verrouillage et droits restreints."
  },
  // 20 (m)
  {
    q: "Quel profil des Pod Security Standards de Kubernetes interdit les Pods privilégiés, l'exécution en root et les volumes hostPath ?",
    c: "restricted",
    w: [
      "privileged",
      "baseline",
      "default"
    ],
    ex: "Le profil privileged n'impose aucune restriction, baseline bloque les escalades de privilèges évidentes et restricted applique les bonnes pratiques strictes de durcissement. On les active via des labels sur le namespace.",
    say: "Parmi les Pod Security Standards de Kubernetes, c'est le profil restricted qui applique les règles les plus strictes en interdisant les Pods privilégiés, l'exécution en root et hostPath, via des labels sur le namespace."
  },
  // 21 (o)
  {
    q: "Dans quel ordre placer les contrôles de sécurité dans un pipeline CI/CD pour une application conteneurisée ?",
    items: [
      "Détection de secrets et analyse SAST dès le commit",
      "Analyse SCA des dépendances lors de la compilation",
      "Construction de l'image de conteneur puis scan de l'image",
      "Signature de l'image et envoi vers le registre (registry)",
      "Déploiement sur l'environnement de recette puis scan DAST"
    ],
    ex: "Plus un contrôle intervient tôt dans le pipeline, moins la correction est coûteuse. Seule une image vérifiée et signée est autorisée à atteindre la production.",
    say: "Dans un pipeline conteneurisé, on commence par la détection de secrets et le SAST au commit, puis le SCA des dépendances, la construction et le scan de l'image, sa signature avant envoi au registre, et enfin le DAST sur l'environnement de test."
  },
  // 22 (mC)
  {
    q: "Un runner CI disposant d'un jeton donnant accès à la production est compromis. Pourquoi est-ce critique et comment prévenir ce scénario ?",
    c: "L'attaquant peut déployer son propre code en production ; il faut isoler des runners dédiés à la production, utiliser des jetons éphémères (OIDC) et le moindre privilège",
    w: [
      "Un runner CI n'a de toute façon aucun impact sur la production",
      "Il suffit simplement de changer le mot de passe du compte GitLab",
      "Cela n'affecte que la vitesse d'exécution des builds"
    ],
    ex: "La chaîne CI/CD est un actif hautement privilégié, équivalent à un Tier 0 pour les applications. Les secrets doivent être stockés dans des variables protégées réservées aux branches protégées, avec une validation manuelle avant tout déploiement en production.",
    say: "Un runner CI compromis avec un accès à la production permet de déployer du code malveillant en production : il faut des runners séparés, des jetons éphémères via OIDC, des branches protégées et une validation manuelle pour la mise en production."
  },
  // 23 (q)
  {
    q: "Comment sécuriseriez-vous un serveur Docker hébergeant des applications internes de l'entreprise ?",
    ans: "Côté hôte : système d'exploitation minimal et tenu à jour, SSH par clés uniquement, et accès Docker réservé aux administrateurs puisque l'appartenance au groupe docker équivaut à root. Côté conteneurs : exécution non root (instruction USER, ou mieux Docker rootless ou Podman), interdiction de --privileged, uniquement les capabilities nécessaires, système de fichiers en lecture seule dès que possible, limites CPU et mémoire, et aucun montage de docker.sock. Côté images : images officielles minimales, versions figées, scan Trivy intégré à la CI et registre privé. Côté réseau : publication des ports uniquement sur les interfaces voulues — en tenant compte du fait que Docker contourne ufw, donc filtrage dans DOCKER-USER ou via un pare-feu externe —, réseaux Docker séparés par groupe applicatif et reverse proxy TLS en frontal. Enfin, aucun secret dans les images ni dans les fichiers compose sur Git, données persistantes dans des volumes sauvegardés et journaux centralisés dans le SIEM.",
    say: "Je durcis d'abord l'hôte en sachant que le groupe docker équivaut à root, puis je fais tourner les conteneurs sans root ni mode privilégié, avec des images minimales figées et scannées par Trivy. Côté réseau, je tiens compte du contournement d'ufw par Docker avec DOCKER-USER et un reverse proxy TLS, je sors les secrets des images et je sauvegarde les volumes tout en envoyant les journaux au SIEM."
  },
  // 24 (qC)
  {
    q: "Expliquez à un développeur ce qu'est le DevSecOps et par où commencer dans une petite équipe.",
    ans: "Le DevSecOps consiste à intégrer la sécurité directement dans le pipeline de développement plutôt que de la subir en audit de dernière minute avant la mise en production : ce sont des contrôles automatisés à chaque commit et une responsabilité partagée entre développement, exploitation et sécurité. Dans une petite équipe, je commencerais par des gains rapides et peu coûteux : la détection de secrets dans Git (gitleaks en pre-commit et en CI), Dependabot ou Renovate pour suivre les dépendances, Trivy pour scanner les images et Semgrep comme SAST léger. En parallèle, protection des branches, revue de code obligatoire et gestion des secrets via les variables CI ou un coffre-fort comme Vault. Ensuite, on ajoute le SBOM et le DAST sur l'environnement de recette. L'essentiel est de garder des contrôles rapides et lisibles, où seules les alertes critiques bloquent le build.",
    say: "Le DevSecOps intègre la sécurité dès le développement avec des contrôles automatisés partagés entre dev, ops et sécu. Dans une petite équipe, on démarre simplement avec gitleaks pour les secrets, Dependabot pour les dépendances, Trivy pour les images, Semgrep en SAST, des branches protégées avec revue de code, et des vérifications rapides dont seuls les constats critiques bloquent le build."
  }
];
