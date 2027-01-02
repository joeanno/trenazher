/* Французская версия карточек Модулей 19 (25), 20 (32) и 30 (15).
   Индексы строго соответствуют порядку карточек в data/m19.js, data/m20.js и data/m30.js. */
globalThis.TFR = globalThis.TFR || {};

/* Модуль 19 (25 карточек): Diagnostic d'incidents et scénarios */
globalThis.TFR[19] = [
  {
    q: "Remettez dans l'ordre les étapes d'une démarche méthodique de diagnostic d'incident.",
    items: [
      "Comprendre le symptôme",
      "Délimiter le périmètre",
      "Formuler une hypothèse",
      "Tester l'hypothèse",
      "Appliquer le correctif",
      "Vérifier le retour à la normale",
      "Documenter dans le ticket"
    ],
    ex: "Règle d'or en exploitation : une hypothèse, une vérification, un seul changement à la fois, puis validation avec l'utilisateur et clôture documentée.",
    say: "Pour diagnostiquer proprement un incident, je comprends le symptôme, je délimite le périmètre, je formule et teste une hypothèse, j'applique un seul changement à la fois, je vérifie la résolution et je documente."
  },
  {
    q: "Quelle question réflexe permet de résoudre environ la moitié des incidents en production ?",
    c: "Qu'est-ce qui a changé récemment ?",
    w: [
      "Qui est responsable de la panne ?",
      "Combien coûte le serveur ?",
      "Quelle est la version exacte de Windows ?"
    ],
    ex: "Mise à jour, nouvelle GPO, règle de pare-feu modifiée, certificat ou mot de passe expiré : la plupart des pannes suivent un changement.",
    say: "Le premier réflexe face à un incident est de demander ce qui a changé récemment : une mise à jour, une GPO, une règle de pare-feu ou un certificat expiré."
  },
  {
    q: "Lors d'un dépannage, pourquoi faut-il n'appliquer qu'un seul changement à la fois ?",
    c: "Pour identifier précisément ce qui résout ou aggrave le problème, et pouvoir revenir en arrière proprement",
    w: [
      "Parce que c'est toujours plus rapide",
      "Parce que le référentiel ITIL interdit plus d'une commande",
      "Pour éviter de saturer le processeur du serveur"
    ],
    ex: "Modifier trois paramètres en même temps empêche de savoir lequel a fonctionné et complique le retour arrière (rollback).",
    say: "Je ne modifie qu'une chose à la fois afin de savoir exactement quel changement résout le problème et de pouvoir revenir en arrière si besoin."
  },
  {
    q: "Un poste Windows affiche une adresse IP en 169.254.x.x. Qu'est-ce que cela signifie ?",
    c: "Il n'a pas reçu d'adresse du serveur DHCP et s'est auto-attribué une adresse APIPA",
    w: [
      "C'est une adresse attribuée normalement par le DHCP",
      "C'est une adresse IP publique routable sur Internet",
      "C'est l'adresse de la passerelle par défaut"
    ],
    ex: "Pistes à vérifier : câble ou lien physique, VLAN configuré sur le port du commutateur, étendue DHCP saturée ou relais DHCP (`ip helper-address`).",
    say: "Une adresse en 169.254 est une adresse APIPA : le poste n'a pas réussi à joindre le serveur DHCP. Je vérifie le lien, le VLAN du port, l'étendue DHCP et le relais ip helper-address."
  },
  {
    q: "Remettez dans l'ordre l'arbre de diagnostic « Internet ne fonctionne pas » sous Windows (de bas en haut).",
    items: [
      "ipconfig /all",
      "ping de la passerelle par défaut",
      "ping 8.8.8.8",
      "nslookup www.google.fr",
      "Vérifier le proxy, le port 443 et le navigateur"
    ],
    ex: "On remonte les couches OSI : configuration IP et passerelle, joignabilité de la passerelle, sortie Internet par IP, résolution DNS, puis seulement proxy, port 443 et navigateur. Chaque étape divise le problème en deux.",
    say: "Face à un poste sans Internet, je remonte couche par couche : ipconfig all, ping de la passerelle, ping vers 8.8.8.8, test DNS avec nslookup, puis vérification du proxy, du port 443 et du navigateur."
  },
  {
    q: "Un ping vers 8.8.8.8 répond, mais un ping vers www.google.fr échoue. Où se situe le problème ?",
    c: "Au niveau de la résolution DNS",
    w: [
      "Le câble Ethernet est débranché",
      "La passerelle par défaut est hors service",
      "La route par défaut est absente"
    ],
    ex: "Si le ping par IP aboutit, la connectivité réseau et le routage fonctionnent. Le souci vient de la résolution de noms : vérifier `nslookup`, les serveurs DNS dans `ipconfig /all` et le fichier hosts.",
    say: "Si le ping vers 8.8.8.8 fonctionne mais pas vers un nom de domaine, le réseau et le routage sont bons : c'est un problème DNS, que je vérifie avec ipconfig all et nslookup."
  },
  {
    q: "Un seul PC n'a plus de réseau et son port de commutateur est en état err-disabled. Quelle est la cause la plus probable ?",
    c: "Le mécanisme Port Security ou BPDU Guard s'est déclenché",
    w: [
      "Le serveur DHCP est tombé en panne",
      "Le serveur DNS est mal configuré",
      "Le certificat HTTPS du poste a expiré"
    ],
    ex: "Port Security (adresse MAC non autorisée) ou BPDU Guard (branchement d'un switch sauvage) placent le port en err-disabled. Vérifier `show port-security` et `show interfaces status`, corriger la cause, puis `shutdown` et `no shutdown`.",
    say: "Un port en err-disabled indique généralement un déclenchement de Port Security ou de BPDU Guard. Je vérifie les logs et show port-security, je supprime la cause, puis je relance le port avec shutdown et no shutdown."
  },
  {
    q: "Tout le VLAN 20 est injoignable depuis le VLAN 10, alors que les machines communiquent normalement à l'intérieur du VLAN 20. Où chercher ?",
    c: "Du côté du routage inter-VLAN sur l'équipement niveau 3 : SVI, ACL ou route",
    w: [
      "Le câble réseau d'un seul serveur",
      "La configuration DNS d'un poste isolé",
      "Le mot de passe de session d'un utilisateur"
    ],
    ex: "La communication intra-VLAN fonctionne, donc la couche 2 est saine. Le blocage se situe au niveau du routage inter-VLAN : interface SVI ou sous-interface, ACL associée (surtout après modification), table de routage ou passerelle des postes.",
    say: "Si le trafic fonctionne dans le VLAN 20 mais pas entre le VLAN 10 et le VLAN 20, je vérifie le routage inter-VLAN sur l'équipement niveau 3 : interface SVI, règles ACL, routes et passerelle."
  },
  {
    q: "Quelle règle se trouve toujours implicitement à la fin d'une ACL Cisco ?",
    c: "Un deny any implicite (tout ce qui n'est pas autorisé est bloqué)",
    w: [
      "Un permit any implicite",
      "Aucune règle par défaut",
      "Une journalisation automatique de tous les paquets"
    ],
    ex: "C'est un classique des pannes après modification d'ACL : oublier une règle permit entraîne le blocage silencieux du trafic par le deny any final.",
    say: "Toute ACL Cisco se termine par un deny any implicite : tout trafic qui n'est pas explicitement autorisé est bloqué par défaut."
  },
  {
    q: "Impossible d'ouvrir une session de domaine sur un seul poste Windows. Quelle vérification effectuer en priorité parmi celles-ci ?",
    c: "La synchronisation de l'heure sur le poste (Kerberos tolère au maximum ±5 minutes d'écart)",
    w: [
      "Réinstaller complètement Windows",
      "Remplacer le contrôleur de domaine",
      "Supprimer le profil utilisateur local"
    ],
    ex: "Vérifier l'heure avec `w32tm /query /status` et contrôler que le DNS primaire du poste pointe bien vers le contrôleur de domaine.",
    say: "Si un poste ne parvient plus à s'authentifier sur le domaine, je vérifie en priorité l'heure système avec w32tm, car Kerberos rejette tout décalage supérieur à cinq minutes, ainsi que le DNS pointant vers le contrôleur de domaine."
  },
  {
    q: "Quelle commande (ou option de `nltest /…`) permet de vérifier le canal sécurisé entre un poste Windows et le domaine Active Directory ?",
    ex: "`nltest /sc_verify:labcorp.local` vérifie la relation d'approbation entre le poste et le domaine. Si elle est rompue, on la répare avec `Test-ComputerSecureChannel -Repair` ou en sortant puis réintégrant le poste au domaine.",
    say: "Pour vérifier le canal sécurisé d'un poste avec le domaine, j'utilise nltest sc verify, et en cas de rupture d'approbation je le répare avec Test-ComputerSecureChannel Repair."
  },
  {
    q: "Quelle commande Windows permet d'afficher les GPO effectivement appliquées à l'utilisateur et à l'ordinateur ?",
    ex: "`gpresult /r` affiche le résumé des GPO appliquées et filtrées, et `gpresult /h rapport.html` génère un rapport HTML détaillé. `gpupdate /force` force leur réapplication immédiate.",
    say: "Pour vérifier les stratégies de groupe appliquées sur un poste, j'utilise gpresult slash r ou gpresult slash h pour un rapport HTML, et gpupdate slash force pour les réappliquer."
  },
  {
    q: "Quel est l'identifiant d'événement Windows (Event ID) correspondant au verrouillage d'un compte Active Directory ?",
    ex: "L'événement 4740 est journalisé sur le contrôleur de domaine portant le rôle PDC Emulator : le champ Caller Computer Name indique la machine d'où proviennent les mauvais mots de passe.",
    say: "L'événement 4740 sur le contrôleur PDC Emulator journalise le verrouillage d'un compte Active Directory et indique la machine source dans Caller Computer Name."
  },
  {
    q: "Le compte Active Directory d'un utilisateur se verrouille à répétition. Quelle est la cause la plus fréquente ?",
    c: "Un ancien mot de passe resté enregistré sur un smartphone, un lecteur réseau, une tâche planifiée ou un service",
    w: [
      "C'est systématiquement une infection par virus",
      "Le clavier du poste est défectueux",
      "Le contrôleur de domaine est corrompu"
    ],
    ex: "Après un changement de mot de passe, un client mail sur mobile, un lecteur mappé, un service, une tâche planifiée ou une session RDP déconnectée rejoue l'ancien mot de passe. On part de l'événement 4740 sur le PDC Emulator pour identifier la source.",
    say: "Quand un compte se verrouille sans arrêt, la cause la plus courante est un ancien mot de passe resté en cache sur un téléphone, un lecteur réseau, une tâche planifiée ou une session RDP, que je localise via l'événement 4740."
  },
  {
    q: "Quelle cmdlet PowerShell permet de tester l'ouverture d'un port TCP sur un serveur distant ?",
    ex: "`Test-NetConnection srv -Port 443` (alias `tnc`) remplace telnet et nc sous Windows. Si `TcpTestSucceeded` vaut False, vérifier le pare-feu, le service en écoute ou le routage.",
    say: "Sous PowerShell, j'utilise Test-NetConnection ou son alias tnc avec le paramètre Port pour vérifier si un port TCP est joignable sur un serveur."
  },
  {
    q: "Sous Linux, quelle commande affiche les ports TCP et UDP en écoute ainsi que les processus associés ?",
    c: "ss -tulpn",
    w: [
      "ip r",
      "df -h",
      "dig"
    ],
    ex: "`ss -tulpn` : `t` TCP, `u` UDP, `l` en écoute, `p` processus, `n` numérique (remplace `netstat -tulpn`). Elle permet de voir immédiatement si un service écoute sur `127.0.0.1` uniquement ou sur toutes les interfaces (`0.0.0.0`).",
    say: "Sous Linux, la commande ss moins tulpn affiche tous les ports TCP et UDP en écoute avec le processus associé, ce qui permet de vérifier rapidement si un service écoute localement ou sur le réseau."
  },
  {
    q: "Un tunnel VPN IPsec est monté (phase 1 OK), mais aucun trafic métier ne passe. Quelle est la cause classique ?",
    c: "Les sous-réseaux de phase 2 ne correspondent pas ou le trafic subit du NAT avant d'entrer dans le tunnel",
    w: [
      "La clé pré-partagée (PSK) est incorrecte",
      "La ligne Internet est coupée",
      "Le serveur DHCP local est arrêté"
    ],
    ex: "Si la phase 1 est établie, la PSK et les paramètres IKE concordent déjà. Le blocage vient généralement des sélecteurs de trafic de phase 2 (proxy IDs), d'une règle de filtrage ou d'une règle NAT appliquée avant le VPN.",
    say: "Si la phase 1 IPsec est montée mais que le trafic ne passe pas, je vérifie la concordance des sous-réseaux en phase 2, les règles de filtrage et l'absence de NAT appliqué avant le tunnel."
  },
  {
    q: "Comment vérifier en ligne de commande la chaîne et la date d'expiration du certificat d'un site HTTPS ?",
    c: "openssl s_client -connect site:443 -showcerts",
    w: [
      "ping site",
      "nslookup site",
      "tracert site"
    ],
    ex: "`openssl s_client -connect site:443 -servername site -showcerts` affiche toute la chaîne renvoyée par le serveur et les éventuelles erreurs. On vérifie les dates avec `openssl x509 -noout -dates` ou `curl -v`.",
    say: "En ligne de commande, j'utilise openssl s client avec connect et showcerts pour inspecter la chaîne de certification TLS et vérifier les dates de validité du certificat."
  },
  {
    q: "L'ouverture de session Windows met 5 minutes chaque matin. Que vérifier en premier ?",
    c: "Que le DNS du poste pointe bien vers le contrôleur de domaine, ainsi que le temps de traitement des GPO et des scripts d'ouverture de session",
    w: [
      "Le débit de la connexion Internet fibre",
      "Les réglages de l'écran du poste",
      "L'antivirus installé sur le contrôleur de domaine"
    ],
    ex: "Un DNS mal configuré ou des lecteurs réseau/scripts injoignables provoquent des timeouts au logon. Le journal `Group Policy Operational` détaille la durée de chaque extension GPO.",
    say: "Pour une ouverture de session Windows très lente, je vérifie d'abord que le DNS pointe vers le contrôleur de domaine, puis j'analyse les délais des GPO et des scripts d'ouverture de session dans le journal Group Policy Operational."
  },
  {
    q: "Une capture tcpdump montre que le paquet quitte bien le serveur A, mais n'arrive jamais sur le serveur B. Quelle conclusion en tirer ?",
    c: "Le blocage se situe entre les deux serveurs (réseau, pare-feu, ACL, routage ou NAT)",
    w: [
      "Le bug vient de l'application sur le serveur B",
      "Le serveur DNS du serveur A est en panne",
      "Tout fonctionne normalement"
    ],
    ex: "Capturer le trafic des deux côtés apporte une preuve objective : le paquet est émis par A mais perdu ou filtré en chemin par un pare-feu, une ACL, un routeur ou une règle NAT.",
    say: "Si une capture tcpdump montre que le paquet sort du serveur A mais n'atteint pas le serveur B, le problème vient de ce qui se trouve entre les deux : pare-feu, ACL, routage ou NAT."
  },
  {
    q: "Pourquoi la commande `debug` sur un équipement Cisco est-elle dangereuse en production ?",
    c: "Elle peut saturer le CPU à 100 % et rendre l'équipement injoignable",
    w: [
      "Elle efface la configuration enregistrée",
      "Elle désactive immédiatement tous les ports Ethernet",
      "Elle ne présente aucun risque particulier"
    ],
    ex: "`debug` génère un message pour chaque paquet ou événement et peut saturer le processeur. En production, on ne l'utilise qu'avec une ACL de filtrage, brièvement, vers le buffer plutôt que la console, avec `undebug all` prêt.",
    say: "Sur Cisco, la commande debug peut saturer le CPU à cent pour cent et faire tomber l'équipement. En production, on la filtre toujours avec une ACL, brièvement, et on envoie la sortie dans le buffer."
  },
  {
    q: "Un collaborateur a cliqué sur un lien d'hameçonnage et saisi son mot de passe. Que faut-il vérifier et faire en plus de réinitialiser le mot de passe ?",
    c: "Révoquer les sessions et jetons actifs, contrôler les connexions récentes, les règles de transfert mail et les nouvelles méthodes MFA enregistrées",
    w: [
      "Lancer uniquement une analyse antivirus locale",
      "Changer simplement l'écran et le clavier",
      "Rien d'autre, la réinitialisation du mot de passe suffit"
    ],
    ex: "L'attaquant a pu voler un jeton de session, ajouter son propre facteur MFA et créer une règle de redirection de messagerie. Il faut aussi identifier les autres destinataires de l'e-mail frauduleux.",
    say: "Après un hameçonnage, réinitialiser le mot de passe ne suffit pas : il faut révoquer les sessions et jetons actifs, auditer les logs de connexion, vérifier les règles de transfert mail et contrôler qu'aucune méthode MFA n'a été ajoutée."
  },
  {
    q: "Une machine inconnue est repérée sur le réseau local. Comment localiser le port physique du commutateur sur lequel elle est branchée ?",
    c: "En cherchant son adresse MAC dans la table du commutateur : show mac address-table",
    w: [
      "En faisant simplement un ping sur son IP",
      "En consultant uniquement son nom DNS",
      "En lançant gpresult sur le contrôleur de domaine"
    ],
    ex: "`show mac address-table address <MAC>` indique le port ; si c'est un lien uplink, on suit jusqu'au commutateur suivant. Les 3 premiers octets (OUI) identifient le constructeur. À long terme, 802.1X empêche les branchements non autorisés.",
    say: "Pour localiser physiquement un poste inconnu, je trace son adresse MAC dans la table des commutateurs avec show mac address-table en suivant les uplinks jusqu'au port d'accès, et 802.1X protège durablement le réseau."
  },
  {
    q: "Quelle méthode d'analyse de cause racine (RCA) consiste à poser la question « pourquoi ? » plusieurs fois de suite ?",
    c: "Les 5 pourquoi (5 Whys)",
    w: [
      "La roue de Deming (PDCA)",
      "La méthode STRIDE",
      "La Cyber Kill Chain"
    ],
    ex: "En répétant « pourquoi ? », on remonte du symptôme à une cause actionnable : serveur arrêté → disque saturé → pas de rotation des logs → pas d'alerte de supervision. On peut aussi utiliser le diagramme d'Ishikawa.",
    say: "La méthode des cinq pourquoi permet de remonter d'un symptôme jusqu'à la cause racine actionnable, par exemple d'un serveur tombé jusqu'à l'absence de rotation des logs et de supervision."
  },
  {
    q: "Un utilisateur vous appelle : « Internet ne fonctionne plus. » Quelle est votre démarche complète ?",
    ans: "Je commence par qualifier l'incident : est-ce isolé à son poste ou collectif, depuis quand, qu'est-ce qui a changé, et est-ce tout Internet ou un seul site ? Ensuite je procède couche par couche : ipconfig /all pour vérifier l'adresse IP ou une adresse APIPA en 169.254 (auquel cas je vérifie le câble, le VLAN du port et le DHCP). Puis ping de la passerelle par défaut — si ça échoue, je contrôle le lien, le VLAN, ARP ou un conflit d'IP. Puis ping vers 8.8.8.8 — en cas d'échec, je regarde le routage, le NAT sur le pare-feu ou l'opérateur. Ensuite nslookup sur un nom de domaine pour tester le DNS. Si le DNS répond, je teste le port 443 avec Test-NetConnection, puis je vérifie le proxy, le certificat et le navigateur. Je fais un seul changement à la fois, je valide le rétablissement avec l'utilisateur et je documente la cause et la résolution dans le ticket.",
    say: "Je commence par délimiter le périmètre et demander ce qui a changé, puis j'avance couche par couche : ipconfig all, ping de la passerelle, ping vers 8.8.8.8, test DNS avec nslookup, puis vérification du port 443 avec Test-NetConnection, du proxy et du navigateur, avant de valider avec l'utilisateur et documenter le ticket."
  }
];

/* Модуль 20 (32 карточки): Entretiens en France — STAR, vocabulaire IT et questions techniques */
globalThis.TFR[20] = [
  {
    q: "Remettez dans l'ordre les quatre étapes de la méthode STAR utilisée en entretien.",
    items: [
      "Situation",
      "Tâche",
      "Action",
      "Résultat"
    ],
    ex: "La partie Action représente environ 60 % de la réponse, et l'on conclut toujours par un Résultat concret et mesurable.",
    say: "La méthode STAR suit l'ordre Situation, Tâche, Action et Résultat : l'action représente environ soixante pour cent du récit, conclu par un résultat chiffré."
  },
  {
    q: "Dans la partie Action d'une réponse STAR, quel pronom privilégier ?",
    c: "« Je » — pour décrire précisément ce que j'ai réalisé personnellement, sans m'approprier le travail des autres",
    w: [
      "« On » — pour montrer l'esprit d'équipe en restant flou",
      "La voix passive, sans jamais préciser qui a agi",
      "Parler uniquement de l'équipe sans mentionner son propre rôle"
    ],
    ex: "Exemple juste et crédible : « Le développeur a corrigé les binaires, j'ai rédigé le diagnostic et validé la recette. »",
    say: "Dans la partie Action, j'utilise le pronom je pour clarifier ma contribution personnelle tout en restant honnête sur le rôle de mes collègues."
  },
  {
    q: "Quelle est la durée idéale d'une réponse structurée selon la méthode STAR en entretien ?",
    c: "60 à 120 secondes",
    w: [
      "10 secondes maximum",
      "5 à 10 minutes",
      "Sans aucune limite de temps"
    ],
    ex: "Situation et Tâche restent brèves, l'Action est au cœur du propos et le Résultat est chiffré. Plus long, le recruteur décroche ; plus court, on manque de concret.",
    say: "Une bonne réponse STAR dure entre soixante et cent vingt secondes : contexte bref, actions personnelles précises et résultat chiffré."
  },
  {
    q: "Vous ne connaissez pas la réponse à une question technique en entretien. Quelle est la meilleure réaction ?",
    c: "Le dire honnêtement, partager ce que l'on connaît autour du sujet et expliquer comment on mènerait la recherche",
    w: [
      "Inventer une réponse avec assurance pour ne pas perdre la face",
      "Changer brutalement de sujet",
      "Garder le silence sans rien proposer"
    ],
    ex: "Formule appréciée en France : « Je ne l'ai pas encore pratiqué en production, mais voici comment je m'y prendrais pour le diagnostiquer et le mettre en place. »",
    say: "Je ne l'ai pas encore pratiqué en production, mais voici ce que je sais sur le sujet et la méthode que j'utiliserais pour m'y prendre."
  },
  {
    q: "En France, comment exprime-t-on sa prétention salariale en entretien ?",
    c: "En brut annuel (en k€ brut annuel)",
    w: [
      "En net mensuel uniquement",
      "En taux horaire net",
      "En salaire brut hebdomadaire"
    ],
    ex: "On annonce une fourchette en brut annuel (ex. « 34 à 38 k€ brut annuel »). Le net avant impôt représente environ 78 % du brut en non-cadre et 75 % en cadre ; penser à préciser 12 ou 13 mois et éventuelles primes.",
    say: "En France, la rémunération se négocie en salaire brut annuel, en milliers d'euros, en précisant si c'est sur douze ou treize mois."
  },
  {
    q: "Quel est le sigle de l'organisme et portail d'offres d'emploi dédié aux cadres en France ?",
    ex: "L'APEC (Association pour l'emploi des cadres) complète les autres plateformes clés en France : Welcome to the Jungle, LinkedIn, Indeed et France Travail.",
    say: "L'APEC est le portail français de référence dédié à l'emploi et à l'accompagnement des cadres."
  },
  {
    q: "En droit du travail français, comment appelle-t-on la phase initiale d'un CDI durant laquelle chaque partie peut rompre le contrat librement ? (période d'…)",
    ex: "La période d'essai dure au maximum 2 mois pour les employés, 3 mois pour les techniciens et agents de maîtrise, et 4 mois pour les cadres (renouvelable une fois si prévu par la convention collective).",
    say: "La période d'essai dure deux à quatre mois selon le statut et permet à l'employeur comme au salarié de valider l'adéquation au poste."
  },
  {
    q: "Quel est le sigle français d'une société de conseil et de services informatiques qui délègue des techniciens ou ingénieurs en mission chez des clients ?",
    ex: "ESN signifie Entreprise de Services du Numérique (anciennement appelée SSII).",
    say: "Une ESN, pour Entreprise de Services du Numérique, est une société informatique qui réalise des prestations ou délègue des consultants chez ses clients."
  },
  {
    q: "Quel terme français désigne une permanence en dehors des heures ouvrées pour intervenir en cas d'incident critique (on-call) ?",
    ex: "Question fréquente en entretien d'exploitation : « Êtes-vous prêt à faire des astreintes ? » (souvent compensées financièrement ou en repos).",
    say: "L'astreinte correspond à une permanence en dehors des horaires ouvrés pour intervenir rapidement en cas d'incident critique."
  },
  {
    q: "Quel est le terme français officiel correspondant à « backup » (copie de sécurité des données) ?",
    ex: "On parle de sauvegarde, de restauration (recovery) et de sauvegarde hors ligne ou immuable (offline / immutable backup).",
    say: "En français professionnel, on parle de sauvegarde, de sauvegarde immuable hors ligne et de tests réguliers de restauration."
  },
  {
    q: "Quel est le terme français officiel correspondant à « firewall » (équipement de filtrage réseau) ?",
    ex: "Pare-feu est le terme officiel (firewall est aussi courant à l'oral). On associe souvent « règles de filtrage » et « matrice de flux ».",
    say: "Un pare-feu contrôle le trafic réseau grâce à des règles de filtrage définies à partir d'une matrice de flux."
  },
  {
    q: "Quel est le terme français officiel correspondant à un « switch » réseau ?",
    ex: "Commutateur est le terme officiel (switch à l'oral), à côté de routeur et borne Wi-Fi (point d'accès).",
    say: "Le commutateur, ou switch, relie les équipements sur le réseau local et permet de segmenter le trafic avec des VLAN."
  },
  {
    q: "Comment appelle-t-on en français la « default gateway » (routeur de sortie d'un sous-réseau) ? (passerelle …)",
    ex: "Passerelle par défaut (default gateway), masque de sous-réseau (subnet mask) et adresse IP sont les trois champs de base de la configuration réseau.",
    say: "La passerelle par défaut est l'adresse du routeur vers lequel un poste envoie tout le trafic destiné à l'extérieur de son sous-réseau."
  },
  {
    q: "Quel est le terme français officiel recommandé par l'ANSSI pour un logiciel malveillant qui chiffre les fichiers et réclame une rançon ?",
    ex: "Rançongiciel est le terme officiel de l'ANSSI (à l'oral on entend aussi ransomware). Vocabulaire associé : chiffrement, rançon, sauvegardes hors ligne.",
    say: "Un rançongiciel est un logiciel malveillant qui chiffre les données de l'entreprise pour exiger une rançon, que l'ANSSI recommande de ne jamais payer."
  },
  {
    q: "Quel est le terme français officiel recommandé par l'ANSSI pour une attaque par e-mail trompeur visant à voler des identifiants ?",
    ex: "Hameçonnage est le terme officiel (phishing est très répandu à l'oral). On parle aussi d'hameçonnage ciblé pour le spear phishing.",
    say: "L'hameçonnage, ou phishing, consiste à piéger un utilisateur par un message frauduleux pour lui dérober ses identifiants ou lui faire exécuter un malware."
  },
  {
    q: "Quel est le terme français officiel correspondant au « hardening » (réduction de la surface d'attaque d'un poste ou d'un serveur) ?",
    ex: "On parle de durcissement des postes, des serveurs ou d'Active Directory, en s'appuyant sur les guides de durcissement de l'ANSSI ou du CIS.",
    say: "Le durcissement consiste à réduire la surface d'attaque d'un poste, d'un serveur ou d'un Active Directory selon les guides de l'ANSSI."
  },
  {
    q: "Quel est le terme français officiel correspondant à un « patch » logiciel ou de sécurité ?",
    ex: "On parle de correctif de sécurité, de gestion des correctifs (patch management) et d'appliquer un correctif ; mise à jour désigne une actualisation plus générale.",
    say: "La gestion des correctifs consiste à tester puis déployer rapidement les correctifs de sécurité sur les postes et serveurs."
  },
  {
    q: "Quel terme français désigne couramment le « monitoring » d'infrastructure (Zabbix, Centreon, Nagios, PRTG) ?",
    ex: "En entreprise en France, on parle d'outil de supervision (Centreon, Zabbix, Nagios, PRTG) pour surveiller la disponibilité, les métriques et les alertes.",
    say: "La supervision permet de surveiller en continu l'état des serveurs, du réseau et des services avec des outils comme Centreon, Zabbix ou Nagios."
  },
  {
    q: "« Quelle est la règle 3-2-1 en matière de sauvegarde ? »",
    c: "Trois copies des données, sur deux supports différents, dont une copie hors site",
    w: [
      "Trois serveurs, deux sites géographiques, un seul administrateur",
      "Trois sauvegardes par jour, deux par semaine, une par mois",
      "Trois mots de passe, deux facteurs d'authentification, un seul compte"
    ],
    ex: "Aujourd'hui on la complète en 3-2-1-1-0 : une copie hors ligne ou immuable (contre les rançongiciels) et zéro erreur vérifiée par des tests de restauration.",
    say: "La règle 3-2-1 impose trois copies des données sur deux supports différents, dont une hors site, complétée aujourd'hui par une copie immuable hors ligne et des tests réguliers de restauration."
  },
  {
    q: "À quel indicateur correspond la « perte de données maximale acceptable » (PDMA) ?",
    c: "RPO (Recovery Point Objective)",
    w: [
      "RTO (Recovery Time Objective)",
      "MTTR (Mean Time To Repair)",
      "SLA (Service Level Agreement)"
    ],
    ex: "Le RPO (PDMA) fixe la quantité maximale de données qu'on accepte de perdre, donc la fréquence des sauvegardes. Le RTO (DMIA — durée maximale d'interruption admissible) fixe le temps maximal pour remettre le service en ligne.",
    say: "Le RPO correspond à la perte de données maximale acceptable et détermine la fréquence des sauvegardes, tandis que le RTO correspond à la durée maximale d'interruption admissible."
  },
  {
    q: "« Calculez l'adresse de réseau et l'adresse de diffusion de 10.10.10.77/26. »",
    c: "Réseau 10.10.10.64, broadcast 10.10.10.127",
    w: [
      "Réseau 10.10.10.0, broadcast 10.10.10.255",
      "Réseau 10.10.10.76, broadcast 10.10.10.79",
      "Réseau 10.10.10.64, broadcast 10.10.10.95"
    ],
    ex: "Avec un masque /26, le pas est de 64 (.0, .64, .128, .192). L'adresse .77 appartient au bloc .64–.127 : adresse de réseau 10.10.10.64, adresse de diffusion (broadcast) 10.10.10.127, hôtes utilisables de .65 à .126.",
    say: "En slash 26 le pas est de soixante-quatre : 10.10.10.77 appartient donc au réseau 10.10.10.64 avec l'adresse de diffusion 10.10.10.127 et des hôtes utilisables de 65 à 126."
  },
  {
    q: "Quelles sont les bonnes questions à poser au recruteur ou au manager en fin d'entretien ? (plusieurs réponses)",
    c: [
      "À quoi ressemble une journée type ?",
      "Quels sont les projets prioritaires ?",
      "Quels outils de supervision utilisez-vous ?",
      "Quelles sont les prochaines étapes ?"
    ],
    w: [
      "Combien de jours de congé ai-je dès le premier jour ?",
      "Est-ce que je peux partir plus tôt le vendredi ?"
    ],
    ex: "Poser des questions sur le poste, les outils, les projets et la suite du processus montre votre motivation. Les congés et avantages précis se discutent plutôt à l'étape RH ou lors de l'offre.",
    say: "En fin d'entretien, je pose des questions concrètes sur une journée type, les projets prioritaires de l'équipe, les outils de supervision utilisés et les prochaines étapes du recrutement."
  },
  {
    q: "« Que se passe-t-il quand on tape une URL dans le navigateur ? »",
    ans: "Le navigateur résout le nom avec le DNS. Le poste fait une requête ARP pour la passerelle si le serveur est hors du réseau local. Il ouvre une connexion TCP sur le port 443 avec la poignée de main en trois temps. Puis vient la négociation TLS, avec la vérification du certificat. Ensuite le navigateur envoie la requête HTTP, le serveur répond et la page s'affiche.",
    say: "Le navigateur résout le nom via DNS, obtient la MAC de la passerelle par ARP si besoin, établit la connexion TCP 443 avec le handshake en trois temps, négocie TLS en vérifiant le certificat, puis envoie la requête HTTP."
  },
  {
    q: "« Comment sécuriser un Active Directory ? »",
    ans: "J'applique le modèle en tiers avec des comptes d'administration séparés, et le moins possible de membres dans les groupes sensibles comme Admins du domaine. Je déploie LAPS pour les mots de passe administrateur locaux et la MFA pour les accès sensibles. Je désactive les protocoles anciens comme NTLMv1 et SMBv1. J'audite régulièrement avec PingCastle ou ORADAD, et je surveille les journaux, par exemple les ajouts aux groupes sensibles.",
    say: "Pour sécuriser un Active Directory, j'applique le modèle en tiers avec des comptes dédiés, je réduis les groupes sensibles, je déploie LAPS et la MFA, je désactive NTLMv1 et SMBv1, et j'audite régulièrement avec PingCastle ou ORADAD."
  },
  {
    q: "« Que faites-vous face à un rançongiciel ? »",
    ans: "D'abord j'isole les machines et les segments touchés du réseau, sans les éteindre, pour garder la mémoire. Je protège et vérifie les sauvegardes. J'alerte selon la procédure : responsable, RSSI, prestataire de réponse à incident, et le DPO pour une éventuelle notification à la CNIL sous 72 heures. Je tiens une main courante. Ensuite viennent l'investigation, l'éradication, et la restauration depuis des sauvegardes saines. On ne paie pas la rançon, comme le recommande l'ANSSI. Enfin, je fais un retour d'expérience.",
    say: "Face à un rançongiciel, j'isole les postes du réseau sans les éteindre, je sécurise les sauvegardes, j'alerte le responsable, le RSSI et le DPO pour la CNIL sous 72 heures, je tiens une main courante, puis on investigue, on restaure sur base saine sans payer la rançon et on fait un retour d'expérience."
  },
  {
    q: "« Expliquez la différence entre TCP et UDP. »",
    ans: "TCP est orienté connexion : il établit une session avec la poignée de main en trois temps, numérote les segments, accuse réception et retransmet en cas de perte. Il est fiable mais plus lourd, pour le web, la messagerie ou SSH. UDP est sans connexion et sans garantie de livraison, donc plus léger et plus rapide, pour le DNS, la voix sur IP ou le streaming.",
    say: "TCP est orienté connexion, fiable grâce à la poignée de main en trois temps, aux accusés de réception et aux retransmissions, alors qu'UDP est sans connexion, plus léger et rapide pour le DNS, la VoIP ou le streaming."
  },
  {
    q: "« Présentez votre stage chez Env. » (méthode STAR, 90 secondes)",
    ans: "Chez Env, les PC industriels livrés aux clients tournaient avec un opérateur administrateur, alors que les clients soumis à NIS2 demandent du matériel durci. Ma mission était de faire passer l'opérateur en compte standard sans casser les applications. J'ai mesuré l'existant avec un script qui vérifiait les droits sur chaque exécutable, j'ai corrigé les droits NTFS et les droits des services, j'ai travaillé avec le développeur sur les binaires, et j'ai rendu tout ça rejouable avec 19 scripts PowerShell. Résultat : on est passé de 616 exécutables modifiables par l'opérateur à zéro, 5 applications sur 5 fonctionnent sans droits administrateur, et un poste cloné se met en service en 17 minutes.",
    say: "Lors de mon stage, j'ai migré des PC industriels vers un compte opérateur standard pour répondre aux exigences NIS2 grâce à 19 scripts PowerShell : on est passé de 616 exécutables modifiables à zéro, cinq applications sur cinq fonctionnent sans droits administrateur et un poste cloné démarre en dix-sept minutes."
  },
  {
    q: "Dans Microsoft 365, quel est le terme français pour une « shared mailbox » (ex. support@entreprise.fr) ? (boîte aux lettres …)",
    ex: "Une boîte aux lettres partagée est gratuite sans licence jusqu'à 50 Go. Ses délégations principales sont Accès total (Full Access) et Envoyer en tant que (Send As).",
    say: "Une boîte aux lettres partagée dans Microsoft 365 est gratuite jusqu'à cinquante gigaoctets et s'administre avec les droits Accès total et Envoyer en tant que."
  },
  {
    q: "Comment appelle-t-on en français la fonctionnalité « Conditional Access » d'Entra ID (moteur Zero Trust) ?",
    ex: "L'accès conditionnel est le moteur de politiques Zero Trust dans Entra ID (nécessite Entra ID P1 ou Microsoft 365 Business Premium).",
    say: "L'accès conditionnel est le moteur Zero Trust d'Entra ID qui décide d'autoriser, d'exiger la MFA ou de bloquer une connexion selon le contexte."
  },
  {
    q: "Comment appelle-t-on en français le déplacement d'une machine virtuelle en cours d'exécution sans interruption de service (vMotion / Live Migration) ? (migration …)",
    ex: "La migration à chaud déplace une VM allumée d'un hôte à un autre sans coupure ; le basculement (failover) désigne la reprise automatique en cas de panne.",
    say: "La migration à chaud, comme vMotion ou Live Migration, déplace une machine virtuelle allumée d'un hôte à un autre sans aucune interruption de service."
  },
  {
    q: "« Expliquez la différence entre Active Directory sur site et Entra ID, et comment sécuriser Microsoft 365. »",
    ans: "L'Active Directory sur site gère les postes et serveurs internes avec Kerberos, LDAP, des OU et des GPO. Entra ID est l'annuaire cloud pour les applications SaaS, basé sur OAuth 2.0, OpenID Connect et SAML, sans GPO : on utilise des groupes, Intune et l'accès conditionnel. En hybride, Entra Connect synchronise les comptes, idéalement en mode PHS. Pour sécuriser Microsoft 365 : MFA pour tous et FIDO2 pour les administrateurs, blocage de l'authentification héritée, politiques d'accès conditionnel avec deux comptes break-glass exclus, limitation des administrateurs globaux, interdiction du transfert automatique externe et suivi des journaux.",
    say: "Active Directory sur site repose sur Kerberos, LDAP et les GPO, tandis qu'Entra ID est l'annuaire cloud basé sur OAuth, OpenID Connect et SAML avec Intune et l'accès conditionnel. Pour sécuriser Microsoft 365, j'impose la MFA, je bloque l'authentification héritée, je limite les administrateurs globaux et je garde deux comptes de secours break-glass."
  },
  {
    q: "« Qu'est-ce que VMware vSphere (ESXi, vCenter, vMotion, HA, DRS) et pourquoi un snapshot n'est pas une sauvegarde ? »",
    ans: "ESXi est l'hyperviseur de type 1 installé sur le serveur physique, et vCenter est la console centrale qui gère le cluster. Les disques sont sur un datastore partagé et le réseau passe par des vSwitch avec des VLAN. vMotion migre une VM à chaud sans coupure, HA redémarre les VM sur un autre hôte en cas de panne, et DRS équilibre la charge automatiquement. Un snapshot n'est pas une sauvegarde car il dépend du disque d'origine sur le même stockage et dégrade les performances s'il reste longtemps. Enfin, on isole les interfaces ESXi et vCenter dans un VLAN d'administration dédié.",
    say: "Dans VMware vSphere, ESXi est l'hyperviseur de type 1, vCenter pilote le cluster, vMotion migre à chaud, HA redémarre après une panne et DRS équilibre la charge. Un snapshot n'est jamais une sauvegarde car il dépend du disque d'origine sur le même stockage."
  }
];

/* Модуль 30 (15 карточек): CV, expériences (ENVEA, INTEK, LDS) et questions RH */
globalThis.TFR[30] = [
  {
    q: "« Présentez-vous. » (1 minute)",
    ans: "Bonjour, je suis Georges Gulua, Administrateur Systèmes, Réseaux et Sécurité, diplômé du titre professionnel AIS de niveau bac+3. Je suis spécialisé dans l'administration Windows et Linux, les réseaux, le cloud AWS et le durcissement d'infrastructures. Lors de mon stage chez ENVEA à Bidart, j'ai mené la sécurisation de PC industriels Windows 11 IoT dans le cadre d'exigences clients liées à NIS2 : passage en compte standard sans casser les applications, automatisation par 19 scripts PowerShell rejouables et image de référence déployable en 17 minutes, en plus de la supervision sur AWS. Auparavant, j'ai exercé en support technique chez un fournisseur d'accès à Internet et un an comme développeur backend Python : c'est un vrai atout pour diagnostiquer vite et automatiser. Aujourd'hui, je suis disponible immédiatement pour rejoindre une équipe systèmes et réseaux et apporter de la rigueur en exploitation, sécurité et automatisation.",
    say: "Bonjour, je suis Georges Gulua, Administrateur Systèmes, Réseaux et Sécurité diplômé du titre professionnel AIS. Lors de mon stage chez ENVEA, j'ai durci des PC industriels Windows 11 IoT face à NIS2 avec 19 scripts PowerShell et une image déployable en 17 minutes, et je suis aujourd'hui disponible immédiatement pour rejoindre une équipe systèmes et réseaux."
  },
  {
    q: "« Il y a un trou entre 2019 et 2022 sur votre CV, et 2024–2025. Qu'avez-vous fait ? »",
    ans: "De 2019 à 2023, j'ai fait des études supérieures jusqu'au bachelor dans un domaine hors informatique, c'est pour ça que je ne l'ai pas mis sur le CV, puis je suis revenu à l'informatique chez INTEK. En 2024 et 2025, je me suis installé en France, j'ai appris le français de façon intensive et j'ai travaillé pour subvenir à mes besoins avant d'entrer en formation AIS.",
    say: "De 2019 à 2023, j'ai validé un bachelor hors informatique avant de revenir en IT chez INTEK, puis en 2024 et 2025 je me suis installé en France, j'ai appris le français de façon intensive et travaillé avant ma formation AIS."
  },
  {
    q: "« Vous écrivez certifié RNCP niveau 6 : avez-vous obtenu vos diplômes ? »",
    ans: "Oui, j'ai obtenu la double certification de niveau 6, équivalent bac+3 : la certification OpenClassrooms Administrateur systèmes, réseaux et cybersécurité en juin 2026, et le titre professionnel d'Administrateur d'Infrastructures Sécurisées au GRETA-CFA Aquitaine, soutenu en novembre et obtenu en décembre 2026.",
    say: "Oui, j'ai obtenu la double certification de niveau 6 équivalent bac plus trois : la certification OpenClassrooms en juin 2026 et le titre professionnel AIS au GRETA-CFA Aquitaine en décembre 2026."
  },
  {
    q: "« Pourquoi être passé du développement Python à l'administration systèmes ? »",
    ans: "En développement, je voyais le code, mais je voulais comprendre aussi ce qui le fait tourner : les serveurs, le réseau, les droits et la sécurité. Mon premier métier était déjà le support et la maintenance. Mon expérience de développeur m'aide beaucoup : chez ENVEA, c'est en lisant le code et le manifeste que j'ai trouvé pourquoi l'application exigeait les droits administrateur.",
    say: "J'ai voulu passer du code à l'infrastructure qui le fait tourner : serveurs, réseau et sécurité. Mon passé de développeur reste un vrai atout, notamment chez ENVEA où la lecture du code a permis de résoudre le blocage de privilèges."
  },
  {
    q: "« Pourquoi ENVEA ne vous a pas embauché après le stage ? »",
    ans: "Il n'y avait pas de poste ouvert à la fin de mon stage pour des raisons de budget. Mon tuteur a été satisfait de mon travail, je peux vous transmettre son attestation, et il m'a proposé de reprendre contact début 2027.",
    say: "Il n'y avait pas de poste ouvert à la fin de mon stage pour des raisons budgétaires, mais mon tuteur a été très satisfait de mon travail, m'a remis une attestation et m'a proposé de reprendre contact début 2027."
  },
  {
    q: "Quelles prétentions salariales et quelle formulation sur la mobilité sont adaptées pour vos entretiens en France ?",
    c: "Fourchette de 31 à 38 k€ brut annuel ; disponible immédiatement ; point de chute à Paris ; permis B en cours d'obtention",
    w: [
      "Annoncer un montant en net mensuel et promettre une voiture dès demain",
      "Répondre « peu importe le salaire, prenez-moi où vous voulez »",
      "Demander 55 k€ brut annuel pour un premier poste junior"
    ],
    ex: "En France, on discute toujours en brut annuel (le net représente environ 78 % pour un non-cadre). Présentez votre fourchette et votre disponibilité calmement et avec assurance.",
    say: "Mes prétentions se situent entre trente-et-un et trente-huit mille euros brut annuel, je suis disponible immédiatement avec un point de chute en région parisienne, et mon permis B est en cours."
  },
  {
    q: "Quels chiffres clés de votre stage chez ENVEA devez-vous connaître par cœur pour vos entretiens ?",
    c: "616 → 0 exécutables modifiables, 5 applications sur 5 sans droits admin, 20 tests sur 20 validés, 19 scripts PowerShell, 17 minutes de clonage, 5 instances EC2 sur 7 sans sauvegarde valide",
    w: [
      "100 → 0 fichiers, 3 applications, 5 scripts, 1 heure de clonage",
      "500 fichiers, 10 scripts Bash, 2 instances EC2 sur 10",
      "Les chiffres n'ont pas d'importance en entretien, mieux vaut rester général"
    ],
    ex: "Des indicateurs précis issus de votre expérience réelle font toute la différence face aux autres candidats juniors AIS.",
    say: "Chez ENVEA, nous sommes passés de 616 exécutables modifiables à zéro, cinq applications sur cinq tournent sans droits admin, vingt tests sur vingt validés, dix-neuf scripts PowerShell, dix-sept minutes de déploiement et cinq serveurs EC2 sur sept signalés sans sauvegarde valide."
  },
  {
    q: "« Chez ENVEA, comment avez-vous trouvé la vraie cause du blocage en compte standard ? »",
    ans: "L'explication admise était qu'il manquait un privilège Windows. Je l'ai testée sur machine réelle et le test l'a réfutée. En analysant avec Process Monitor et en lisant les manifestes et le code, j'ai trouvé deux vraies causes : le manifeste d'une console exigeait requireAdministrator, et une bibliothèque ouvrait le gestionnaire de services avec tous les droits. Le développeur a corrigé, livré les binaires, et j'ai validé la recette : vingt tests sur vingt réussis.",
    say: "J'ai réfuté l'hypothèse initiale sur machine réelle, puis identifié via Process Monitor, les manifestes et le code deux vraies causes : un manifeste exigeant requireAdministrator et une bibliothèque ouvrant le gestionnaire de services avec tous les droits, ce qui a permis de valider vingt tests sur vingt après correction."
  },
  {
    q: "« Parlez-moi de vos 19 scripts PowerShell et de l'image de référence chez ENVEA. »",
    ans: "J'ai automatisé toute la sécurisation par dix-neuf scripts PowerShell rejouables, idempotents, qui configurent les comptes, les ACL NTFS sur les exécutables, le pare-feu et l'accès RDP, avec un mode simulation, un rapport de conformité et des tests automatisés. On est passé de 616 exécutables modifiables par l'opérateur à zéro. Ensuite, j'ai préparé une image de référence avec sysprep et Clonezilla : un poste cloné est en service en dix-sept minutes. J'ai aussi mis à niveau trois postes et rédigé trois guides : client, interne et technicien.",
    say: "J'ai conçu dix-neuf scripts PowerShell idempotents avec mode simulation, rapport de conformité et tests pour verrouiller les ACL NTFS, le pare-feu et RDP, puis créé une image de référence Sysprep et Clonezilla déployable en dix-sept minutes avec trois guides documentaires."
  },
  {
    q: "« Racontez une erreur que vous avez faite chez ENVEA et ce que vous en avez appris. »",
    ans: "Un de mes scripts PowerShell vérifiait les règles du pare-feu pour le Bureau à distance et affichait toujours déjà actif même quand la règle était désactivée. La propriété Enabled était une énumération et non un booléen, donc le test était toujours vrai. Je l'ai découvert en testant le vrai résultat après un redémarrage : le port 3389 était fermé. J'ai corrigé la comparaison, cherché la même erreur ailleurs et trouvé quatre autres endroits. Depuis, je teste toujours les deux cas : activé et désactivé.",
    say: "Un script PowerShell traitait la propriété Enabled du pare-feu comme un booléen alors que c'était une énumération, ce qui faussait la vérification du port 3389. Je l'ai corrigé à cinq endroits et depuis je teste toujours les deux états, activé et désactivé."
  },
  {
    q: "« Qu'avez-vous fait sur AWS et sur le serveur Windows Server 2022 chez ENVEA ? »",
    ans: "Ma mission initiale sur AWS était la supervision : j'ai inventorié dix-sept régions et analysé quatre-vingt-dix jours de métriques CloudWatch sur sept serveurs EC2, puis proposé des alertes pour moins de quatre dollars par mois. Hors cahier des charges, j'ai détecté et signalé que cinq serveurs sur sept n'avaient pas de sauvegarde valide. En parallèle, j'ai monté un banc de migration vers Windows Server 2022 avec Oracle 19c pour un client du secteur de l'énergie.",
    say: "Sur AWS, j'ai analysé quatre-vingt-dix jours de métriques CloudWatch sur sept serveurs EC2, proposé des alertes à moins de quatre dollars par mois et signalé que cinq serveurs sur sept manquaient de sauvegarde valide, tout en montant un banc de migration Windows Server 2022 avec Oracle 19c."
  },
  {
    q: "« Que faisiez-vous chez INTEK et chez LDS ? »",
    ans: "Chez INTEK en 2023, j'étais développeur backend Python dans une équipe de dix personnes en méthode Agile, en partie à distance : refonte de code existant, ajout de fonctionnalités API REST et SQL, Git et revues de code. Auparavant, en 2018–2019 chez LDS, un fournisseur d'accès à Internet, j'étais technicien support et maintenance : diagnostic de pannes matérielles, logicielles et réseau, configuration d'équipements d'accès Internet et maintenance de postes.",
    say: "Chez INTEK, j'étais développeur backend Python en méthode Agile sur des API REST, SQL et Git. Auparavant chez LDS, un fournisseur d'accès à Internet, j'assurais le support technique, le diagnostic matériel et réseau ainsi que la maintenance de postes."
  },
  {
    q: "« Présentez vos projets de formation (Audit AD, VPN Stormshield, AWS). »",
    ans: "En projet de formation, j'ai réalisé trois projets principaux. D'abord, un audit de sécurité Active Directory sous Windows Server 2022 selon les recommandations ANSSI, avec BloodHound et nmap : neuf non-conformités dont quatre critiques, et un plan de remédiation présenté en soutenance. Ensuite, l'interconnexion de deux sites par VPN IPsec à certificats X.509 derrière des pare-feu Stormshield SNS, avec RODC, GPO et VPN SSL à double authentification. Enfin, une architecture AWS haute disponibilité pour Django et PostgreSQL avec VPC, Auto Scaling, ALB, RDS Multi-AZ et ElastiCache.",
    say: "En formation, j'ai mené un audit Active Directory ANSSI avec BloodHound et nmap, interconnecté deux sites par VPN IPsec à certificats sur Stormshield SNS avec RODC et VPN SSL MFA, et conçu une architecture AWS haute disponibilité avec ALB, Auto Scaling, RDS Multi-AZ et ElastiCache."
  },
  {
    q: "« Microsoft 365 et Entra ID sur votre CV : quel est votre niveau ? »",
    ans: "Je maîtrise les concepts d'administration et de sécurité : gestion des comptes, licences, boîtes aux lettres partagées, groupes, MFA, accès conditionnel, synchronisation hybride avec Active Directory via Entra Connect et les bases d'Intune. Je n'ai pas encore administré un gros tenant en production, mais je connais bien Active Directory et l'écosystème Microsoft, donc je monte vite en autonomie sur M365.",
    say: "Je maîtrise l'administration et la sécurité de Microsoft 365 et Entra ID : comptes, licences, boîtes partagées, MFA, accès conditionnel, Entra Connect et bases d'Intune. Même sans avoir encore géré un gros tenant en production, mon socle Active Directory me permet de monter très vite en autonomie."
  },
  {
    q: "« VMware et Hyper-V sur votre CV : qu'avez-vous pratiqué concrètement ? »",
    ans: "J'ai pratiqué la virtualisation en environnement de formation et en labo : création de machines virtuelles, réseaux virtuels, snapshots et sauvegardes avec Veeam. Je maîtrise les concepts de production sur VMware vSphere — ESXi, vCenter, datastore, vSwitch, vMotion, HA et DRS — ainsi que sur Hyper-V avec les commutateurs virtuels, les disques VHDX, les Checkpoints et Live Migration, et je monte vite sur un cluster en entreprise.",
    say: "J'ai pratiqué la virtualisation en formation et en labo avec création de VM, réseaux virtuels, snapshots et Veeam, et je maîtrise les concepts de production sur VMware vSphere et Hyper-V pour être rapidement opérationnel sur un cluster."
  }
];
