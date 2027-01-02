/* Французская версия всех карточек Модуля 1 (40 карточек) и Модуля 2 (39 карточек, из них 17 генераторов = null).
   Индексы строго соответствуют порядку карточек в data/m01.js и data/m02.js (ID карточек SM-2 не меняются). */
globalThis.TFR = globalThis.TFR || {};

globalThis.TFR[1] = [
  // 0 (m)
  {
    q: "À quelle couche du modèle OSI fonctionne un commutateur (switch) ?",
    c: "Couche 2 — Liaison de données",
    w: [
      "Couche 1 — Physique",
      "Couche 3 — Réseau",
      "Couche 4 — Transport"
    ],
    ex: "Un commutateur (switch) prend ses décisions d'acheminement à partir des adresses MAC, qui relèvent de la couche 2.",
    say: "Un commutateur fonctionne au niveau deux du modèle OSI, la couche liaison de données, car il achemine les trames en s'appuyant sur les adresses MAC."
  },
  // 1 (m)
  {
    q: "À quelle couche du modèle OSI fonctionne un routeur ?",
    c: "Couche 3 — Réseau",
    w: [
      "Couche 2 — Liaison de données",
      "Couche 4 — Transport",
      "Couche 7 — Application"
    ],
    ex: "Le routeur choisit le meilleur chemin vers le réseau cible en s'appuyant sur l'adresse IP de destination, qui correspond à la couche 3.",
    say: "Un routeur travaille au niveau trois du modèle OSI, la couche réseau, car il choisit le chemin des paquets selon leur adresse IP de destination."
  },
  // 2 (o)
  {
    q: "Classez les couches du modèle OSI de bas en haut (de la couche 1 à la couche 7).",
    items: [
      "Physique",
      "Liaison de données",
      "Réseau",
      "Transport",
      "Session",
      "Présentation",
      "Application"
    ],
    ex: "Moyen mnémotechnique classique en français : « Pour Le Réseau Tout Se Passe Automatiquement » (Physique, Liaison, Réseau, Transport, Session, Présentation, Application).",
    say: "De bas en haut, les sept couches du modèle OSI sont Physique, Liaison de données, Réseau, Transport, Session, Présentation et Application."
  },
  // 3 (m)
  {
    q: "Comment appelle-t-on l'unité de données (PDU) à la couche 2 ?",
    c: "Trame",
    w: [
      "Paquet",
      "Segment",
      "Bit"
    ],
    ex: "Couche 1 : bit, couche 2 : trame, couche 3 : paquet, couche 4 : segment (TCP) ou datagramme (UDP).",
    say: "À la couche deux, l'unité de données s'appelle une trame, tandis qu'on parle de bit en couche un, de paquet en couche trois et de segment en couche quatre."
  },
  // 4 (m)
  {
    q: "Comment appelle-t-on l'unité de données (PDU) de TCP à la couche 4 ?",
    c: "Segment",
    w: [
      "Trame",
      "Paquet",
      "Datagramme"
    ],
    ex: "Couche 4 : segment pour TCP (datagramme pour UDP), couche 3 : paquet, couche 2 : trame, couche 1 : bits. Encapsulation : données → segment → paquet → trame.",
    say: "En couche quatre, TCP manipule des segments et UDP des datagrammes ; lors de l'encapsulation, les données deviennent un segment, puis un paquet, puis une trame."
  },
  // 5 (i)
  {
    q: "Combien de bits comporte une adresse MAC ?",
    ex: "Une adresse MAC fait 48 bits, soit 6 octets (12 caractères hexadécimaux). Les 24 premiers bits forment l'OUI, qui identifie le constructeur.",
    say: "Une adresse MAC compte 48 bits, soit six octets écrits en douze chiffres hexadécimaux, dont les 24 premiers bits identifient le fabricant."
  },
  // 6 (i)
  {
    q: "Quelle est l'adresse MAC de diffusion (broadcast) ? Saisissez-la avec des deux-points.",
    ex: "En broadcast, les 48 bits sont à 1 : ff:ff:ff:ff:ff:ff. Le switch diffuse cette trame sur tous les ports du VLAN — c'est le mécanisme utilisé par ARP Request et DHCP Discover.",
    say: "L'adresse MAC de diffusion vaut FF répété six fois, avec tous les bits à un : le switch l'envoie sur tous les ports du VLAN."
  },
  // 7 (m)
  {
    q: "Lorsqu'un switch reçoit une trame, sur quel champ s'appuie-t-il pour apprendre et remplir sa table MAC ?",
    c: "L'adresse MAC source",
    w: [
      "L'adresse MAC de destination",
      "L'adresse IP source",
      "Le champ EtherType"
    ],
    ex: "Le switch enrichit sa table MAC (table CAM) grâce à l'adresse MAC source de la trame entrante, puis décide du port de sortie grâce à la MAC de destination.",
    say: "Un switch apprend en enregistrant l'adresse MAC source associée au port d'entrée, puis il choisit le port de sortie d'après l'adresse MAC de destination."
  },
  // 8 (m)
  {
    q: "Un switch reçoit une trame dont la MAC de destination est absente de sa table MAC. Que fait-il ?",
    c: "Il la diffuse sur tous les ports du même VLAN, sauf le port d'entrée",
    w: [
      "Il détruit immédiatement la trame",
      "Il envoie une requête ARP pour la trouver",
      "Il renvoie un message ICMP Unreachable à l'émetteur"
    ],
    ex: "C'est l'unknown unicast flooding (inondation unicast inconnue). Un switch de couche 2 n'envoie pas de requête ARP : ARP est géré par les hôtes et les routeurs.",
    say: "Si la MAC de destination est inconnue, le switch effectue un flooding en diffusant la trame sur tous les ports du VLAN sauf celui d'entrée."
  },
  // 9 (m)
  {
    q: "Un poste 192.168.1.10/24 envoie un paquet vers 8.8.8.8. Quelle adresse MAC figure en destination dans la trame Ethernet ?",
    c: "L'adresse MAC de la passerelle par défaut",
    w: [
      "L'adresse MAC du serveur 8.8.8.8",
      "FF:FF:FF:FF:FF:FF",
      "L'adresse MAC du serveur DNS"
    ],
    ex: "Le destinataire se trouve hors du sous-réseau local : la trame est donc adressée à la passerelle par défaut, tandis que l'IP de destination dans le paquet reste 8.8.8.8.",
    say: "Comme la destination est hors du sous-réseau local, la trame porte l'adresse MAC de la passerelle par défaut, tandis que l'adresse IP cible reste 8.8.8.8."
  },
  // 10 (m)
  {
    q: "Sans NAT, qu'est-ce qui change à chaque routeur traversé par un paquet ?",
    c: "Les adresses MAC source et destination, ainsi que le TTL",
    w: [
      "Les adresses IP source et destination",
      "Les ports TCP",
      "Rien ne change tout au long du trajet"
    ],
    ex: "De bout en bout (hors NAT), les adresses IP restent identiques ; en revanche, la trame Ethernet est reconstruite à chaque saut avec de nouvelles adresses MAC et le TTL est décrémenté de 1.",
    say: "Sans NAT, les adresses IP restent identiques de bout en bout, mais chaque routeur réécrit les adresses MAC de la trame et décrémente le TTL de un."
  },
  // 11 (i)
  {
    q: "Quelle est la valeur EtherType d'une trame taguée VLAN 802.1Q ? (format 0x....)",
    ex: "Les valeurs EtherType clés : 0x0800 pour IPv4, 0x86DD pour IPv6, 0x0806 pour ARP et 0x8100 pour un tag VLAN 802.1Q.",
    say: "Dans une trame Ethernet taguée en 802.1Q, le champ EtherType vaut zéro x 8100 pour signaler la présence de l'étiquette de VLAN."
  },
  // 12 (i)
  {
    q: "Quelle est la valeur EtherType du protocole ARP ? (format 0x....)",
    ex: "Le champ EtherType de l'en-tête Ethernet indique le protocole encapsulé : 0x0800 pour IPv4, 0x0806 pour ARP, 0x86DD pour IPv6, 0x8100 pour le tag 802.1Q.",
    say: "Le champ EtherType indique le protocole encapsulé dans la trame Ethernet : il vaut zéro x 0806 pour ARP et zéro x 0800 pour IPv4."
  },
  // 13 (m)
  {
    q: "Une requête ARP (ARP Request) est envoyée en…",
    c: "Broadcast",
    w: [
      "Unicast",
      "Multicast",
      "Anycast"
    ],
    ex: "La requête ARP est diffusée en broadcast (« Qui possède 10.1.1.20 ? »), tandis que la réponse ARP (ARP Reply) revient en unicast directement à l'émetteur.",
    say: "Une requête ARP est envoyée en broadcast sur tout le sous-réseau pour demander qui possède une adresse IP, puis la réponse revient directement en unicast."
  },
  // 14 (m)
  {
    q: "Quel mécanisme remplace ARP dans IPv6 ?",
    c: "NDP (Neighbor Discovery Protocol) au-dessus d'ICMPv6",
    w: [
      "DHCPv6",
      "RARP",
      "Proxy ARP"
    ],
    ex: "NDP s'appuie sur les messages ICMPv6 Neighbor Solicitation et Neighbor Advertisement, acheminés en multicast (il n'existe plus de broadcast en IPv6).",
    say: "En IPv6, ARP disparaît au profit du protocole NDP qui fonctionne au-dessus d'ICMPv6 en multicast avec les messages Neighbor Solicitation et Neighbor Advertisement."
  },
  // 15 (m)
  {
    q: "Quelle attaque exploite le fait qu'ARP ne comporte aucune authentification ?",
    c: "L'ARP spoofing (empoisonnement ARP) menant à un Man-in-the-Middle (MITM)",
    w: [
      "Le SYN flood",
      "Le VLAN hopping",
      "L'amplification DNS"
    ],
    ex: "Un attaquant associe sa propre adresse MAC à l'IP de la passerelle pour intercepter le trafic. Contre-mesures : DHCP Snooping couplé au Dynamic ARP Inspection (DAI).",
    say: "Comme ARP ne vérifie pas l'authenticité des réponses, un attaquant peut réaliser un empoisonnement ARP pour se placer en homme du milieu entre un poste et la passerelle."
  },
  // 16 (x)
  {
    q: "Quelles mesures protègent contre l'ARP spoofing ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "Dynamic ARP Inspection (DAI)",
      "Le DHCP Snooping comme table de référence pour le DAI",
      "Le chiffrement de bout en bout au-dessus (TLS, SSH)"
    ],
    w: [
      "Augmenter le MTU",
      "Désactiver le Spanning Tree (STP)",
      "Activer le Proxy ARP"
    ],
    ex: "Le DAI valide chaque paquet ARP par rapport à la table de liaison du DHCP Snooping, et le chiffrement TLS/SSH protège la confidentialité même en cas d'interception locale.",
    say: "Pour contrer l'ARP spoofing sur un switch, on combine DHCP Snooping et Dynamic ARP Inspection, tout en gardant un chiffrement TLS ou SSH de bout en bout."
  },
  // 17 (m)
  {
    q: "Combien de domaines de diffusion (broadcast) possède un switch 24 ports sans VLAN configuré ?",
    c: "1",
    w: [
      "24",
      "2",
      "0"
    ],
    ex: "Un switch ne segmente pas les domaines de diffusion par défaut : tous les ports partagent le même broadcast. Il faut un routeur ou des VLAN pour les séparer.",
    say: "Un switch 24 ports sans VLAN forme un seul domaine de diffusion ; pour segmenter le broadcast, il faut créer des VLAN ou placer un routeur."
  },
  // 18 (m)
  {
    q: "Combien de domaines de collision possède un switch 24 ports ?",
    c: "24, soit un par port",
    w: [
      "1",
      "2",
      "0"
    ],
    ex: "Chaque port d'un switch crée son propre domaine de collision (et en full-duplex il n'y a plus de collision), alors qu'un concentrateur (hub) partage un seul domaine entre tous ses ports.",
    say: "Un switch 24 ports crée 24 domaines de collision, un par port, contrairement à un ancien hub qui rassemble tous les ports dans un seul domaine."
  },
  // 19 (i)
  {
    q: "Quelle est la taille standard du MTU Ethernet, en octets ?",
    ex: "Le MTU Ethernet standard est de 1500 octets. Les trames Jumbo montent généralement à 9000 octets dans les datacenters et réseaux de stockage (SAN/iSCSI).",
    say: "Le MTU Ethernet standard est de 1500 octets, tandis que les trames Jumbo peuvent monter jusqu'à 9000 octets dans les datacenters ou les réseaux de stockage."
  },
  // 20 (i)
  {
    q: "Quelle est la valeur du MSS TCP pour un MTU de 1500 octets (en IPv4 sans options) ?",
    ex: "MSS = 1500 octets − 20 octets d'en-tête IPv4 − 20 octets d'en-tête TCP = 1460 octets de données utiles par segment.",
    say: "Avec un MTU de 1500 octets en IPv4, le MSS TCP vaut 1460 octets après avoir retiré 20 octets d'en-tête IP et 20 octets d'en-tête TCP."
  },
  // 21 (m)
  {
    q: "Un ping avec l'option DF (Don't Fragment) passe à 1472 octets mais échoue à 1473. Quel est le MTU sur le chemin ?",
    c: "1500",
    w: [
      "1472",
      "1473",
      "1518"
    ],
    ex: "Le drapeau DF interdit la fragmentation (sous Windows : `ping -f -l 1472`). 1472 octets de données + 8 octets d'en-tête ICMP + 20 octets d'en-tête IP = 1500 octets. C'est la méthode utilisée pour repérer un goulot MTU dans un tunnel VPN.",
    say: "Si un ping sans fragmentation passe à 1472 octets, le MTU du chemin vaut 1500 octets en ajoutant 8 octets d'en-tête ICMP et 20 octets d'en-tête IP."
  },
  // 22 (mC)
  {
    q: "À travers un VPN, les petites pages web s'ouvrent mais les gros transferts se figent. Quelle est votre première hypothèse ?",
    c: "Un problème de MTU / PMTUD : le message ICMP « Fragmentation needed » est bloqué en chemin",
    w: [
      "Un serveur DNS mal configuré",
      "Un conflit d'adresse IP dupliquée",
      "Un masque de sous-réseau erroné"
    ],
    ex: "Correctifs classiques : activer le MSS clamping (`ip tcp adjust-mss`), autoriser ICMP type 3 code 4 sur les pare-feu ou abaisser le MTU de l'interface tunnel.",
    say: "Quand les petites requêtes passent dans un VPN mais que les gros flux se figent, je vérifie tout de suite le MTU, le MSS clamping et le filtrage d'ICMP type trois code quatre."
  },
  // 23 (m)
  {
    q: "Quelle norme et quel support faut-il pour une liaison à 10 Gbit/s sur 10 km ?",
    c: "10GBASE-LR sur fibre optique monomode (SMF)",
    w: [
      "10GBASE-SR sur fibre optique multimode (MMF)",
      "10GBASE-T sur câble cuivre Cat6a",
      "1000BASE-SX"
    ],
    ex: "LR (Long Reach) fonctionne au laser sur fibre monomode (SMF) jusqu'à 10 km. SR (Short Reach) utilise de la fibre multimode jusqu'à 300–400 m environ.",
    say: "Pour transporter dix gigabits par seconde sur dix kilomètres, on utilise des modules 10G Base LR sur fibre optique monomode, car le multimode reste limité à quelques centaines de mètres."
  },
  // 24 (i — original raw[2] contains Russian "100 м")
  {
    q: "Quelle est la longueur maximale d'un segment en paire torsadée cuivre 1000BASE-T, en mètres ?",
    a: [
      "100",
      "100 m",
      "100 mètres"
    ],
    ex: "Sur câble cuivre RJ45, la limite standard est toujours de 100 mètres (90 m de câblage horizontal fixe + 10 m de cordons de brassage).",
    say: "La distance maximale d'un lien Ethernet en paire torsadée cuivre est de 100 mètres, répartis entre 90 mètres de câblage fixe et 10 mètres de cordons."
  },
  // 25 (m)
  {
    q: "Quelle norme PoE fournit jusqu'à 30 W par port ?",
    c: "802.3at (PoE+)",
    w: [
      "802.3af",
      "802.3bt",
      "802.1X"
    ],
    ex: "802.3af (PoE) délivre jusqu'à 15,4 W, 802.3at (PoE+) jusqu'à 30 W, et 802.3bt (PoE++) 60 ou 90 W. Les bornes Wi-Fi 6/7 et caméras PTZ exigent souvent du PoE+ ou bt — sans oublier le budget PoE global du switch.",
    say: "La norme 802.3at, appelée PoE plus, fournit jusqu'à 30 watts par port, contre 15 watts pour 802.3af et jusqu'à 90 watts pour 802.3bt."
  },
  // 26 (mC)
  {
    q: "Un lien est très lent et les compteurs d'interface affichent des « late collisions » et des erreurs CRC. Quelle en est la cause probable ?",
    c: "Un duplex mismatch : un côté est en full-duplex et l'autre en half-duplex",
    w: [
      "Un mauvais VLAN sur le port",
      "Une boucle Spanning Tree (STP)",
      "Une mauvaise passerelle par défaut"
    ],
    ex: "Correction : activer l'autonégociation des deux côtés (recommandé en Gigabit) ou fixer exactement les mêmes paramètres vitesse/duplex aux deux extrémités.",
    say: "Des late collisions combinées à des erreurs CRC signalent classiquement un duplex mismatch entre un port en full-duplex et l'autre en half-duplex, qu'on résout en réactivant l'autonégociation des deux côtés."
  },
  // 27 (m)
  {
    q: "À quelle couche du modèle OSI fonctionne un concentrateur (hub) ?",
    c: "Couche 1 — Physique",
    w: [
      "Couche 2 — Liaison de données",
      "Couche 3 — Réseau",
      "Un hub ne relève pas du modèle OSI"
    ],
    ex: "Un hub n'analyse aucune adresse : il répète simplement le signal électrique reçu vers tous les autres ports.",
    say: "Un concentrateur ou hub opère uniquement à la couche physique, niveau un, car il se contente de répéter le signal sur tous les ports sans lire les adresses."
  },
  // 28 (m)
  {
    q: "Comment les messages OSPF sont-ils transportés sur le réseau ?",
    c: "Directement encapsulés dans IP, protocole numéro 89",
    w: [
      "Au-dessus d'UDP port 520",
      "Au-dessus de TCP port 179",
      "Directement dans des trames Ethernet sans IP"
    ],
    ex: "Repères à retenir : RIP utilise UDP 520, BGP utilise TCP 179, OSPF tourne directement sur IP protocole 89 et EIGRP sur IP protocole 88.",
    say: "OSPF n'utilise ni TCP ni UDP : il est encapsulé directement dans IP avec le numéro de protocole 89, contrairement à BGP qui tourne sur TCP 179."
  },
  // 29 (m)
  {
    q: "Quel mode de commutation vérifie la somme de contrôle FCS avant de transférer la trame ?",
    c: "Store-and-forward",
    w: [
      "Cut-through",
      "Fragment-free",
      "Flooding"
    ],
    ex: "En store-and-forward, le switch reçoit toute la trame et vérifie le FCS pour écarter les trames corrompues. En cut-through, il transfère dès la lecture de la MAC destination, avec moins de latence mais sans filtrer les erreurs.",
    say: "En mode store-and-forward, le switch attend la réception complète de la trame et contrôle le FCS avant de la transmettre, ce qui bloque les trames corrompues."
  },
  // 30 (mC)
  {
    q: "Dans une PME, les couches cœur (core) et distribution sont fusionnées en un seul niveau. Comment appelle-t-on cette architecture ?",
    c: "Collapsed core (architecture à deux niveaux)",
    w: [
      "Spine-leaf",
      "Maillage complet (full mesh)",
      "Hub-and-spoke"
    ],
    ex: "Le modèle campus classique compte trois couches (accès, distribution, cœur). En PME, fusionner distribution et cœur en une paire de switchs (collapsed core) réduit les coûts et la complexité pour quelques centaines de ports.",
    say: "En PME, on utilise souvent une architecture collapsed core à deux niveaux qui fusionne distribution et cœur pour réduire les coûts tout en gardant de la redondance."
  },
  // 31 (mC)
  {
    q: "À quelle architecture correspond la règle « tout serveur joint n'importe quel autre en exactement deux sauts » ?",
    c: "L'architecture Spine-Leaf en datacenter",
    w: [
      "Le campus trois tiers (accès, distribution, cœur)",
      "La topologie en anneau",
      "La topologie en bus"
    ],
    ex: "L'architecture Spine-Leaf offre une latence faible et prévisible, idéale pour le trafic est-ouest intense entre serveurs de datacenter.",
    say: "L'architecture Spine-Leaf en datacenter garantit que chaque serveur atteint n'importe quel autre en deux sauts avec une latence prévisible, optimisée pour le trafic est-ouest."
  },
  // 32 (m)
  {
    q: "En réseau, l'adressage Anycast consiste à acheminer le trafic vers…",
    c: "Le nœud le plus proche parmi plusieurs serveurs partageant la même adresse IP",
    w: [
      "Tous les hôtes du réseau",
      "Un groupe d'abonnés spécifiques",
      "Un unique hôte précis et isolé"
    ],
    ex: "Le routage BGP dirige le client vers le point de présence le plus proche : c'est ainsi que fonctionnent les serveurs DNS racines ainsi que 8.8.8.8 et 1.1.1.1.",
    say: "Avec Anycast, plusieurs serveurs répartis dans le monde annoncent la même adresse IP et le routage dirige automatiquement chaque utilisateur vers le nœud le plus proche."
  },
  // 33 (i)
  {
    q: "Combien de secondes faut-il pour transférer un fichier de 1 Go sur un lien à 100 Mbit/s (hors surcoût protocole) ? Indiquez uniquement le nombre.",
    ex: "1 Go = 8 Gbit = 8000 Mbit (1 octet = 8 bits). Temps théorique : 8000 / 100 = 80 secondes.",
    say: "Comme un octet vaut huit bits, un fichier d'un gigaoctet pèse huit mille mégabits, ce qui prend théoriquement 80 secondes sur un lien à 100 mégabits par seconde."
  },
  // 34 (m)
  {
    q: "Pour une bonne qualité en téléphonie sur IP (VoIP), la latence aller simple doit rester inférieure à…",
    c: "150 ms",
    w: [
      "15 ms",
      "500 ms",
      "1 s"
    ],
    ex: "Les seuils de référence VoIP (ITU-T G.114) : latence aller simple < 150 ms, gigue (jitter) < 30 ms et perte de paquets < 1 %.",
    say: "Pour assurer une qualité d'appel correcte en VoIP, on vise une latence aller simple inférieure à 150 millisecondes, une gigue sous 30 millisecondes et moins d'un pour cent de perte."
  },
  // 35 (o)
  {
    q: "Remettez dans l'ordre les étapes suivies par un routeur lorsqu'il achemine un paquet.",
    items: [
      "Vérifier le FCS et désencapsuler la trame",
      "Chercher le préfixe le plus long correspondant à l'IP de destination",
      "Décrémenter le TTL de 1",
      "Résoudre l'adresse MAC du prochain saut via ARP",
      "Construire une nouvelle trame avec un nouveau FCS et l'émettre"
    ],
    ex: "Sans NAT, les adresses IP restent inchangées tout au long du trajet, mais la trame de couche 2 est entièrement reconstruite à chaque saut.",
    say: "Le routeur vérifie le FCS, désencapsule la trame, cherche le préfixe le plus long, décrémente le TTL, résout la MAC du prochain saut par ARP puis réémet une nouvelle trame."
  },
  // 36 (mC)
  {
    q: "Qu'est-ce qu'un Gratuitous ARP (ARP gratuit) ?",
    c: "Un équipement annonce spontanément son couple IP/MAC en broadcast, sans avoir reçu de requête",
    w: [
      "Une requête ARP envoyée vers la passerelle par défaut",
      "Une requête ARP restée sans réponse",
      "Une requête ARP qui traverse un routeur"
    ],
    ex: "Le Gratuitous ARP sert à détecter un conflit d'IP au démarrage et à mettre à jour immédiatement les tables MAC des switchs lors d'une bascule HSRP/VRRP.",
    say: "Un Gratuitous ARP est une annonce spontanée d'un équipement diffusant son couple IP et MAC pour détecter un conflit d'adresse ou actualiser les switchs lors d'une bascule HSRP ou VRRP."
  },
  // 37 (q)
  {
    q: "Quelles sont les différences entre les modèles OSI et TCP/IP, et à quoi sert un modèle en couches ?",
    ans: "OSI est un modèle théorique de référence en 7 couches, tandis que TCP/IP est la pile réellement déployée en 4 couches : Accès réseau, Internet, Transport et Application. Les couches 5 à 7 d'OSI sont regroupées dans la couche Application de TCP/IP, et les couches 1 et 2 dans l'Accès réseau. Découper en couches assure l'indépendance entre technologies (on passe du câble au Wi-Fi sans rien changer au navigateur) et structure le dépannage de bas en haut. En pratique, je me repère par l'adressage : MAC en couche 2, IP en couche 3 et port en couche 4.",
    say: "OSI est un modèle théorique en sept couches et TCP IP la pile réelle en quatre couches ; cette séparation garantit l'indépendance technologique et permet de diagnostiquer méthodiquement couche par couche."
  },
  // 38 (q)
  {
    q: "Un poste envoie son premier paquet vers un serveur situé dans un autre sous-réseau. Que se passe-t-il étape par étape ?",
    ans: "Le poste applique son masque à l'IP de destination : voyant que le serveur est dans un autre réseau, il choisit d'envoyer le trafic à sa passerelle par défaut. Il consulte son cache ARP ; si la MAC de la passerelle est absente, il envoie un ARP Request en broadcast et reçoit un ARP Reply en unicast. Il forge ensuite la trame avec la MAC de la passerelle en destination et l'IP du serveur dans le paquet. Le routeur désencapsule la trame, cherche le préfixe le plus long dans sa table de routage, décrémente le TTL, résout la MAC du prochain saut via ARP et réémet une nouvelle trame. Hors NAT, les IP restent fixes de bout en bout tandis que les MAC changent à chaque saut.",
    say: "Le poste détecte que la cible est distante, résout la MAC de la passerelle par ARP, puis chaque routeur cherche la meilleure route, baisse le TTL et réécrit la trame jusqu'au serveur."
  },
  // 39 (qC)
  {
    q: "Pourquoi ne faut-il pas bloquer totalement ICMP sur un pare-feu ?",
    ans: "ICMP ne sert pas seulement au ping : il est indispensable au bon fonctionnement du réseau. En particulier, ICMP type 3 code 4 (« Fragmentation needed ») pilote le Path MTU Discovery (PMTUD) : s'il est filtré, les gros paquets sur un tunnel VPN ou une ligne PPPoE sont silencieusement perdus, créant un « trou noir » MTU. De plus, ICMP type 11 (Time Exceeded) est nécessaire à traceroute. La bonne pratique consiste à filtrer sélectivement : autoriser les types essentiels (3, 11 et les réponses à nos propres requêtes echo), appliquer une limitation de débit (rate limiting) et bloquer si besoin uniquement l'echo-request entrant depuis Internet.",
    say: "Bloquer totalement ICMP casse le Path MTU Discovery qui repose sur le type trois code quatre, provoquant des trous noirs sur les tunnels ; on filtre donc sélectivement avec limitation de débit."
  }
];

globalThis.TFR[2] = [
  // 0..16: генераторы g / gC
  null, // 0 (g: net)
  null, // 1 (g: bc)
  null, // 2 (g: first)
  null, // 3 (g: last)
  null, // 4 (g: hosts)
  null, // 5 (g: mask)
  null, // 6 (g: prefix)
  null, // 7 (g: wild)
  null, // 8 (g: need)
  null, // 9 (g: count)
  null, // 10 (g: same)
  null, // 11 (gC: cls)
  null, // 12 (g: type)
  null, // 13 (g: bin)
  null, // 14 (g: dec)
  null, // 15 (gC: v6)
  null, // 16 (g: v6t)
  // 17 (x)
  {
    q: "Quelles plages d'adresses IPv4 sont privées selon la RFC 1918 ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "10.0.0.0/8",
      "172.16.0.0/12",
      "192.168.0.0/16"
    ],
    w: [
      "169.254.0.0/16",
      "100.64.0.0/10",
      "172.32.0.0/16"
    ],
    ex: "Attention aux pièges : 169.254.0.0/16 correspond à APIPA (link-local), 100.64.0.0/10 au CGNAT opérateur (RFC 6598) et 172.32.0.0/16 est déjà public (la plage privée s'arrête à 172.31.255.255).",
    say: "Les trois plages privées de la RFC 1918 sont 10.0.0.0 en slash 8, 172.16.0.0 en slash 12 jusqu'à 172.31, et 192.168.0.0 en slash 16."
  },
  // 18 (m)
  {
    q: "Un poste affiche l'adresse IP 169.254.23.4. Qu'est-ce que cela signifie ?",
    c: "Le serveur DHCP n'a pas répondu et le poste s'est auto-attribué une adresse APIPA",
    w: [
      "L'adresse a été délivrée normalement par le serveur DHCP",
      "C'est une adresse CGNAT attribuée par l'opérateur",
      "C'est une adresse de boucle locale (loopback)"
    ],
    ex: "Réflexes de diagnostic : vérifier la liaison physique, le VLAN du port sur le switch, le relais DHCP (`ip helper-address`) et l'état/étendue du serveur DHCP.",
    say: "Une adresse en 169.254 indique qu'APIPA s'est déclenché faute de réponse DHCP ; je vérifie alors le lien physique, le VLAN du port, le relais DHCP et le serveur."
  },
  // 19 (i)
  {
    q: "Combien d'adresses utilisables pour les équipements offre un préfixe /31 sur un lien point-à-point (RFC 3021) ?",
    ex: "Cas particulier de la RFC 3021 : sur un lien point-à-point en /31, il n'y a ni adresse réseau ni broadcast, les 2 adresses servent aux deux extrémités afin d'économiser l'IPv4.",
    say: "Selon la RFC 3021, un préfixe slash 31 utilisé sur un lien point-à-point offre deux adresses utilisables, sans adresse de réseau ni broadcast, pour économiser les adresses IPv4."
  },
  // 20 (m)
  {
    q: "Qu'est-ce que le VLSM (Variable Length Subnet Mask) ?",
    c: "Le découpage d'un même bloc d'adresses en sous-réseaux de tailles différentes selon les besoins",
    w: [
      "Un découpage obligatoire en sous-réseaux de taille strictement identique",
      "Un protocole d'attribution automatique d'adresses IP",
      "Une méthode de compression des adresses IPv6"
    ],
    ex: "Le VLSM (masque de sous-réseau de longueur variable) permet d'attribuer à chaque segment juste la taille nécessaire (ex. /24 pour les postes, /30 ou /31 pour les liens inter-routeurs) sans gaspiller d'adresses.",
    say: "Le VLSM permet de découper un même bloc IP en sous-réseaux de tailles différentes afin d'adapter chaque masque au besoin réel sans gaspiller d'adresses."
  },
  // 21 (o)
  {
    q: "Classez dans l'ordre les étapes pour construire un plan d'adressage VLSM.",
    items: [
      "Recenser le nombre d'hôtes nécessaires par segment",
      "Trier les segments du plus grand au plus petit",
      "Choisir pour chacun le préfixe minimal avec une marge d'évolution",
      "Allouer les sous-réseaux de façon contiguë en respectant les bornes de blocs",
      "Consigner réseau, plage utilisable et broadcast dans le tableau IPAM"
    ],
    ex: "On commence toujours par le plus grand sous-réseau : sinon, les blocs ne sont pas alignés sur leurs multiples et on crée de la fragmentation ou des chevauchements.",
    say: "Pour bâtir un plan VLSM, on recense les besoins, on trie du plus grand segment au plus petit, on choisit chaque masque avec marge, puis on alloue proprement dans l'IPAM."
  },
  // 22 (mC)
  {
    q: "Quelle est la route résumée (agrégée) couvrant 10.1.0.0/24, 10.1.1.0/24, 10.1.2.0/24 et 10.1.3.0/24 ?",
    c: "10.1.0.0/22",
    w: [
      "10.1.0.0/23",
      "10.1.0.0/21",
      "10.1.0.0/16"
    ],
    ex: "Le troisième octet varie de 0 à 3 (soit 4 réseaux /24), ce qui représente 2 bits de poids faible : 24 − 2 = /22.",
    say: "Quatre sous-réseaux contigus en slash 24, de zéro à trois sur le troisième octet, s'agrègent exactement en une route résumée 10.1.0.0 en slash 22."
  },
  // 23 (mC)
  {
    q: "Pourquoi configure-t-on une route résumée pointant vers Null0 sur un routeur de bordure ?",
    c: "Pour rejeter le trafic vers les sous-réseaux inexistants de l'agrégat et éviter les boucles de routage",
    w: [
      "Pour accélérer la convergence OSPF",
      "Pour activer la traduction NAT",
      "Pour masquer le routeur face à traceroute"
    ],
    ex: "Sans route de rejet vers Null0, un paquet destiné à un trou dans l'agrégat suivrait la route par défaut et risquerait de tourner en boucle entre routeurs.",
    say: "Une route agrégée vers Null zéro sur un routeur de bordure supprime le trafic destiné aux sous-réseaux absents de l'agrégat, ce qui empêche toute boucle de routage avec la route par défaut."
  },
  // 24 (m)
  {
    q: "Quelle est la différence entre le PAT (NAT overload) et le NAT statique ?",
    c: "Le PAT traduit plusieurs adresses privées vers une seule adresse publique en distinguant les sessions par leurs ports",
    w: [
      "Le PAT ne modifie que les adresses MAC",
      "Le PAT fonctionne uniquement pour les connexions entrantes",
      "Le PAT est strictement identique au NAT statique"
    ],
    ex: "Le NAT statique établit une correspondance fixe 1 pour 1, utilisée pour exposer un serveur ; le PAT permet à tout un réseau interne de sortir sur Internet via une unique IP publique.",
    say: "Alors que le NAT statique lie durablement une IP privée à une IP publique pour exposer un serveur, le PAT partage une seule IP publique entre tous les postes grâce aux ports."
  },
  // 25 (m)
  {
    q: "Comment qualifier correctement le rôle du NAT en matière de sécurité ?",
    c: "Le NAT n'est pas un mécanisme de sécurité ; c'est le pare-feu et sa politique de filtrage qui protègent le réseau",
    w: [
      "Le NAT remplace entièrement un pare-feu",
      "Le NAT chiffre automatiquement le trafic réseau",
      "Le NAT protège les utilisateurs contre le phishing"
    ],
    ex: "Le blocage des connexions entrantes non sollicitées n'est qu'un effet secondaire de la table de traduction NAT. La sécurité repose sur une politique de filtrage explicite sur le pare-feu.",
    say: "Le NAT n'est pas un outil de sécurité et ne remplace jamais un pare-feu ; le filtrage explicite des flux reste indispensable, notamment dès qu'on déploie IPv6."
  },
  // 26 (i)
  {
    q: "Quel port UDP est utilisé par NAT-T (NAT Traversal) pour IPsec ?",
    ex: "La négociation IKE démarre sur UDP 500 ; lorsqu'un NAT est détecté sur le trajet, le trafic ESP est encapsulé dans UDP 4500.",
    say: "Pour traverser un équipement NAT avec IPsec, la fonction NAT Traversal encapsule le trafic ESP dans le port UDP 4500 après la négociation IKE sur UDP 500."
  },
  // 27 (mC)
  {
    q: "Un utilisateur interne tente d'accéder à un serveur de l'entreprise via son IP publique, mais la connexion échoue. Quelle fonction manque-t-il (et quelle est la meilleure alternative) ?",
    c: "Le Hairpin NAT (NAT loopback), même s'il est plus propre de résoudre le cas via du Split DNS",
    w: [
      "Le Proxy ARP",
      "Le PAT overload",
      "Le CGNAT"
    ],
    ex: "Avec du Split DNS (DNS interne/externe), le DNS interne renvoie directement l'adresse privée du serveur : le flux reste en local sans solliciter le pare-feu ni le NAT.",
    say: "Ce symptôme correspond à l'absence de Hairpin NAT, aussi appelé NAT loopback, mais la solution la plus propre reste le Split DNS pour renvoyer directement l'IP privée en interne."
  },
  // 28 (i)
  {
    q: "Quelle commande Cisco IOS affiche la table des traductions NAT actives ?",
    ex: "On complète souvent le diagnostic avec `show ip nat statistics` pour les compteurs et `debug ip nat` en laboratoire.",
    say: "Sur un routeur Cisco IOS, la commande show ip nat translations affiche les traductions actives, et show ip nat statistics permet de contrôler les compteurs."
  },
  // 29 (m)
  {
    q: "Quelle longueur de préfixe de sous-réseau est requise pour le fonctionnement de SLAAC en IPv6 ?",
    c: "/64",
    w: [
      "/48",
      "/56",
      "/128"
    ],
    ex: "Les 64 bits de poids faible forment l'identifiant d'interface. Un site reçoit typiquement un /48 ou un /56 de l'opérateur, qu'il découpe ensuite en sous-réseaux /64.",
    say: "L'autoconfiguration SLAAC en IPv6 impose un préfixe slash 64 par sous-réseau afin de laisser 64 bits à l'identifiant d'interface, à partir d'un bloc opérateur en slash 48 ou slash 56."
  },
  // 30 (m)
  {
    q: "Par quel mécanisme le broadcast IPv4 a-t-il été remplacé en IPv6 ?",
    c: "Le multicast (par exemple ff02::1 pour tous les nœuds du lien)",
    w: [
      "L'anycast",
      "Le broadcast a été conservé à l'identique",
      "Un envoi unicast individuel vers chaque hôte"
    ],
    ex: "Le broadcast n'existe plus du tout en IPv6 : les découvertes locales (dont NDP qui remplace ARP) s'appuient sur le multicast ICMPv6.",
    say: "Le broadcast n'existe plus en IPv6 : il est remplacé par des groupes multicast dédiés, comme l'adresse des nœuds locaux utilisée par le protocole NDP."
  },
  // 31 (x)
  {
    q: "Quels messages font partie du protocole NDP (Neighbor Discovery Protocol) en IPv6 ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "Router Solicitation / Router Advertisement (RS / RA)",
      "Neighbor Solicitation / Neighbor Advertisement (NS / NA)",
      "Redirect"
    ],
    w: [
      "ARP Request",
      "DHCP Discover",
      "IGMP Join"
    ],
    ex: "NDP fonctionne au-dessus d'ICMPv6 et remplace à la fois ARP, ICMP Redirect et une partie du rôle d'autoconfiguration de DHCP.",
    say: "Le protocole NDP en IPv6 s'appuie sur cinq messages ICMPv6 : Router Solicitation, Router Advertisement, Neighbor Solicitation, Neighbor Advertisement et Redirect."
  },
  // 32 (mC)
  {
    q: "Que signifie le drapeau M (Managed) dans un message IPv6 Router Advertisement (RA) ?",
    c: "L'hôte doit obtenir son adresse IPv6 auprès d'un serveur DHCPv6 (mode stateful)",
    w: [
      "Seuls les serveurs DNS doivent être récupérés via DHCPv6",
      "Le routeur s'annonce comme passerelle par défaut",
      "L'hôte doit obligatoirement générer son adresse en EUI-64"
    ],
    ex: "M = Managed (adresse et options fournies par DHCPv6 stateful). O = Other (adresse générée par SLAAC, mais DNS et autres options récupérés en DHCPv6 stateless).",
    say: "Dans un Router Advertisement IPv6, le drapeau M indique au poste de demander son adresse à un serveur DHCPv6 stateful, tandis que le drapeau O concerne uniquement les options comme le DNS."
  },
  // 33 (mC)
  {
    q: "Quel identifiant d'interface EUI-64 obtient-on à partir de l'adresse MAC 00:50:56:ab:cd:ef ?",
    c: "0250:56ff:feab:cdef",
    w: [
      "0050:56ff:feab:cdef",
      "0250:56ab:cdef:fffe",
      "fe80:0050:56ab:cdef"
    ],
    ex: "Règle EUI-64 : on coupe la MAC en deux pour insérer `ff:fe` au milieu, puis on inverse le 7e bit (bit U/L) du premier octet : 00 devient 02.",
    say: "Pour construire un identifiant EUI-64 à partir d'une adresse MAC, on insère FF FE au milieu puis on inverse le septième bit du premier octet, ce qui change zéro zéro en zéro deux."
  },
  // 34 (mC)
  {
    q: "Pourquoi laisser IPv6 actif mais non maîtrisé dans un réseau Windows représente-t-il un risque de sécurité ?",
    c: "Un attaquant peut répondre avec un faux DHCPv6/DNS (attaque mitm6) et détourner l'authentification en contournant les règles IPv4",
    w: [
      "IPv6 ralentit systématiquement les échanges réseau par rapport à IPv4",
      "IPv6 désactive automatiquement le pare-feu Windows",
      "IPv6 empêche le serveur DHCP IPv4 de distribuer des baux"
    ],
    ex: "Sous Windows, IPv6 est actif et prioritaire par défaut. Protections : activer RA Guard et DHCPv6 Guard sur les switchs, écrire des règles pare-feu IPv6 et superviser (ne pas désactiver aveuglément sans valider les impacts Windows).",
    say: "Sur un réseau Windows où IPv6 est oublié, un attaquant peut utiliser mitm6 pour pousser un faux DNS en DHCPv6 et capter le trafic ; on s'en protège avec RA Guard et DHCPv6 Guard."
  },
  // 35 (m)
  {
    q: "Quel mécanisme de transition vers IPv6 est le plus courant en entreprise ?",
    c: "Le Dual Stack : faire coexister IPv4 et IPv6 simultanément",
    w: [
      "Teredo",
      "6to4",
      "NAT64 seul"
    ],
    ex: "Le Dual Stack est la norme en entreprise. Les tunnels et traducteurs (NAT64/464XLAT) servent plutôt aux cas spécifiques, comme les réseaux mobiles IPv6-only.",
    say: "En entreprise, le mécanisme de transition privilégié est le Dual Stack, qui fait fonctionner IPv4 et IPv6 en parallèle, les traducteurs comme NAT64 restant réservés à des cas ciblés."
  },
  // 36 (q)
  {
    q: "Expliquez pas à pas comment vous calculez l'adresse réseau et le broadcast de 10.20.77.5/21.",
    ans: "Un préfixe /21 correspond au masque 255.255.248.0. L'octet intéressant est le troisième, avec un pas de bloc de 256 − 248 = 8. Les blocs du troisième octet avancent de 8 en 8 : 0, 8, 16 … 64, 72, 80. Comme 77 se situe dans la tranche 72 à 79, l'adresse réseau est 10.20.72.0, le broadcast est 10.20.79.255, et les hôtes utilisables vont de 10.20.72.1 à 10.20.79.254, soit 2^11 − 2 = 2046 hôtes.",
    say: "En slash 21, le masque vaut 255.255.248.0 avec un pas de huit sur le troisième octet : 77 tombe entre 72 et 79, donnant le réseau 10.20.72.0 et le broadcast 10.20.79.255."
  },
  // 37 (q)
  {
    q: "Expliquez la différence entre NAT statique, NAT dynamique et PAT, ainsi que leurs cas d'usage.",
    ans: "Le NAT statique associe de façon permanente une adresse privée et une adresse publique (1:1) : il sert surtout à publier un serveur vers l'extérieur. Le NAT dynamique attribue temporairement une adresse libre issue d'un pool d'IP publiques, ce qui reste assez rare aujourd'hui. Le PAT (NAT overload ou masquerade) traduit de nombreuses adresses privées derrière une seule IP publique en distinguant les sessions par le port source : c'est ainsi qu'un site entier accède à Internet avec une seule IP. La redirection de ports (port forwarding / DNAT) est un cas ciblé de NAT statique sur un port précis. Enfin, le NAT ne remplace jamais un pare-feu, et IPsec traverse le NAT grâce au NAT-T sur UDP 4500.",
    say: "Le NAT statique relie une IP privée à une IP publique pour publier un serveur, le NAT dynamique pioche dans un pool, et le PAT partage une seule IP publique grâce aux ports."
  },
  // 38 (qC)
  {
    q: "Expliquez comment un hôte IPv6 obtient son adresse réseau sans serveur DHCP.",
    ans: "Grâce à SLAAC (Stateless Address Autoconfiguration). L'hôte génère d'abord son adresse link-local en fe80::/64 et vérifie son unicité via DAD (Duplicate Address Detection, avec Neighbor Solicitation). Il envoie ensuite un Router Solicitation vers ff02::2 ; le routeur répond par un Router Advertisement contenant le préfixe /64 et les drapeaux. L'hôte complète ce préfixe avec son identifiant d'interface (dérivé en EUI-64 ou aléatoire avec les privacy extensions), refait un DAD puis active l'adresse. Sa passerelle par défaut devient l'adresse link-local du routeur. Si le drapeau O est levé dans le RA, le DNS vient d'un DHCPv6 stateless ; si le drapeau M est levé, l'adresse vient d'un DHCPv6 stateful. Le DNS peut aussi être annoncé directement dans le RA via l'option RDNSS.",
    say: "Avec SLAAC, l'hôte IPv6 crée d'abord son adresse link-local vérifiée par DAD, envoie un Router Solicitation puis combine le préfixe slash 64 reçu du routeur avec son identifiant d'interface."
  }
];
