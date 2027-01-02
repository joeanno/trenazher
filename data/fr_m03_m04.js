/* Французская версия карточек Модуля 3 (42 карточки) и Модуля 4 (30 карточек).
   Индексы строго соответствуют порядку карточек в data/m03.js и data/m04.js (ID карточек SM-2 не меняются). */
globalThis.TFR = globalThis.TFR || {};

/* Модуль 3 (0..41): Transport et services — TCP/UDP, ports, DNS, DHCP, HTTP/TLS, messagerie, SSH, SNMP, NTP, LDAP, Kerberos, RADIUS */
globalThis.TFR[3] = [
  {
    q: "Quelle est la principale différence entre TCP et UDP ?",
    c: "TCP établit une connexion et garantit la livraison et l'ordre des paquets ; UDP envoie simplement des datagrammes sans connexion",
    w: [
      "UDP chiffre les données, contrairement à TCP",
      "TCP fonctionne en couche 3 et UDP en couche 4",
      "UDP est toujours à la fois plus rapide et plus fiable"
    ],
    ex: "TCP gère le handshake, les acquittements (ACK), les retransmissions et la fenêtre de contrôle. UDP a un en-tête léger de 8 octets sans garantie : DNS, DHCP, VoIP, NTP.",
    say: "TCP est orienté connexion et garantit la livraison ordonnée des paquets avec acquittements, tandis qu'UDP envoie directement des datagrammes sans connexion pour des flux légers comme DNS, DHCP ou la VoIP."
  },
  {
    q: "Remettez dans l'ordre les étapes de la poignée de main en trois temps TCP (three-way handshake).",
    items: [
      "Client → SYN",
      "Serveur → SYN+ACK",
      "Client → ACK",
      "Connexion ESTABLISHED"
    ],
    ex: "Un scan SYN avec nmap envoie uniquement le SYN initial et referme sans terminer le handshake.",
    say: "La poignée de main TCP se déroule en trois temps : le client envoie SYN, le serveur répond SYN-ACK, le client confirme avec ACK, puis la connexion passe en état établi."
  },
  {
    q: "Que signifie une réponse TCP RST suite à un paquet SYN ?",
    c: "Le port est fermé : l'hôte est joignable, mais aucun service n'écoute sur ce port",
    w: [
      "Le port est ouvert",
      "Le paquet a été bloqué par un pare-feu",
      "La connexion TCP est établie"
    ],
    ex: "Une absence totale de réponse indique plutôt un port filtré (dropped par un pare-feu), alors qu'un RST prouve que l'hôte répond mais que le port est fermé.",
    say: "Un paquet RST en réponse à un SYN signifie que l'hôte est joignable mais que le port est fermé, tandis qu'une absence de réponse indique généralement un filtrage par pare-feu."
  },
  {
    q: "Comment se protège-t-on contre une attaque par SYN flood ?",
    c: "Activer les SYN cookies, limiter les connexions semi-ouvertes et filtrer en amont sur le pare-feu ou chez l'opérateur",
    w: [
      "Désactiver totalement le protocole TCP",
      "Basculer tous les services critiques sur UDP",
      "Augmenter la taille du MTU"
    ],
    ex: "Le SYN flood sature la table des connexions semi-ouvertes (SYN_RECV). Les SYN cookies évitent de réserver de la mémoire tant que le client n'a pas renvoyé le ACK final.",
    say: "Pour contrer un SYN flood qui sature les connexions semi-ouvertes, on active les SYN cookies, on limite le taux de SYN et on filtre sur le pare-feu ou chez l'opérateur."
  },
  {
    q: "Quel est le port standard du protocole SSH ?",
    ex: "TCP 22 est utilisé par SSH, ainsi que SFTP et SCP qui transitent dans le tunnel SSH. À ne pas confondre avec FTPS (FTP sur TLS, ports 21 et 990). Changer le port réduit le bruit dans les logs, mais la vraie sécurité repose sur les clés SSH et la désactivation du login root.",
    say: "SSH utilise le port TCP 22, tout comme SFTP et SCP ; pour le sécuriser réellement, on privilégie l'authentification par clé et on interdit la connexion directe en root."
  },
  {
    q: "Quel est le port standard du protocole DNS ?",
    ex: "UDP 53 pour les requêtes classiques de résolution, et TCP 53 pour les réponses volumineuses (DNSSEC, gros enregistrements) et les transferts de zone (AXFR/IXFR).",
    say: "Le protocole DNS utilise le port 53 : en UDP pour les requêtes courantes, et en TCP pour les réponses volumineuses et les transferts de zone."
  },
  {
    q: "Quels sont les ports utilisés par DHCP (serveur et client) ?",
    a: ["67/68", "67 68", "67 et 68", "udp 67/68"],
    ex: "Le serveur écoute sur UDP 67 et le client sur UDP 68. L'échange suit le cycle DORA (Discover, Offer, Request, Ack). Comme Discover est un broadcast, un relais DHCP (`ip helper-address`) est nécessaire entre VLAN.",
    say: "DHCP utilise les ports UDP 67 côté serveur et 68 côté client ; comme la requête Discover est envoyée en broadcast, un relais DHCP est requis entre VLAN."
  },
  {
    q: "Quel est le port standard du protocole HTTPS ?",
    ex: "HTTPS utilise TCP 443 (HTTP sur TLS), contre TCP 80 pour HTTP en clair. HTTP/3 fonctionne sur QUIC en UDP 443 ; certains pare-feu avec inspection bloquent UDP 443 pour forcer la bascule en TCP.",
    say: "HTTPS fonctionne sur le port TCP 443 grâce à TLS, tandis qu'HTTP en clair utilise le port 80 ; la version HTTP 3 s'appuie quant à elle sur QUIC en UDP 443."
  },
  {
    q: "Quel est le port standard du protocole RDP (Bureau à distance) ?",
    ex: "TCP 3389 (et optionnellement UDP 3389). RDP ne doit jamais être exposé directement sur Internet : accès uniquement via VPN ou passerelle RD Gateway, avec NLA et MFA.",
    say: "Le protocole RDP utilise le port TCP 3389 ; il ne faut jamais l'exposer directement sur Internet, mais passer par un VPN ou une passerelle sécurisée avec NLA et MFA."
  },
  {
    q: "Quel est le port standard du protocole SMB (partage de fichiers Windows) ?",
    ex: "TCP 445. Bonne pratique de durcissement : désactiver totalement SMBv1 (vulnérable à EternalBlue/WannaCry) et activer la signature SMB (SMB signing) pour bloquer le relais NTLM.",
    say: "Le partage de fichiers SMB utilise le port TCP 445 ; en sécurité, on désactive impérativement SMBv1 et on active la signature SMB pour contrer le relais NTLM."
  },
  {
    q: "Quels sont les ports de LDAP et LDAPS ? (séparés par /)",
    a: ["389/636", "389 636", "389 et 636"],
    ex: "LDAP en clair utilise TCP/UDP 389 et LDAPS (LDAP sur TLS) utilise TCP 636. Pour le Global Catalog Active Directory : 3268 (clair) et 3269 (TLS).",
    say: "LDAP utilise le port 389 en clair et LDAPS le port TCP 636 chiffré par TLS ; le Global Catalog Active Directory utilise les ports 3268 et 3269."
  },
  {
    q: "Quel est le port standard du protocole Kerberos ?",
    ex: "TCP et UDP 88 : le KDC sur les contrôleurs de domaine délivre les tickets TGT et TGS. Pour joindre un domaine AD, un poste a aussi besoin de DNS (53), LDAP (389), SMB (445) et RPC (135 + ports dynamiques).",
    say: "Kerberos fonctionne sur le port 88 en TCP et UDP pour que le contrôleur de domaine délivre les tickets TGT et TGS aux postes du domaine Active Directory."
  },
  {
    q: "Quels sont les ports SNMP (requêtes d'interrogation et traps) ?",
    a: ["161/162", "161 162", "161 et 162"],
    ex: "UDP 161 sert aux requêtes du serveur de supervision vers l'agent SNMP (polling), et UDP 162 sert aux alertes spontanées (traps) envoyées par les équipements vers le superviseur.",
    say: "SNMP utilise le port UDP 161 pour les requêtes de supervision vers les équipements, et le port UDP 162 pour les traps envoyés spontanément au serveur de supervision."
  },
  {
    q: "Quel est le port standard du protocole NTP (synchronisation horaire) ?",
    ex: "UDP 123. Une synchronisation horaire fiable est indispensable pour la corrélation des logs et pour Kerberos, qui refuse l'authentification au-delà de 5 minutes de décalage.",
    say: "NTP utilise le port UDP 123 ; la synchronisation horaire est essentielle pour la corrélation des journaux et pour Kerberos, qui tolère cinq minutes d'écart maximum."
  },
  {
    q: "Quel est le port standard de Syslog (en clair) ?",
    ex: "Syslog historique utilise UDP 514, sans garantie de livraison ni chiffrement. En production, on préfère TCP 514 ou Syslog chiffré sur TLS en TCP 6514, avec des horloges synchronisées par NTP.",
    say: "Syslog classique utilise le port UDP 514 sans chiffrement ni acquittement ; en production, on préfère TCP 514 ou Syslog chiffré sur TLS via le port TCP 6514."
  },
  {
    q: "Quels sont les ports RADIUS (authentification / accounting) ?",
    a: ["1812/1813", "1812 1813", "1812 et 1813"],
    ex: "RADIUS fonctionne en UDP : 1812 pour l'authentification et l'autorisation, 1813 pour la traçabilité (accounting). Les anciennes implémentations utilisaient 1645/1646. Il sous-tend 802.1X, le Wi-Fi d'entreprise et les VPN.",
    say: "RADIUS utilise les ports UDP 1812 pour l'authentification et 1813 pour la traçabilité ; il sert notamment au contrôle d'accès 802.1X, au Wi-Fi d'entreprise et aux VPN."
  },
  {
    q: "Quel port TCP utilise SMTP pour l'échange de courriels entre serveurs ?",
    ex: "TCP 25 est dédié au relais SMTP entre serveurs. Les clients de messagerie soumettent leurs e-mails sur le port 587 (submission avec STARTTLS) ou 465 (SMTPS).",
    say: "L'échange SMTP entre serveurs utilise le port TCP 25, tandis que les clients de messagerie envoient leurs courriels sur les ports 587 avec STARTTLS ou 465 en SMTPS."
  },
  {
    q: "Quels protocoles fonctionnent habituellement au-dessus d'UDP ? (plusieurs réponses)",
    c: [
      "Requêtes DNS",
      "DHCP",
      "NTP",
      "SNMP"
    ],
    w: [
      "SSH",
      "HTTPS (HTTP/1.1 et HTTP/2)",
      "LDAPS (636)",
      "SMB (445)"
    ],
    ex: "Les requêtes DNS (UDP 53 ; TCP pour grosses réponses et transferts de zone), DHCP (67/68), NTP (123) et SNMP (161/162) reposent sur des échanges brefs où un handshake TCP serait coûteux. HTTP/3 (QUIC) passe aussi par UDP.",
    say: "Les requêtes DNS, DHCP, NTP et SNMP fonctionnent habituellement en UDP car ce sont des échanges courts où l'ouverture d'une connexion TCP ajouterait une latence inutile."
  },
  {
    q: "Remettez dans l'ordre les quatre étapes de l'attribution d'adresse DHCP (DORA).",
    items: [
      "DISCOVER",
      "OFFER",
      "REQUEST",
      "ACK"
    ],
    ex: "Discover et Request sont envoyés en broadcast. Le renouvellement du bail intervient à T1 (50 % de la durée en unicast) puis T2 (87,5 % en broadcast).",
    say: "Le bail DHCP suit le cycle DORA : Discover, Offer, Request puis Ack, avec un renouvellement déclenché à cinquante pour cent du bail puis à quatre-vingt-sept virgule cinq pour cent."
  },
  {
    q: "Pourquoi des clients DHCP situés dans un autre VLAN ne reçoivent-ils pas d'adresse sans configuration sur la passerelle ?",
    c: "DHCP DISCOVER est un broadcast non relayé par les routeurs : il faut configurer un relais DHCP (ip helper-address) sur la passerelle",
    w: [
      "DHCP ne fonctionne que dans le VLAN 1",
      "Il suffit d'ouvrir le port TCP 67 sur le pare-feu",
      "DHCP est incompatible avec le routage OSPF"
    ],
    ex: "Le relais DHCP convertit le broadcast en requête unicast vers le serveur et renseigne le champ giaddr afin que le serveur choisisse la bonne étendue (scope).",
    say: "Comme le DHCP Discover est un broadcast bloqué par les routeurs, il faut configurer un relais DHCP avec ip helper-address sur la passerelle pour transmettre la demande en unicast."
  },
  {
    q: "Attaque par serveur DHCP pirate (rogue DHCP) : que fait l'attaquant et comment s'en protéger ?",
    c: "Il distribue sa propre passerelle et son propre DNS pour intercepter le trafic ; on s'en protège avec DHCP snooping sur les switchs",
    w: [
      "Il force le mot de passe du serveur DHCP ; on impose un mot de passe complexe",
      "Il chiffre les baux DHCP ; on déploie un tunnel IPsec",
      "Il sature le MTU ; on active les jumbo frames"
    ],
    ex: "Avec DHCP snooping, seuls les ports configurés comme trusted (uplinks vers le vrai serveur) peuvent émettre des OFFER/ACK. Il alimente aussi la table de liaisons utilisée par DAI et IP Source Guard.",
    say: "Un serveur DHCP pirate pousse une fausse passerelle ou un faux DNS pour intercepter le trafic ; on bloque cette attaque en activant DHCP snooping sur les commutateurs."
  },
  {
    q: "Quel numéro d'option DHCP distribue la passerelle par défaut (routeur) ?",
    ex: "Option 3 = passerelle par défaut (Router). À connaître aussi : 6 (serveurs DNS), 15 (nom de domaine), 66/67 (démarrage réseau PXE), 43 (contrôleur Wi-Fi).",
    say: "L'option DHCP numéro 3 distribue la passerelle par défaut, l'option 6 fournit les serveurs DNS, l'option 15 le nom de domaine et les options 66 et 67 servent au démarrage PXE."
  },
  {
    q: "Quel enregistrement DNS désigne les serveurs de messagerie d'un domaine ?",
    c: "MX",
    w: [
      "CNAME",
      "PTR",
      "SOA"
    ],
    ex: "Les enregistrements MX (Mail Exchanger) portent une valeur de priorité : plus le chiffre est bas, plus le serveur est prioritaire.",
    say: "L'enregistrement DNS MX désigne les serveurs de messagerie d'un domaine, avec un ordre de priorité où la valeur la plus basse est utilisée en premier."
  },
  {
    q: "Quel enregistrement DNS associe une adresse IP à un nom d'hôte (résolution inverse) ?",
    c: "PTR",
    w: [
      "A",
      "MX",
      "SRV"
    ],
    ex: "L'enregistrement PTR réside dans la zone de recherche inversée : `in-addr.arpa` pour IPv4 et `ip6.arpa` pour IPv6. Essentiel notamment pour la réputation antispam des serveurs mail.",
    say: "L'enregistrement PTR assure la résolution DNS inverse d'une adresse IP vers un nom de domaine, dans les zones in-addr.arpa en IPv4 et ip6.arpa en IPv6."
  },
  {
    q: "Grâce à quels enregistrements DNS les postes Windows localisent-ils les contrôleurs de domaine Active Directory ?",
    c: "Les enregistrements SRV (_ldap._tcp.dc._msdcs.domaine)",
    w: [
      "MX",
      "TXT",
      "CNAME"
    ],
    ex: "Active Directory dépend totalement du DNS : si les enregistrements SRV (LDAP, Kerberos) sont absents ou incorrects, l'ouverture de session et la jonction au domaine échouent.",
    say: "Les clients Windows localisent les contrôleurs de domaine grâce aux enregistrements DNS de type SRV, qui indiquent les services LDAP et Kerberos disponibles dans Active Directory."
  },
  {
    q: "Quels mécanismes protègent un domaine de messagerie contre l'usurpation d'expéditeur (spoofing) ? (plusieurs réponses)",
    c: [
      "SPF",
      "DKIM",
      "DMARC"
    ],
    w: [
      "DNSSEC",
      "STARTTLS",
      "SNMPv3"
    ],
    ex: "SPF liste les serveurs autorisés à émettre, DKIM signe cryptographiquement le message, et DMARC définit l'alignement, la politique (quarantine/reject) et les rapports. STARTTLS chiffre uniquement le transport.",
    say: "Pour protéger un domaine mail contre l'usurpation, on combine SPF qui liste les serveurs autorisés, DKIM qui signe les messages et DMARC qui impose la politique de rejet."
  },
  {
    q: "Pourquoi un transfert de zone AXFR laissé ouvert sur un serveur DNS est-il dangereux ?",
    c: "N'importe qui peut télécharger l'intégralité de la zone DNS et obtenir la cartographie interne du réseau",
    w: [
      "Le serveur DNS ne peut plus mettre les réponses en cache",
      "Cela désactive automatiquement DNSSEC",
      "Les postes clients basculent en adresse APIPA"
    ],
    ex: "Il faut restreindre les transferts de zone AXFR/IXFR aux seules adresses IP des serveurs DNS secondaires autorisés, idéalement authentifiés par clé TSIG.",
    say: "Un transfert de zone AXFR ouvert permet à un attaquant de récupérer tous les enregistrements DNS et de cartographier le réseau ; il faut le limiter aux serveurs secondaires avec TSIG."
  },
  {
    q: "Que se passe-t-il lorsque vous saisissez https://www.labcorp.fr dans un navigateur ? Remettez les étapes dans l'ordre.",
    items: [
      "Résolution du nom de domaine via DNS",
      "Choix de la passerelle via la table de routage et résolution ARP",
      "Poignée de main TCP sur le port 443",
      "Handshake TLS et vérification du certificat",
      "Requête HTTP GET et réponse du serveur",
      "Affichage de la page et chargement des ressources"
    ],
    ex: "En entretien, structurez la réponse couche par couche en citant systématiquement le protocole et le port à chaque étape.",
    say: "À la saisie d'une URL HTTPS, le poste résout le nom en DNS, joint la passerelle via ARP, établit le handshake TCP 443 puis TLS, avant d'envoyer la requête HTTP GET."
  },
  {
    q: "Que vérifie un navigateur dans le certificat TLS d'un serveur ? (plusieurs réponses)",
    c: [
      "La chaîne de confiance jusqu'à une autorité racine (CA) reconnue",
      "La correspondance du nom de domaine dans le champ SAN",
      "La période de validité du certificat",
      "L'absence de révocation du certificat"
    ],
    w: [
      "L'adresse MAC du serveur web",
      "La taille totale de la page HTML",
      "La version du protocole HTTP"
    ],
    ex: "La révocation est contrôlée via une liste CRL ou le protocole OCSP (le plus souvent via OCSP stapling pour éviter un appel externe supplémentaire).",
    say: "Le navigateur valide la chaîne jusqu'à une autorité racine de confiance, le nom du site dans le champ SAN, les dates de validité et l'absence de révocation via CRL ou OCSP."
  },
  {
    q: "Qu'apporte la Perfect Forward Secrecy (PFS) dans le protocole TLS ?",
    c: "Même si la clé privée du serveur est compromise plus tard, les sessions chiffrées capturées précédemment restent indéchiffrables",
    w: [
      "Elle chiffre automatiquement les requêtes DNS",
      "Elle divise par deux la durée du handshake TCP",
      "Elle supprime le besoin de certificats X.509"
    ],
    ex: "La PFS repose sur des clés de session éphémères négociées via ECDHE, mécanisme rendu obligatoire en TLS 1.3.",
    say: "La Perfect Forward Secrecy utilise des clés éphémères via ECDHE, obligatoires en TLS 1.3, afin qu'un vol ultérieur de la clé privée ne puisse pas déchiffrer le trafic enregistré."
  },
  {
    q: "Quelle est la différence entre les codes HTTP 401 et 403 ?",
    c: "401 (Unauthorized) indique une authentification manquante ou invalide ; 403 (Forbidden) signifie que l'identité est connue mais les droits sont insuffisants",
    w: [
      "401 signifie serveur en panne et 403 site déplacé",
      "Les deux codes sont strictement synonymes",
      "401 indique une erreur de résolution DNS"
    ],
    ex: "Côté erreurs serveur (5xx) à connaître aussi : 502 Bad Gateway, 503 Service Unavailable et 504 Gateway Timeout.",
    say: "En HTTP, le code 401 indique une absence ou un échec d'authentification, alors que le code 403 signifie que l'utilisateur est authentifié mais n'a pas l'autorisation d'accéder à la ressource."
  },
  {
    q: "Quels en-têtes HTTP renforcent la sécurité d'une application web ? (plusieurs réponses)",
    c: [
      "Strict-Transport-Security",
      "Content-Security-Policy",
      "X-Frame-Options",
      "X-Content-Type-Options"
    ],
    w: [
      "User-Agent",
      "Accept-Language",
      "Content-Length"
    ],
    ex: "HSTS force HTTPS, CSP limite l'injection XSS, X-Frame-Options bloque le clickjacking et X-Content-Type-Options empêche le MIME sniffing. Pour les cookies : attributs Secure, HttpOnly et SameSite.",
    say: "Les principaux en-têtes HTTP de sécurité sont Strict-Transport-Security, Content-Security-Policy, X-Frame-Options et X-Content-Type-Options, complétés par les attributs Secure, HttpOnly et SameSite sur les cookies."
  },
  {
    q: "Pourquoi le protocole SNMPv2c est-il considéré comme non sécurisé ?",
    c: "La chaîne de communauté circule en clair sans chiffrement et conserve souvent les valeurs par défaut public/private",
    w: [
      "Il fonctionne uniquement sur TCP",
      "Il ne prend pas en charge les traps",
      "Il exige obligatoirement Kerberos"
    ],
    ex: "En production, on déploie SNMPv3 en mode authPriv (authentification + chiffrement), on filtre par ACL les IP autorisées et on limite l'accès en lecture seule.",
    say: "SNMPv2c transmet la chaîne de communauté en clair sans chiffrement ; en production, on le remplace par SNMPv3 en mode authPriv avec filtrage par ACL et accès en lecture seule."
  },
  {
    q: "Que reçoit l'utilisateur lors du premier échange Kerberos (AS-REQ / AS-REP) ?",
    c: "Un ticket TGT (Ticket Granting Ticket), chiffré et signé avec la clé du compte krbtgt",
    w: [
      "Un ticket TGS directement pour le serveur de fichiers",
      "Un condensat (hash) NTLM",
      "Un certificat client X.509"
    ],
    ex: "Une fois le TGT obtenu, le client demande au KDC un ticket de service (TGS) pour un SPN précis, puis présente ce TGS au serveur cible (AP-REQ).",
    say: "Lors du premier échange Kerberos AS-REQ et AS-REP, le client obtient un ticket TGT signé par le compte krbtgt, qui lui permettra ensuite de demander des tickets TGS par service."
  },
  {
    q: "En quoi consiste une attaque par Kerberoasting dans Active Directory ?",
    c: "Demander un ticket TGS pour un compte de service doté d'un SPN, puis casser son mot de passe hors ligne",
    w: [
      "Voler le hash du compte krbtgt sur le contrôleur de domaine",
      "Intercepter les requêtes DHCP sur le réseau local",
      "Usurper l'enregistrement DNS d'un contrôleur de domaine"
    ],
    ex: "Contre-mesures : utiliser des comptes gMSA ou des mots de passe longs (> 25 caractères), imposer AES à la place de RC4 et surveiller l'Event ID 4769.",
    say: "Le Kerberoasting consiste à demander un ticket TGS pour un compte de service avec SPN afin de casser son mot de passe hors ligne ; on s'en protège avec des gMSA et AES."
  },
  {
    q: "À quoi sert un serveur RADIUS dans un réseau d'entreprise ?",
    c: "Centraliser l'AAA : switchs, bornes Wi-Fi et passerelles VPN authentifient les utilisateurs auprès d'un serveur unique (ex. NPS relié à AD)",
    w: [
      "Distribuer automatiquement les adresses IP",
      "Synchroniser les horloges des serveurs",
      "Chiffrer les disques durs des postes"
    ],
    ex: "RADIUS est le pilier de l'accès réseau 802.1X (filaire et Wi-Fi) et des VPN. Pour l'administration des équipements réseau, on utilise souvent TACACS+ (TCP 49).",
    say: "RADIUS centralise l'authentification, l'autorisation et la traçabilité des accès réseau, comme le Wi-Fi, 802.1X et les VPN, en reliant les équipements réseau à un annuaire comme Active Directory."
  },
  {
    q: "Quelle est la différence principale entre TACACS+ et RADIUS ?",
    c: "TACACS+ utilise TCP 49, chiffre l'intégralité du paquet et sépare l'autorisation commande par commande",
    w: [
      "TACACS+ fonctionne uniquement pour le Wi-Fi",
      "RADIUS chiffre tout le paquet contrairement à TACACS+",
      "TACACS+ remplace le protocole DHCP"
    ],
    ex: "RADIUS (UDP 1812/1813) ne chiffre que le mot de passe et combine authentification et autorisation ; TACACS+ est privilégié pour administrer finement routeurs et switchs.",
    say: "Contrairement à RADIUS qui tourne sur UDP et ne chiffre que le mot de passe, TACACS+ utilise TCP 49, chiffre tout le paquet et contrôle l'autorisation commande par commande."
  },
  {
    q: "Quelle commande Windows permet de vider le cache DNS local ?",
    ex: "`ipconfig /flushdns` vide le cache DNS du poste Windows, et `ipconfig /displaydns` l'affiche. Utile après une modification DNS ; son équivalent PowerShell est `Clear-DnsClientCache`. Le cache du navigateur est indépendant.",
    say: "Sous Windows, on vide le cache DNS avec la commande ipconfig slash flushdns, ou Clear-DnsClientCache en PowerShell, par exemple juste après une modification d'enregistrement DNS."
  },
  {
    q: "Quelle option de la commande ssh permet de créer un proxy SOCKS dynamique à travers un serveur ?",
    ex: "`ssh -D 1080 user@srv` ouvre un proxy SOCKS local pour faire transiter le trafic (ex. navigateur) via le serveur distant. `-L` fait une redirection de port locale, et `-R` une redirection distante (inverse).",
    say: "L'option moins D de SSH ouvre un proxy SOCKS dynamique local vers un serveur distant, tandis que moins L redirige un port local et moins R un port distant."
  },
  {
    q: "Que se passe-t-il lorsque vous saisissez une URL dans un navigateur ? Expliquez étape par étape selon les couches réseau.",
    ans: "Le navigateur analyse l'URL et résout le nom de domaine en adresse IP : cache navigateur et OS, fichier hosts, puis requête DNS en UDP 53 vers le résolveur. L'OS constate que l'IP cible est hors du sous-réseau local et route le paquet vers la passerelle par défaut, dont il récupère l'adresse MAC via ARP. Le client ouvre ensuite une connexion TCP sur le port 443 (SYN, SYN-ACK, ACK) ; au passage, la passerelle applique le NAT sur l'IP source. Vient le handshake TLS : SNI, présentation du certificat, validation de la chaîne de confiance, du SAN et de la révocation, puis négociation de clés éphémères ECDHE. Dans ce tunnel chiffré, le navigateur envoie la requête HTTP GET avec l'en-tête Host, reçoit la réponse (200 OK ou redirection), charge les ressources et affiche la page.",
    say: "Le navigateur résout le nom via DNS sur UDP 53, joint la passerelle via ARP avec NAT en sortie, établit TCP 443 puis TLS avant d'envoyer la requête HTTP GET."
  },
  {
    q: "Expliquez le fonctionnement de DHCP et votre démarche de diagnostic si un poste ne reçoit pas d'adresse IP.",
    ans: "DHCP suit le cycle DORA : le client émet un broadcast DISCOVER, le serveur répond OFFER, le client choisit avec REQUEST et le serveur confirme par ACK en fournissant bail, masque, passerelle et DNS. Comme le broadcast ne traverse pas les routeurs, on configure un relais DHCP (ip helper-address) sur la passerelle de chaque VLAN. Si un poste obtient une adresse APIPA en 169.254.x.x, je vérifie dans l'ordre : le lien physique et le VLAN du port switch, la présence du relais DHCP sur la passerelle, l'état du service DHCP, l'existence et la saturation du pool d'adresses pour ce sous-réseau, et enfin si DHCP snooping ne bloque pas les réponses sur un port non trusted.",
    say: "DHCP fonctionne selon le cycle DORA avec un relais ip helper-address entre VLAN ; face à une IP APIPA, je vérifie le port, le VLAN, le relais, le pool et DHCP snooping."
  },
  {
    q: "Expliquez Kerberos simplement et indiquez pourquoi il est critique pour la sécurité d'Active Directory.",
    ans: "Kerberos est le protocole d'authentification par tickets d'Active Directory, basé sur un tiers de confiance : le KDC hébergé sur les contrôleurs de domaine. L'utilisateur prouve son identité et reçoit un TGT signé par la clé du compte krbtgt ; il utilise ce TGT pour obtenir un ticket TGS dédié à chaque service (identifié par son SPN), sans jamais faire transiter son mot de passe sur le réseau. Les tickets étant horodatés, une synchronisation NTP stricte est indispensable. Les principales attaques sont le Kerberoasting, l'AS-REP roasting, le Golden Ticket (vol du hash krbtgt) et le Pass-the-Ticket. On se protège avec des comptes gMSA, des mots de passe robustes, le chiffrement AES au lieu de RC4, la double rotation du mot de passe krbtgt en cas de compromission et la surveillance des Event ID 4768 et 4769.",
    say: "Kerberos authentifie les utilisateurs Active Directory par tickets TGT et TGS délivrés par le KDC sans envoyer le mot de passe, d'où l'importance de NTP, d'AES, des gMSA et de krbtgt."
  }
];

/* Модуль 4 (0..29): Commutation — VLAN, trunk, STP, EtherChannel, sécurité L2 */
globalThis.TFR[4] = [
  {
    q: "Quel est le rôle d'un VLAN sur un commutateur (switch) ?",
    c: "Segmenter logiquement un commutateur en plusieurs domaines de broadcast indépendants",
    w: [
      "Chiffrer le trafic Ethernet entre les ports",
      "Augmenter le débit physique d'un port",
      "Remplacer un routeur de couche 3"
    ],
    ex: "Le trafic entre deux VLAN passe obligatoirement par un équipement de couche 3 (routeur, pare-feu ou SVI sur switch L3), ce qui permet de le filtrer.",
    say: "Un VLAN segmente logiquement un commutateur en plusieurs domaines de broadcast isolés ; pour communiquer entre deux VLAN, le trafic doit obligatoirement passer par un routage de couche 3."
  },
  {
    q: "Quelle est la différence entre un port access et un port trunk ?",
    c: "Un port access appartient à un seul VLAN sans tag ; un port trunk transporte plusieurs VLAN marqués par des tags 802.1Q",
    w: [
      "Access est réservé aux serveurs et trunk aux postes utilisateurs",
      "Un port trunk ne fonctionne qu'à 10 Gbit/s",
      "Un port access chiffre les trames Ethernet"
    ],
    ex: "On configure les ports access vers les postes et imprimantes, et les ports trunk entre switchs, vers un routeur, un hyperviseur ou une borne Wi-Fi multi-SSID.",
    say: "Un port access véhicule un seul VLAN non tagué vers un équipement final, alors qu'un port trunk transporte plusieurs VLAN tagués 802.1Q entre switchs ou vers un hyperviseur."
  },
  {
    q: "Combien de bits comporte le champ VLAN ID dans un tag 802.1Q ?",
    ex: "12 bits, ce qui autorise les VLAN de 1 à 4094 (0 et 4095 étant réservés). L'en-tête 802.1Q complet ajoute 4 octets à la trame Ethernet.",
    say: "Le champ VLAN ID du tag 802.1Q est codé sur 12 bits, ce qui permet d'adresser les VLAN de 1 à 4094 dans un en-tête de 4 octets."
  },
  {
    q: "Qu'est-ce que le VLAN natif (native VLAN) sur un lien trunk 802.1Q ?",
    c: "Le VLAN dont les trames circulent sur le trunk sans tag 802.1Q",
    w: [
      "Le VLAN dédié par défaut à l'administration SSH du switch",
      "Le premier VLAN créé sur le commutateur",
      "Le VLAN réservé à la téléphonie IP"
    ],
    ex: "Par défaut c'est le VLAN 1. Il doit impérativement être identique aux deux extrémités du trunk, et par sécurité on choisit un VLAN dédié inutilisé.",
    say: "Le native VLAN est le seul VLAN dont les trames traversent un trunk 802.1Q sans tag ; il doit être identique des deux côtés et idéalement inutilisé par sécurité."
  },
  {
    q: "Quelle commande Cisco IOS fixe une interface en mode access ?",
    ex: "`switchport mode access` force le port en accès (à compléter idéalement par `switchport nonegotiate` contre DTP), puis `switchport access vlan N` assigne le VLAN. Fixer explicitement les ports utilisateurs empêche le switch spoofing.",
    say: "Sur Cisco IOS, la commande switchport mode access fixe le port en accès utilisateur, puis switchport access vlan assigne le VLAN pour éviter le switch spoofing."
  },
  {
    q: "Quelle commande Cisco IOS affiche les ports trunk et les VLAN autorisés ?",
    ex: "`show interfaces trunk` liste les ports en mode trunk, le native VLAN, les VLAN autorisés (allowed) et ceux réellement actifs. Si un VLAN manque dans la liste allowed, son trafic est bloqué. `show vlan brief` affiche les VLAN et ports access.",
    say: "La commande show interfaces trunk affiche les ports trunk, leur native VLAN et les VLAN autorisés ou actifs, tandis que show vlan brief montre les ports en mode access."
  },
  {
    q: "Quelles méthodes permettent d'assurer le routage inter-VLAN ? (plusieurs réponses)",
    c: [
      "Router-on-a-stick avec sous-interfaces 802.1Q",
      "Interfaces SVI sur un switch de couche 3",
      "Une interface physique de routeur dédiée par VLAN"
    ],
    w: [
      "Le native VLAN",
      "EtherChannel",
      "PortFast"
    ],
    ex: "En entreprise, la méthode moderne de référence est le routage matériel via SVI (`interface vlan X` + `ip routing`) sur le cœur de réseau L3, ou via le pare-feu.",
    say: "Le routage inter-VLAN se fait par router-on-a-stick avec sous-interfaces, par interfaces SVI sur un commutateur couche 3 ou avec une interface routeur dédiée par VLAN."
  },
  {
    q: "Sur un routeur Cisco (router-on-a-stick), quelle commande sur la sous-interface g0/0.10 associe le tag VLAN 10 ?",
    ex: "`encapsulation dot1q 10` indique au routeur de traiter les trames taguées VLAN 10 sur cette sous-interface, avant d'y configurer l'adresse IP de la passerelle (`ip address ...`).",
    say: "Pour un router-on-a-stick Cisco, on tape encapsulation dot1q 10 sur la sous-interface avant d'attribuer l'adresse IP de la passerelle du VLAN 10."
  },
  {
    q: "Que se passe-t-il dans un réseau commuté comportant une boucle physique sans STP ?",
    c: "Une tempête de broadcast : les trames tournent en boucle indéfiniment, les tables MAC deviennent instables et le réseau s'effondre",
    w: [
      "Rien, Ethernet supprime automatiquement les doublons grâce à un champ TTL",
      "Le débit du lien double automatiquement",
      "Seul le protocole DHCP s'arrête"
    ],
    ex: "Contrairement à l'en-tête IP, une trame Ethernet ne possède aucun champ TTL : sans STP (Spanning Tree Protocol), la boucle sature immédiatement les liens et les CPU des switchs.",
    say: "Sans Spanning Tree, une boucle provoque une tempête de broadcast qui fait saturer le réseau et osciller les tables MAC, car Ethernet ne dispose pas de champ TTL."
  },
  {
    q: "Comment est élu le pont racine (Root Bridge) en Spanning Tree (STP) ?",
    c: "Le switch ayant le plus petit Bridge ID : priorité la plus basse d'abord, puis plus petite adresse MAC en cas d'égalité",
    w: [
      "Le switch ayant la plus grande adresse MAC",
      "Le switch possédant le plus grand nombre de ports",
      "Le premier switch allumé sur le réseau"
    ],
    ex: "En production, on force toujours manuellement le Root Bridge sur le cœur de réseau (`spanning-tree vlan X root primary` ou priorité `4096`) pour éviter qu'un vieux switch d'accès ne soit élu.",
    say: "Le Root Bridge STP est le commutateur possédant le plus petit Bridge ID, c'est-à-dire la priorité la plus basse puis la plus petite adresse MAC ; en production, on le force sur le cœur."
  },
  {
    q: "Remettez dans l'ordre les étapes de convergence du protocole STP.",
    items: [
      "Élection du pont racine (Root Bridge)",
      "Élection d'un Root Port sur chaque switch non racine",
      "Élection d'un Designated Port sur chaque segment",
      "Blocage des ports restants"
    ],
    ex: "Le Root Port offre le meilleur chemin vers la racine, le Designated Port est le port actif sur chaque segment, et tous les autres ports sont bloqués pour couper les boucles.",
    say: "STP élit d'abord le pont racine, choisit ensuite un Root Port par commutateur non racine, puis un Designated Port par segment, et bloque enfin les ports restants."
  },
  {
    q: "À quoi sert l'option PortFast sur un port relié à un poste utilisateur ?",
    c: "Faire passer immédiatement le port en état Forwarding sans attendre les 30 secondes des phases Listening et Learning",
    w: [
      "Doubler la bande passante du port Ethernet",
      "Activer le chiffrement MACsec sur le lien",
      "Bloquer les requêtes DHCP sur le port"
    ],
    ex: "PortFast évite qu'un poste ne manque son bail DHCP au démarrage. Il ne s'active que sur les ports d'accès finaux, toujours associé à BPDU Guard.",
    say: "PortFast passe immédiatement un port utilisateur en état Forwarding sans attendre 30 secondes de convergence STP, ce qui évite les échecs DHCP au démarrage ; on l'associe toujours à BPDU Guard."
  },
  {
    q: "Quel est le rôle de BPDU Guard sur un port d'accès ?",
    c: "Passer immédiatement le port en état err-disabled s'il reçoit une trame BPDU (par exemple un switch branché par erreur ou malveillance)",
    w: [
      "Accélérer la convergence du Spanning Tree",
      "Élire automatiquement le Root Bridge",
      "Filtrer le trafic broadcast excessif"
    ],
    ex: "Couplé à PortFast sur les ports utilisateurs, BPDU Guard prévient les boucles accidentelles et bloque les tentatives de manipulation de topologie STP.",
    say: "BPDU Guard désactive immédiatement un port d'accès en état err-disabled dès qu'il reçoit un BPDU, protégeant ainsi le réseau contre les switchs non autorisés et les boucles."
  },
  {
    q: "Qu'apporte RSTP (802.1w) par rapport au STP classique (802.1D) ?",
    c: "Une convergence en quelques secondes au lieu de 30 à 50 secondes, grâce aux rôles Alternate et Backup",
    w: [
      "Il fonctionne sans échanger de trames BPDU",
      "Il augmente le nombre maximal de VLAN",
      "Il chiffre automatiquement les BPDU"
    ],
    ex: "Rapid PVST+ (Cisco) exécute une instance RSTP par VLAN, tandis que MSTP (802.1s) regroupe plusieurs VLAN par instance pour économiser le CPU.",
    say: "RSTP 802.1w converge en quelques secondes contre trente à cinquante secondes pour le STP classique, en précalculant des ports de secours Alternate et Backup."
  },
  {
    q: "Quel protocole standard (IEEE) permet de négocier un agrégat de liens (EtherChannel) ?",
    c: "LACP (802.3ad)",
    w: [
      "PAgP",
      "DTP",
      "VTP"
    ],
    ex: "LACP fonctionne en modes active/passive et reste interopérable entre constructeurs. PAgP (desirable/auto) est propriétaire Cisco.",
    say: "LACP, normalisé par 802.3ad, est le protocole standard multi-constructeurs d'agrégation de liens avec les modes active et passive, contrairement à PAgP qui est propriétaire Cisco."
  },
  {
    q: "Quels paramètres doivent être identiques sur tous les ports d'un agrégat EtherChannel ? (plusieurs réponses)",
    c: [
      "La vitesse et le mode duplex",
      "Le mode du port (access ou trunk)",
      "Le VLAN d'accès ou les VLAN autorisés (allowed VLAN)"
    ],
    w: [
      "Les adresses MAC des ports physiques",
      "La longueur exacte des câbles",
      "La description (description) des interfaces"
    ],
    ex: "Au moindre écart de configuration entre les membres d'un Port-Channel, le port refuse de s'agréger ou bascule en état err-disabled.",
    say: "Tous les ports d'un EtherChannel doivent partager la même vitesse, le même duplex, le même mode access ou trunk ainsi que les mêmes VLAN, sinon l'agrégation échoue."
  },
  {
    q: "Pourquoi le transfert d'un seul gros fichier à travers un EtherChannel 4×1 Gbit/s reste-t-il plafonné à environ 1 Gbit/s ?",
    c: "La répartition se fait par hachage d'adresses : un flux unique emprunte toujours un seul lien physique",
    w: [
      "EtherChannel fonctionne uniquement en actif/passif de secours",
      "LACP bride volontairement la vitesse à 1 Gbit/s",
      "Il faudrait activer les jumbo frames pour dépasser 1 Gbit/s"
    ],
    ex: "L'agrégat répartit les flux sur les différents liens selon un hash (MAC, IP, ports) mais maintient un même flux sur un seul câble pour éviter le déséquencement des paquets. Le gain cumulé apparaît sur plusieurs flux simultanés.",
    say: "Un agrégat EtherChannel répartit les flux par hachage d'adresses afin de préserver l'ordre des paquets : un flux unique reste donc limité au débit d'un seul lien physique."
  },
  {
    q: "Quel est l'objectif d'une attaque par MAC flooding sur un commutateur ?",
    c: "Saturer la table CAM (table MAC) pour forcer le switch à diffuser les trames sur tous les ports comme un hub",
    w: [
      "Récupérer l'adresse IP de la passerelle par défaut",
      "Désactiver le protocole Spanning Tree",
      "Prendre la place du serveur DHCP"
    ],
    ex: "En injectant des milliers de fausses adresses MAC, l'attaquant sature la table CAM et provoque un flooding permettant l'écoute du trafic. Contre-mesures : Port Security (limite de MAC) et 802.1X.",
    say: "Le MAC flooding sature la table CAM du commutateur avec de fausses adresses pour le faire agir comme un hub et intercepter le trafic ; on bloque cela avec Port Security."
  },
  {
    q: "Quelle fonctionnalité d'un commutateur protège contre l'ARP spoofing (empoisonnement ARP) ?",
    c: "Dynamic ARP Inspection (DAI)",
    w: [
      "PortFast",
      "Root Guard",
      "LACP"
    ],
    ex: "DAI vérifie chaque paquet ARP par rapport à la table de liaisons (IP–MAC–port) construite par DHCP snooping, et rejette les réponses ARP usurpées.",
    say: "Dynamic ARP Inspection protège contre l'ARP spoofing en validant les trames ARP grâce à la table de liaisons IP, MAC et port construite par DHCP snooping."
  },
  {
    q: "Contre quelles menaces protège DHCP snooping sur un switch ?",
    c: "Contre les serveurs DHCP pirates (rogue DHCP) et le DHCP starvation : seuls les ports trusted peuvent relayer des réponses DHCP",
    w: [
      "Contre les boucles Spanning Tree",
      "Contre le VLAN hopping par DTP",
      "Contre l'écoute du trafic Wi-Fi"
    ],
    ex: "En plus de bloquer les serveurs DHCP illégitimes et de limiter le débit de requêtes, DHCP snooping construit la table de liaisons IP–MAC–port exploitée par DAI et IP Source Guard.",
    say: "DHCP snooping bloque les serveurs DHCP pirates en n'autorisant les réponses que sur les ports trusted, tout en alimentant la table de liaisons pour DAI et IP Source Guard."
  },
  {
    q: "Comment empêcher une attaque de VLAN hopping par switch spoofing ?",
    c: "Configurer les ports utilisateurs en switchport mode access et désactiver DTP avec switchport nonegotiate",
    w: [
      "Changer le mot de passe enable du switch",
      "Activer simplement PortFast sur tous les ports",
      "Augmenter le MTU des interfaces"
    ],
    ex: "En switch spoofing, l'attaquant envoie des trames DTP pour négocier un lien trunk et accéder à d'autres VLAN ; désactiver DTP ferme complètement cette faille.",
    say: "Pour bloquer le VLAN hopping par switch spoofing, on force les ports utilisateurs en mode access et on désactive la négociation DTP avec la commande switchport nonegotiate."
  },
  {
    q: "Pourquoi déplace-t-on le native VLAN vers un VLAN dédié inutilisé plutôt que de laisser le VLAN 1 ?",
    c: "Pour contrer l'attaque par double tagging : aucun poste utilisateur ne doit se trouver dans le native VLAN",
    w: [
      "Pour augmenter les performances du lien trunk",
      "Parce qu'il est techniquement impossible de retirer le VLAN 1 de la liste allowed",
      "Parce que LACP ne fonctionne pas avec le VLAN 1"
    ],
    ex: "En double tagging, le premier switch retire le tag externe correspondant au native VLAN et transmet la trame avec le tag interne vers un autre VLAN cible. Sans utilisateur dans le native VLAN, l'attaque échoue.",
    say: "On assigne le native VLAN à un VLAN dédié sans aucun utilisateur pour bloquer l'attaque par double tagging, où un attaquant injecte un second tag 802.1Q."
  },
  {
    q: "Quels sont les modes de réaction (violation) existants pour Port Security sur Cisco ? (plusieurs réponses)",
    c: [
      "protect",
      "restrict",
      "shutdown"
    ],
    w: [
      "drop-all",
      "alert-only",
      "quarantine"
    ],
    ex: "`shutdown` (par défaut) passe le port en err-disabled et génère un log ; `restrict` jette les trames non autorisées avec log et compteur ; `protect` jette silencieusement sans log.",
    say: "Port Security propose trois modes en cas de violation : shutdown par défaut qui met le port en err-disabled, restrict qui rejette avec journalisation et protect qui rejette silencieusement."
  },
  {
    q: "Quelle commande Cisco IOS liste les ports passés en état err-disabled ?",
    ex: "`show interfaces status err-disabled` indique les interfaces bloquées et la cause (BPDU Guard, Port Security, UDLD, boucle). On réactive un port après correction par `shutdown` puis `no shutdown` (ou `errdisable recovery`).",
    say: "La commande show interfaces status err-disabled affiche les ports bloqués et la cause exacte, comme BPDU Guard ou Port Security, avant réactivation par shutdown puis no shutdown."
  },
  {
    q: "Quelle bonne pratique appliquer aux ports inutilisés d'un commutateur ?",
    c: "Les désactiver administrativement (shutdown) et les placer dans un VLAN parking inutilisé",
    w: [
      "Les laisser actifs par défaut dans le VLAN 1",
      "Les configurer en mode trunk par anticipation",
      "Activer le PoE pour détecter tout branchement"
    ],
    ex: "À compléter par un accès d'administration restreint au seul VLAN de management, exclusivement en SSH (jamais Telnet).",
    say: "Les ports inutilisés d'un commutateur doivent être désactivés par shutdown et placés dans un VLAN parking dédié, tandis que l'administration se fait uniquement en SSH depuis le VLAN de management."
  },
  {
    q: "À quoi sert la protection Root Guard en Spanning Tree ?",
    c: "Empêcher un commutateur connecté derrière ce port de devenir le Root Bridge STP",
    w: [
      "Protéger le Root Bridge contre les attaques DHCP",
      "Accélérer la convergence de RSTP",
      "Limiter le nombre d'adresses MAC apprises sur le port"
    ],
    ex: "On active Root Guard sur les ports descendants (downlinks) du cœur vers les switchs d'accès : si un BPDU supérieur arrive, le port passe en état root-inconsistent.",
    say: "Root Guard se configure sur les ports descendants du cœur de réseau pour empêcher qu'un commutateur d'accès ou un équipement externe ne prenne le rôle de Root Bridge STP."
  },
  {
    q: "Qu'est-ce que le SPAN (port mirroring) sur un commutateur ?",
    c: "La recopie du trafic d'un port ou d'un VLAN vers un port de destination relié à un analyseur réseau ou un IDS",
    w: [
      "Un protocole d'agrégation de liens comme LACP",
      "Une technique d'attaque de VLAN hopping",
      "Un protocole de redondance de passerelle"
    ],
    ex: "Sur Cisco IOS : `monitor session 1 source interface ...` et `monitor session 1 destination interface ...`. En mode distant entre switchs, on parle de RSPAN ou ERSPAN.",
    say: "Le SPAN, ou port mirroring, recopie le trafic d'un port ou d'un VLAN vers une interface de supervision pour l'analyser dans Wireshark ou alimenter une sonde IDS."
  },
  {
    q: "Comment fonctionne un VLAN voix (Voice VLAN) sur un port d'accès ?",
    c: "Le téléphone IP tague le trafic voix dans un VLAN dédié, tandis que le PC branché derrière lui utilise sans tag le VLAN données sur le même port",
    w: [
      "C'est un VLAN où la téléphonie VoIP est bloquée",
      "C'est un VLAN réservé aux bornes Wi-Fi",
      "C'est le VLAN d'administration du commutateur"
    ],
    ex: "Le téléphone découvre son Voice VLAN via CDP ou LLDP-MED et marque ses trames pour la QoS (priorité voix), alors que le PC connecté derrière reste isolé dans le VLAN data.",
    say: "Le Voice VLAN permet sur un même port de séparer la voix taguée du téléphone IP, priorisée par QoS, et les données non taguées du PC branché derrière."
  },
  {
    q: "Comment sécurisez-vous la couche 2 (commutation) dans un réseau d'entreprise ?",
    ans: "Sur les ports utilisateurs, je force `switchport mode access` et `nonegotiate` (contre DTP), j'active PortFast avec BPDU Guard, ainsi que Port Security (limite de MAC) ou idéalement 802.1X. J'active DHCP snooping avec uniquement les uplinks vers le serveur en trusted, puis DAI contre l'ARP spoofing et IP Source Guard par-dessus. Sur les trunks, je place le native VLAN sur un VLAN dédié inutilisé et je restreins explicitement la liste des VLAN autorisés. Le Root Bridge STP est forcé manuellement sur le cœur avec Root Guard sur les downlinks. Enfin, les ports inutilisés sont en `shutdown` dans un VLAN parking, CDP/LLDP est coupé côté utilisateurs et l'administration se fait uniquement en SSH depuis le VLAN de management.",
    say: "Je durcis la couche 2 avec mode access, nonegotiate, BPDU Guard, Port Security ou 802.1X, DHCP snooping, DAI, un native VLAN inutilisé, Root Guard et la coupure des ports libres."
  },
  {
    q: "Expliquez le fonctionnement de STP et les réglages que vous appliquez concrètement en production.",
    ans: "STP prévient les boucles de couche 2 en bloquant les liens redondants tout en les gardant en secours. Les switchs échangent des BPDU pour élire le Root Bridge au plus petit Bridge ID (priorité puis adresse MAC). Chaque switch non racine sélectionne un Root Port (meilleur coût vers la racine), chaque segment élit un Designated Port, et les ports restants sont bloqués ; en cas de coupure d'un lien actif, un port bloqué bascule en Forwarding. En pratique, je déploie Rapid PVST+ ou MSTP pour une convergence rapide, je force le Root Bridge principal et secondaire sur le cœur de réseau, j'active PortFast et BPDU Guard sur les ports utilisateurs et Root Guard sur les downlinks.",
    say: "STP évite les boucles en élisant un Root Bridge, des Root Ports et Designated Ports tout en bloquant les liens redondants ; en pratique, j'utilise RSTP, PortFast, BPDU Guard et Root Guard."
  }
];
