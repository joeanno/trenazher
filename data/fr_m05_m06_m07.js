/* Version francaise des cartes du Module 5 (34 cartes), du Module 6 (27 cartes) et du Module 7 (22 cartes).
   Les index correspondent strictement a l'ordre des cartes dans data/m05.js, data/m06.js et data/m07.js (les ID SM-2 ne changent pas). */
globalThis.TFR = globalThis.TFR || {};

/* Module 5 (0..33) : Routage — statique, OSPF, BGP, FHRP, VRF, PBR */
globalThis.TFR[5] = [
  {
    q: "Dans quel ordre un routeur sélectionne-t-il une route ?",
    items: [
      "Le préfixe le plus long (longest prefix match)",
      "La plus petite distance administrative (AD)",
      "La plus petite métrique du protocole"
    ],
    ex: "La longueur du préfixe prime toujours sur la source de la route : un /24 appris par RIP l'emporte sur un /16 configuré en statique.",
    say: "Un routeur sélectionne d'abord le préfixe le plus long, puis la plus petite distance administrative en cas d'égalité, et enfin la plus faible métrique au sein du même protocole."
  },
  {
    q: "La table de routage contient 10.0.0.0/8 via R2, 10.1.0.0/16 via R3 et 10.1.1.0/24 via R4. Vers quel routeur part un paquet destiné à 10.1.1.50 ?",
    c: "R4",
    w: [
      "R2",
      "R3",
      "Par la route par défaut"
    ],
    ex: "Le routeur applique la règle du préfixe le plus long (longest prefix match) : 10.1.1.50 correspond aux trois réseaux, mais /24 est le plus précis, donc R4. L'AD et la métrique ne sont comparées qu'à longueur de préfixe égale.",
    say: "Le paquet part vers R4 grâce à la règle du préfixe le plus long : 10.1.1.50 appartient aux trois réseaux, mais le préfixe en slash 24 est le plus spécifique."
  },
  {
    q: "Quelle est la distance administrative (AD) par défaut d'une route statique sur Cisco ?",
    ex: "La distance administrative (AD) mesure la fiabilité d'une source de routage (plus elle est basse, mieux c'est) : connecté = 0, statique = 1, eBGP = 20, OSPF = 110, RIP = 120. Une route statique avec une AD supérieure à 110 sert de route de secours (floating static).",
    say: "Sur Cisco, une route statique a une distance administrative de 1 par défaut, juste derrière les réseaux directement connectés qui valent 0."
  },
  {
    q: "Quelle est la distance administrative (AD) du protocole OSPF ?",
    ex: "OSPF a une AD de 110. À titre de comparaison : EIGRP interne = 90, IS-IS = 115, RIP = 120. Si un même préfixe est appris à la fois par OSPF et par RIP, seule la route OSPF est installée dans la table.",
    say: "La distance administrative d'OSPF est de 110, ce qui le rend prioritaire sur IS-IS à 115 et sur RIP à 120 pour un même préfixe."
  },
  {
    q: "Quelle est la distance administrative (AD) d'eBGP ?",
    ex: "eBGP a une AD de 20 : les routes reçues d'un AS voisin sont jugées plus fiables que les protocoles IGP. À l'inverse, iBGP vaut 200 pour laisser les protocoles internes (OSPF, EIGRP) l'emporter en interne.",
    say: "eBGP a une distance administrative de 20, alors que iBGP vaut 200 afin que les protocoles de routage internes restent prioritaires à l'intérieur de l'AS."
  },
  {
    q: "Quelle est la distance administrative (AD) d'EIGRP interne ?",
    ex: "EIGRP interne vaut 90, EIGRP externe (routes redistribuées) vaut 170 et une route résumée vaut 5. Protocole d'origine Cisco, on lui préfère généralement OSPF dans les réseaux multi-constructeurs.",
    say: "EIGRP interne a une distance administrative de 90, contre 170 pour les routes EIGRP externes et 5 pour les routes résumées."
  },
  {
    q: "Qu'est-ce qu'une route statique flottante (floating static route) ?",
    c: "Une route statique de secours configurée avec une AD supérieure à la route principale : elle ne s'active que si la route principale disparaît",
    w: [
      "Une route dont le prochain saut (next-hop) change automatiquement chaque minute",
      "Une route redirigeant le trafic vers l'interface Null0",
      "Une route statique réservée uniquement à IPv6"
    ],
    ex: "Exemple : `ip route 0.0.0.0 0.0.0.0 198.51.100.1 10` pour basculer vers un second opérateur uniquement en cas de perte de la route principale.",
    say: "Une floating static route est une route statique de secours dotée d'une distance administrative plus élevée que la route principale, qui n'entre dans la table qu'en cas de panne de celle-ci."
  },
  {
    q: "Quelle commande Cisco IOS configure une route par défaut via le next-hop 203.0.113.1 ?",
    ex: "Elle apparaît dans la table de routage sous la forme `S* 0.0.0.0/0`, indiquant la passerelle de dernier recours (gateway of last resort).",
    say: "Pour configurer une route par défaut sur Cisco, on saisit ip route 0.0.0.0 0.0.0.0 suivi de l'adresse du prochain saut, ici 203.0.113.1."
  },
  {
    q: "À quelle famille de protocoles de routage appartient OSPF ?",
    c: "À état de liens (link-state) : chaque routeur connaît la carte complète de sa zone et calcule les plus courts chemins avec l'algorithme de Dijkstra",
    w: [
      "À vecteur de distance (distance vector)",
      "À vecteur de chemin (path vector)",
      "Protocole hybride propriétaire Cisco"
    ],
    ex: "Les routeurs échangent des LSA pour bâtir une base topologique (LSDB) identique dans la zone, puis calculent indépendamment l'arbre des plus courts chemins via Dijkstra (SPF). RIP est distance vector et BGP est path vector.",
    say: "OSPF est un protocole à état de liens : les routeurs échangent des LSA pour partager la même carte de la zone, puis calculent les plus courts chemins grâce à l'algorithme de Dijkstra."
  },
  {
    q: "Comment OSPF calcule-t-il sa métrique (le coût / cost) ?",
    c: "Bande passante de référence (reference bandwidth) divisée par la bande passante de l'interface",
    w: [
      "Le nombre de sauts (hop count)",
      "Le délai cumulé combiné à la fiabilité",
      "La longueur de l'attribut AS_PATH"
    ],
    ex: "Par défaut, la bande passante de référence est fixée à 100 Mbit/s, ce qui donne un coût de 1 aussi bien au 100 Mbit/s qu'au 1 Gbit/s ou 10 Gbit/s : en production, on la relève à 10 000 ou 100 000 Mbit/s.",
    say: "Le coût OSPF se calcule en divisant la bande passante de référence par le débit de l'interface ; comme la référence par défaut vaut 100 mégabits par seconde, on la relève sur les réseaux gigabit et 10 gigabits."
  },
  {
    q: "Quels paramètres doivent impérativement concorder entre deux routeurs OSPF pour former un voisinage ? (plusieurs réponses)",
    c: [
      "L'identifiant de zone (Area)",
      "Les timers Hello et Dead",
      "Le masque de sous-réseau",
      "L'authentification"
    ],
    w: [
      "Le Router ID",
      "Le nom d'hôte (hostname)",
      "La version d'IOS"
    ],
    ex: "À l'inverse, le Router ID doit être strictement unique par routeur. Le MTU doit également correspondre, sinon le voisinage reste bloqué à l'état ExStart.",
    say: "Pour monter un voisinage OSPF, les deux routeurs doivent partager la même zone, les mêmes timers Hello et Dead, le même masque de sous-réseau et la même authentification, ainsi qu'un MTU identique, tandis que le Router ID doit être unique."
  },
  {
    q: "Remettez dans l'ordre les états d'établissement d'un voisinage OSPF.",
    items: [
      "Down",
      "Init",
      "2-Way",
      "ExStart",
      "Exchange",
      "Loading",
      "Full"
    ],
    ex: "Un blocage persistant en ExStart ou Exchange signale le plus souvent une incompatibilité de MTU entre les deux interfaces.",
    say: "Un voisinage OSPF passe successivement par les états Down, Init, 2-Way, ExStart, Exchange, Loading et enfin Full."
  },
  {
    q: "Deux voisins OSPF restent bloqués à l'état ExStart. Quelle est la cause la plus probable ?",
    c: "Une incohérence de MTU entre les interfaces",
    w: [
      "Des Router ID différents",
      "Des noms d'hôte (hostname) différents",
      "L'absence de route par défaut"
    ],
    ex: "La vraie correction consiste à aligner le MTU des deux côtés ; en contournement temporaire uniquement, on peut utiliser `ip ospf mtu-ignore`.",
    say: "Si deux voisins OSPF restent bloqués en ExStart, la cause la plus fréquente est une différence de MTU qu'il faut aligner des deux côtés."
  },
  {
    q: "Comment le Router ID OSPF est-il élu s'il n'est pas configuré manuellement ?",
    c: "La plus haute adresse IP d'interface loopback active, sinon la plus haute IP d'interface physique active",
    w: [
      "La plus petite adresse MAC du routeur",
      "De manière aléatoire au démarrage",
      "À partir du numéro de processus OSPF"
    ],
    ex: "Ordre de priorité : commande `router-id`, sinon plus grande IP de loopback up, sinon plus grande IP d'interface physique up. Comme le Router ID est fixé au démarrage du processus, on le définit manuellement pour garantir la stabilité.",
    say: "S'il n'est pas fixé manuellement avec la commande router-id, le Router ID OSPF prend la plus haute adresse IP de loopback active, ou à défaut la plus haute IP d'interface active."
  },
  {
    q: "Pourquoi OSPF élit-il un DR (Designated Router) et un BDR sur un segment broadcast ?",
    c: "Pour éviter de former une adjacence complète entre tous les routeurs du segment (maillage complet)",
    w: [
      "Pour désigner le Root Bridge Spanning Tree",
      "Pour élire la passerelle par défaut des postes utilisateurs",
      "Pour chiffrer les paquets LSA"
    ],
    ex: "L'élection se fait selon la plus haute priorité OSPF de l'interface, puis le plus grand Router ID. Une priorité de 0 empêche définitivement un routeur de devenir DR ou BDR.",
    say: "Sur un segment broadcast, OSPF élit un DR et un BDR pour centraliser l'échange des LSA et éviter un maillage complet d'adjacences entre tous les routeurs."
  },
  {
    q: "Quelle règle d'architecture s'impose à toutes les zones (areas) OSPF ?",
    c: "Elles doivent toutes être connectées à la zone backbone (Area 0)",
    w: [
      "Chaque zone impose un processus OSPF distinct",
      "Un routeur change de Router ID dans chaque zone",
      "Les zones ne peuvent être reliées que via BGP"
    ],
    ex: "Les routeurs ABR (Area Border Router) se situent à la frontière entre l'Area 0 et les autres zones, et permettent de résumer les routes inter-zones.",
    say: "En OSPF multi-zones, toutes les zones doivent être rattachées à l'Area 0, dite backbone, via des routeurs de bordure appelés ABR."
  },
  {
    q: "Quel type de LSA un routeur ABR génère-t-il pour annoncer les routes entre zones OSPF ?",
    c: "Type 3 (Summary LSA)",
    w: [
      "Type 1 (Router LSA)",
      "Type 2 (Network LSA)",
      "Type 5 (External LSA)"
    ],
    ex: "Type 1 = chaque routeur dans sa zone, Type 2 = le DR sur un segment multi-accès, Type 3 = l'ABR entre zones, Type 5 = l'ASBR pour les routes externes, Type 7 = routes externes dans une zone NSSA.",
    say: "L'ABR génère des LSA de type 3, dits Summary, pour propager les préfixes d'une zone OSPF vers une autre."
  },
  {
    q: "À quoi sert la commande passive-interface en OSPF ?",
    c: "Annoncer le sous-réseau de l'interface dans OSPF sans envoyer de paquets Hello côté utilisateurs, empêchant tout équipement tiers de devenir voisin",
    w: [
      "Désactiver complètement l'interface réseau",
      "Accélérer directement la convergence SPF",
      "Résumer automatiquement les routes de l'interface"
    ],
    ex: "Bonne pratique de sécurisation : activer `passive-interface default` puis retirer le mode passif (`no passive-interface`) uniquement sur les liens de transit vers les autres routeurs.",
    say: "La commande passive-interface permet d'annoncer un réseau dans OSPF sans envoyer de paquets Hello vers les utilisateurs ; on configure passive-interface default puis no passive uniquement sur les liens inter-routeurs."
  },
  {
    q: "Quelle commande Cisco IOS affiche la liste des voisins OSPF et leur état ?",
    ex: "Commandes complémentaires indispensables : `show ip ospf interface brief`, `show ip ospf database` et `show ip route ospf`.",
    say: "Sur Cisco IOS, la commande show ip ospf neighbor permet de vérifier la liste des voisins OSPF et de s'assurer qu'ils sont bien à l'état Full."
  },
  {
    q: "Sur quel protocole de transport BGP fonctionne-t-il ?",
    c: "TCP port 179",
    w: [
      "UDP port 179",
      "Protocole IP numéro 89",
      "UDP port 520"
    ],
    ex: "BGP établit une session TCP sur le port 179 pour bénéficier de la livraison fiable de TCP. En comparaison : OSPF repose directement sur IP (protocole 89), EIGRP sur IP (protocole 88) et RIP sur UDP 520.",
    say: "BGP s'appuie sur le protocole TCP port 179 pour disposer d'un transport fiable, contrairement à OSPF qui tourne directement au-dessus d'IP avec le numéro de protocole 89."
  },
  {
    q: "Selon quel principe BGP choisit-il le meilleur chemin ?",
    c: "Selon des politiques de routage basées sur les attributs de chemin (LOCAL_PREF, AS_PATH, MED, etc.)",
    w: [
      "Uniquement selon la plus faible latence",
      "Uniquement selon la bande passante de l'interface",
      "Selon le nombre de sauts internes dans l'AS"
    ],
    ex: "BGP est un protocole path vector conçu pour le contrôle politique et contractuel du trafic entre systèmes autonomes, et non pour une simple métrique de vitesse.",
    say: "BGP est un protocole à vecteur de chemin qui choisit ses routes selon des politiques et des attributs comme LOCAL_PREF, AS_PATH et MED, plutôt que la seule bande passante."
  },
  {
    q: "Quel attribut BGP utilise-t-on principalement pour piloter le trafic sortant de son propre AS ?",
    c: "LOCAL_PREF (plus la valeur est élevée, plus le chemin est préféré)",
    w: [
      "MED",
      "L'AS_PATH prepending",
      "L'attribut Origin"
    ],
    ex: "LOCAL_PREF est propagé uniquement au sein de l'AS pour choisir la sortie préférée. Pour influencer le trafic entrant, on utilise plutôt l'AS_PATH prepending, le MED ou les BGP communities de l'opérateur.",
    say: "On pilote le trafic sortant de son système autonome grâce à l'attribut LOCAL_PREF, où la valeur la plus élevée est prioritaire dans tout l'AS."
  },
  {
    q: "Comment rendre le trafic entrant via un opérateur secondaire (FAI 2) moins attractif en BGP ?",
    c: "Appliquer de l'AS_PATH prepending sur les préfixes annoncés au FAI 2",
    w: [
      "Augmenter le LOCAL_PREF côté FAI 2",
      "Augmenter l'attribut Weight localement",
      "Désactiver les sessions iBGP"
    ],
    ex: "En répétant son propre numéro d'AS dans les annonces vers le FAI 2, le chemin paraît plus long vu d'Internet, qui privilégie alors le FAI 1.",
    say: "Pour décourager le trafic entrant via un opérateur secondaire, on utilise l'AS_PATH prepending en répétant son propre numéro d'AS dans les annonces envoyées à cet opérateur."
  },
  {
    q: "Pourquoi iBGP nécessite-t-il un maillage complet (full mesh) ou un Route Reflector ?",
    c: "Par règle de split horizon iBGP, une route apprise d'un pair iBGP n'est jamais réannoncée à un autre pair iBGP",
    w: [
      "Parce qu'iBGP ne fonctionne pas sur TCP",
      "Parce que RPKI l'impose techniquement",
      "Pour éviter les boucles Spanning Tree"
    ],
    ex: "Le split horizon iBGP empêche les boucles au sein de l'AS ; le Route Reflector (ou les confédérations) évite de devoir maintenir un maillage complet entre tous les routeurs.",
    say: "En iBGP, la règle de split horizon interdit de réannoncer une route apprise d'un voisin iBGP à un autre voisin iBGP, ce qui impose un maillage complet ou le déploiement d'un Route Reflector."
  },
  {
    q: "Quels mécanismes protègent contre le détournement de préfixes BGP (BGP hijacking) ?",
    c: "RPKI et les ROA, le filtrage strict des préfixes et la supervision des annonces",
    w: [
      "SNMPv3",
      "L'option HSRP preempt",
      "Le DHCP snooping"
    ],
    ex: "Un objet ROA (Route Origin Authorization) signé par RPKI atteste cryptographiquement quel AS est autorisé à annoncer un préfixe donné.",
    say: "On se protège du BGP hijacking grâce à RPKI et aux enregistrements ROA, combinés au filtrage strict des préfixes et à la surveillance des annonces."
  },
  {
    q: "À quoi servent les protocoles FHRP tels que HSRP ou VRRP ?",
    c: "Fournir une adresse IP et une adresse MAC virtuelles de passerelle partagées entre deux routeurs pour assurer la redondance de passerelle des postes",
    w: [
      "Répartir la charge des serveurs DNS",
      "Assurer le basculement automatique des serveurs DHCP",
      "Empêcher les boucles de couche 2"
    ],
    ex: "Les postes n'ont qu'une seule passerelle configurée (la VIP) : en cas de défaillance du routeur actif, le routeur de secours reprend instantanément l'IP et la MAC virtuelles.",
    say: "Les protocoles FHRP comme HSRP et VRRP offrent une passerelle virtuelle redondante avec une IP et une MAC partagées, afin qu'un routeur de secours prenne automatiquement le relais en cas de panne."
  },
  {
    q: "Quel protocole FHRP est un standard ouvert (IETF) ?",
    c: "VRRP",
    w: [
      "HSRP",
      "GLBP",
      "PAgP"
    ],
    ex: "HSRP et GLBP sont propriétaires Cisco (GLBP ajoute en plus la répartition de charge active/active entre passerelles). PAgP est un protocole d'agrégation de liens Cisco.",
    say: "VRRP est le protocole FHRP standardisé par l'IETF et interopérable entre constructeurs, alors que HSRP et GLBP sont propriétaires Cisco."
  },
  {
    q: "Le routeur HSRP principal a redémarré et est revenu en ligne, mais il n'a pas repris le rôle Active. Pourquoi ?",
    c: "L'option preempt n'est pas activée (elle est désactivée par défaut en HSRP)",
    w: [
      "Les deux routeurs ont des Router ID différents",
      "Il faut obligatoirement redémarrer le routeur Standby",
      "HSRP ne permet jamais de reprendre le rôle Active"
    ],
    ex: "Il faut ajouter `standby <groupe> preempt` sur le routeur prioritaire pour qu'il reprenne le rôle Active dès son retour.",
    say: "En HSRP, la préemption est désactivée par défaut : il faut configurer l'option preempt sur le routeur principal pour qu'il reprenne automatiquement le rôle actif après un redémarrage."
  },
  {
    q: "À quoi sert le mécanisme de tracking (track) avec HSRP ?",
    c: "Diminuer automatiquement la priorité du routeur actif si son lien montant (uplink) tombe, afin que la passerelle bascule vers l'autre routeur",
    w: [
      "Suivre les adresses MAC des postes clients",
      "Journaliser chaque changement d'état dans Syslog",
      "Accélérer l'envoi des paquets Hello HSRP"
    ],
    ex: "Sans tracking, un routeur dont le lien WAN est coupé reste actif côté LAN et crée un trou noir ; la décrémentation de priorité déclenche la bascule (avec preempt activé).",
    say: "Le tracking en HSRP surveille le lien montant et réduit la priorité du routeur actif en cas de coupure de l'uplink, forçant ainsi la bascule vers le routeur de secours."
  },
  {
    q: "Quelle commande Cisco IOS affiche le résumé de l'état HSRP ?",
    ex: "Elle indique pour chaque interface et groupe : la priorité, le rôle (Active/Standby), l'adresse IP virtuelle (VIP) et le routeur pair.",
    say: "Sur Cisco IOS, la commande show standby brief affiche en un coup d'œil le rôle actif ou standby, la priorité et l'adresse IP virtuelle HSRP."
  },
  {
    q: "Qu'est-ce qu'une VRF (Virtual Routing and Forwarding) ?",
    c: "La virtualisation de plusieurs tables de routage totalement indépendantes sur un même routeur",
    w: [
      "Un type particulier de VLAN étendu",
      "Un protocole de redondance de passerelle par défaut",
      "Un format de paquet LSA en OSPF"
    ],
    ex: "VRF-Lite permet de cloisonner strictement des zones ou des clients sur un même équipement physique sans avoir besoin de MPLS, même avec des plans d'adressage qui se chevauchent.",
    say: "Une VRF permet de faire coexister plusieurs tables de routage isolées sur un même routeur, par exemple pour cloisonner des environnements ou des clients distincts."
  },
  {
    q: "Qu'est-ce que le PBR (Policy-Based Routing) ?",
    c: "Du routage par politique : le choix du chemin s'appuie sur la source, le port ou le protocole, et pas uniquement sur l'IP de destination",
    w: [
      "Une variante de BGP réservée aux opérateurs",
      "Une méthode de résumation automatique des routes",
      "Un protocole de redondance de passerelle"
    ],
    ex: "Exemple courant : acheminer tout le trafic du sous-réseau invités vers un second opérateur Internet dédié, indépendamment de la table de routage principale.",
    say: "Le Policy-Based Routing permet de déroger au routage classique en orientant le trafic selon l'adresse source, le port ou le protocole, par exemple pour diriger le réseau invités vers un second lien Internet."
  },
  {
    q: "Comment un routeur choisit-il la route à utiliser lorsqu'un même préfixe est connu par plusieurs sources ?",
    ans: "Avant tout, le routeur applique la règle du préfixe le plus long (longest prefix match) : un /24 l'emporte toujours sur un /16, quelle que soit la source. Si exactement le même préfixe est appris par plusieurs sources, il retient la plus petite distance administrative (AD) : connecté 0, statique 1, eBGP 20, EIGRP interne 90, OSPF 110, RIP 120, iBGP 200. Au sein d'un même protocole, il compare ensuite la métrique, et en cas d'égalité exacte il effectue de la répartition de charge ECMP. C'est ce mécanisme qui permet de créer une route statique flottante de secours (floating static) avec une AD supérieure au protocole principal.",
    say: "Le routeur choisit d'abord le préfixe le plus long, puis la plus petite distance administrative comme 1 en statique contre 110 en OSPF, puis la plus faible métrique avec équilibrage ECMP en cas d'égalité, ce qui permet aussi les routes statiques flottantes de secours."
  },
  {
    q: "Expliquez le fonctionnement d'OSPF et comment vous le déploieriez dans une entreprise disposant de deux sites.",
    ans: "OSPF est un protocole IGP à état de liens (link-state). Les routeurs découvrent leurs voisins par paquets Hello en multicast sur 224.0.0.5, échangent des LSA pour partager une base topologique (LSDB) identique par zone, puis chacun calcule les plus courts chemins avec l'algorithme de Dijkstra (SPF) sur la base d'un coût calculé depuis la bande passante. Les grands réseaux sont découpés en zones rattachées à l'Area 0 (backbone), avec des ABR pour résumer les routes. Sur deux sites, je placerais les cœurs de réseau et le lien ou tunnel inter-sites en Area 0, je fixerais les Router ID manuellement, j'ajusterais la bande passante de référence, j'activerais `passive-interface default` avec `no passive` uniquement sur les liens de transit, j'activerais l'authentification des voisins et j'injecterais la route par défaut depuis le routeur de sortie via `default-information originate`. Je valide ensuite avec `show ip ospf neighbor` et `show ip route ospf`.",
    say: "OSPF est un protocole à état de liens qui échange des LSA après découverte par Hello et calcule les chemins par Dijkstra selon le coût de bande passante. Sur deux sites, je déploie une Area 0 sur les cœurs et le lien inter-sites avec Router ID manuels, référence de bande passante adaptée, passive-interface par défaut, authentification et contrôle par show ip ospf neighbor."
  }
];

/* Module 6 (0..26) : Perimetre — ACL, pare-feu, DMZ, proxy, VPN, QoS, SD-WAN */
globalThis.TFR[6] = [
  {
    q: "Dans quel ordre une ACL (liste de contrôle d'accès) traite-t-elle un paquet ?",
    c: "De haut en bas jusqu'à la première règle qui correspond, avec un deny any implicite à la fin",
    w: [
      "Elle évalue toutes les règles puis applique la plus restrictive",
      "De bas en haut en partant de la dernière règle",
      "De manière aléatoire selon le protocole"
    ],
    ex: "C'est pour cette raison qu'il faut toujours placer les règles spécifiques au-dessus des règles générales.",
    say: "Une ACL lit ses règles de haut en bas, s'arrête dès la première correspondance et applique un blocage implicite deny any tout à la fin."
  },
  {
    q: "Une ACL contient permit tcp any any eq 80 suivie de deny tcp host 10.10.10.5 any eq 80. L'hôte 10.10.10.5 pourra-t-il accéder à un site HTTP ?",
    c: "Oui, car la première règle a déjà autorisé le trafic",
    w: [
      "Non, une règle deny l'emporte toujours sur une règle permit",
      "Non, à cause du deny implicite en fin de liste",
      "Cela dépend uniquement du sens d'application"
    ],
    ex: "L'ACL s'arrête à la première correspondance : la ligne 1 autorise déjà le port 80 pour tout le monde, donc la ligne 2 n'est jamais évaluée. Les règles spécifiques doivent toujours précéder les règles générales.",
    say: "Oui, l'hôte 10.10.10.5 accédera au site HTTP car l'ACL s'arrête à la première règle qui correspond, ici le permit any en tête de liste."
  },
  {
    q: "Sur quels critères une ACL standard Cisco filtre-t-elle le trafic ?",
    c: "Uniquement sur l'adresse IP source",
    w: [
      "Sur l'IP source, l'IP destination et les ports TCP/UDP",
      "Sur l'adresse MAC source",
      "Sur le nom d'utilisateur Active Directory"
    ],
    ex: "Une ACL étendue (numéros 100 à 199 et 2000 à 2699, ou nommée) filtre quant à elle par protocole, IP source, IP destination et numéros de port.",
    say: "Une ACL standard Cisco ne filtre que sur l'adresse IP source, alors qu'une ACL étendue filtre aussi sur la destination, le protocole et les ports."
  },
  {
    q: "Où place-t-on idéalement une ACL étendue (extended ACL) ?",
    c: "Le plus près possible de la source",
    w: [
      "Le plus près possible de la destination",
      "Uniquement sur l'interface reliée à Internet",
      "Uniquement sur un commutateur d'accès"
    ],
    ex: "Cela évite de faire transiter inutilement du trafic voué à être bloqué. À l'inverse, une ACL standard se place près de la destination, sinon elle risquerait de bloquer tout le trafic légitime de la source vers d'autres destinations.",
    say: "On place une ACL étendue le plus près possible de la source pour stopper le trafic indésirable au plus tôt, et une ACL standard près de la destination."
  },
  {
    q: "Quel est le masque générique (wildcard mask) d'un sous-réseau /24 dans une ACL Cisco ?",
    ex: "Le wildcard est l'inverse du masque de sous-réseau : 255.255.255.255 − 255.255.255.0 = 0.0.0.255. Un bit à 0 impose une correspondance exacte, un bit à 1 accepte n'importe quelle valeur. Exemple : `access-list 10 permit 192.168.1.0 0.0.0.255`.",
    say: "Pour un sous-réseau slash 24, le masque wildcard vaut 0.0.0.255, obtenu en inversant le masque 255.255.255.0."
  },
  {
    q: "Quelle commande Cisco IOS applique l'ACL USERS-IN sur une interface en trafic entrant ?",
    ex: "Règle d'or Cisco IOS : au maximum une seule ACL par interface, par sens (`in` ou `out`) et par protocole (IPv4/IPv6).",
    say: "Dans le contexte de l'interface, on applique l'ACL en entrée avec la commande ip access-group USERS-IN in."
  },
  {
    q: "Quelle est la principale différence entre un pare-feu à états (stateful) et une ACL classique ?",
    c: "Il suit l'état des connexions en cours et autorise automatiquement le trafic retour des sessions légitimes",
    w: [
      "Il opère uniquement en couche 2",
      "Il chiffre automatiquement tout le trafic réseau",
      "Il ne sait pas filtrer par numéro de port"
    ],
    ex: "Une ACL est sans état (stateless) : il faut écrire explicitement les règles pour le trafic retour (ou utiliser `established` en TCP).",
    say: "Contrairement à une ACL sans état, un pare-feu stateful mémorise la table des sessions actives et laisse automatiquement passer les paquets retour d'une connexion autorisée."
  },
  {
    q: "Quelles fonctions un pare-feu nouvelle génération (NGFW) ajoute-t-il par rapport à un pare-feu stateful classique ? (plusieurs réponses)",
    c: [
      "L'identification applicative (App-ID)",
      "L'association des règles aux utilisateurs Active Directory",
      "La prévention d'intrusion (IPS)",
      "Le filtrage d'URL et le déchiffrement TLS"
    ],
    w: [
      "La distribution d'adresses IP par DHCP",
      "Le calcul de l'arbre Spanning Tree (STP)",
      "La redondance de passerelle HSRP"
    ],
    ex: "Exemples courants sur le marché : Stormshield SNS, Fortinet FortiGate, Palo Alto Networks, Check Point.",
    say: "Au-delà du filtrage stateful, un NGFW apporte l'identification applicative, l'intégration des utilisateurs Active Directory, l'IPS, le filtrage d'URL et l'inspection TLS."
  },
  {
    q: "Contre quelles menaces un WAF (Web Application Firewall) protège-t-il ?",
    c: "Contre les attaques applicatives web de couche 7 : injections SQL, XSS et autres menaces de l'OWASP Top 10",
    w: [
      "Contre l'ARP spoofing sur le réseau local",
      "Contre le DHCP starvation",
      "Contre les tempêtes de broadcast"
    ],
    ex: "Un WAF analyse les requêtes HTTP/HTTPS en couche 7 pour bloquer les motifs d'attaque de l'OWASP Top 10, là où un pare-feu réseau ne voit que des IP et des ports. Exemples : ModSecurity avec OWASP CRS, F5, WAF cloud. C'est une défense complémentaire qui ne remplace jamais la correction du code.",
    say: "Un WAF inspecte le trafic HTTP en couche 7 pour bloquer les attaques web comme les injections SQL ou le XSS de l'OWASP Top 10, en complément de la sécurisation du code."
  },
  {
    q: "Quelle politique par défaut doit appliquer un pare-feu en entreprise ?",
    c: "Tout ce qui n'est pas explicitement autorisé est interdit (default deny)",
    w: [
      "Tout est autorisé sauf les flux explicitement interdits",
      "Tout est autorisé en interne et interdit depuis l'extérieur",
      "Tout est autorisé sur le port 443 par défaut"
    ],
    ex: "Avec le principe du default deny (liste blanche), on n'ouvre que les flux validés dans la matrice de flux (source, destination, port, justification). Une politique default allow laisse inévitablement passer des flux non maîtrisés.",
    say: "La bonne politique par défaut sur un pare-feu est le default deny : tout est bloqué par défaut et seuls les flux validés dans la matrice de flux sont explicitement ouverts."
  },
  {
    q: "Quelles informations indispensables doit contenir chaque ligne d'une matrice de flux ? (plusieurs réponses)",
    c: [
      "La source",
      "La destination",
      "Le port et le protocole",
      "La justification métier et le propriétaire"
    ],
    w: [
      "Le mot de passe du service",
      "L'adresse MAC de la passerelle",
      "La version exacte du système d'exploitation"
    ],
    ex: "Sans justification métier ni propriétaire identifié, personne n'ose supprimer une règle obsolète lors des revues annuelles de pare-feu.",
    say: "Une matrice de flux précise pour chaque règle la source, la destination, le port et le protocole, ainsi que la justification métier et le propriétaire pour faciliter les revues."
  },
  {
    q: "Quel flux impliquant une DMZ doit être strictement interdit par défaut ?",
    c: "DMZ → LAN",
    w: [
      "Internet → DMZ sur le port 443",
      "ADMIN → DMZ en SSH",
      "LAN → Internet via le proxy"
    ],
    ex: "Si un serveur exposé en DMZ est compromis, l'interdiction stricte des flux initiés de la DMZ vers le LAN empêche l'attaquant de pivoter directement dans le réseau interne.",
    say: "Un flux initié depuis la DMZ vers le LAN doit toujours être interdit par défaut, afin d'éviter qu'un serveur public compromis ne serve de rebond vers le réseau interne."
  },
  {
    q: "Quelle est la différence entre un forward proxy et un reverse proxy ?",
    c: "Le forward proxy se place devant les utilisateurs pour contrôler leurs sorties vers Internet ; le reverse proxy se place devant les serveurs pour recevoir les requêtes venant d'Internet",
    w: [
      "Ce sont deux noms différents pour la même fonction",
      "Un reverse proxy ne sert qu'à la messagerie électronique",
      "Un forward proxy fonctionne uniquement en UDP"
    ],
    ex: "Forward proxy : filtrage d'URL, contrôle d'accès sortant, journalisation. Reverse proxy : terminaison TLS, répartition de charge, WAF, masquage de l'architecture des serveurs internes.",
    say: "Le forward proxy protège et filtre les utilisateurs qui sortent vers Internet, alors que le reverse proxy protège les serveurs exposés en gérant le TLS, la répartition de charge et le masquage interne."
  },
  {
    q: "Que faut-il déployer pour réaliser du déchiffrement TLS (inspection SSL) sur un proxy sans déclencher d'alertes de certificat chez les utilisateurs ?",
    c: "Déployer le certificat de l'autorité racine (CA) interne du proxy dans le magasin des autorités de confiance des postes (par exemple via GPO)",
    w: [
      "Désactiver TLS sur l'ensemble des sites web",
      "Ouvrir uniquement le port HTTP 80",
      "Activer le split tunneling VPN"
    ],
    ex: "On configure toujours des exceptions de déchiffrement pour les sites sensibles comme la banque ou la santé, afin de respecter la confidentialité et le RGPD.",
    say: "Pour faire de l'inspection TLS sans alerte navigateur, on déploie le certificat de l'autorité racine du proxy dans les certificats de confiance des postes par GPO, en excluant les sites bancaires et de santé pour le RGPD."
  },
  {
    q: "Quelle est la différence entre un VPN Site-to-Site et un VPN d'accès distant (Remote Access / Client-to-Site) ?",
    c: "Le Site-to-Site interconnecte deux réseaux en permanence entre passerelles ; le Remote Access connecte un utilisateur nomade individuel",
    w: [
      "Le Site-to-Site fonctionne uniquement en VPN SSL",
      "Le Remote Access ne chiffre pas les communications",
      "Il n'y a aucune différence technique entre les deux"
    ],
    ex: "Le Site-to-Site repose le plus souvent sur IPsec entre pare-feu ; le Remote Access utilise VPN SSL (TCP 443), IPsec IKEv2 ou WireGuard avec authentification forte (MFA).",
    say: "Un VPN Site-to-Site relie durablement deux sites via leurs pare-feu, généralement en IPsec, tandis qu'un VPN Remote Access connecte un télétravailleur individuel en SSL, IKEv2 ou WireGuard."
  },
  {
    q: "Remettez dans l'ordre les étapes d'établissement d'un tunnel VPN IPsec.",
    items: [
      "Phase 1 IKE : authentification, échange Diffie-Hellman et création de l'IKE SA",
      "Phase 2 IKE : négociation des paramètres de protection du trafic et création de l'IPsec SA",
      "Transfert chiffré des données dans ESP"
    ],
    ex: "En Phase 1 (IKE sur UDP 500), les passerelles s'authentifient (PSK ou certificats X.509) et établissent un canal sécurisé IKE SA via Diffie-Hellman. En Phase 2, elles négocient l'IPsec SA pour le trafic utile, qui circule ensuite dans ESP (ou encapsulé dans UDP 4500 en cas de NAT-T).",
    say: "Un tunnel IPsec commence par la phase 1 IKE pour authentifier les pairs et monter l'IKE SA, se poursuit en phase 2 pour négocier l'IPsec SA, puis transmet les données chiffrées dans ESP."
  },
  {
    q: "Quel est le numéro de protocole IP utilisé par ESP (Encapsulating Security Payload) ?",
    ex: "ESP est le protocole IP numéro 50 — ce n'est pas un port TCP ni UDP. Pour mémoire : AH = 51, GRE = 47, OSPF = 89. Comme ESP ne traverse pas le NAT tel quel, NAT-T l'encapsule dans UDP 4500.",
    say: "ESP utilise le numéro de protocole IP 50, et non un port TCP ou UDP ; en présence de NAT, NAT-T encapsule ESP dans le port UDP 4500."
  },
  {
    q: "Quelle est la différence entre ESP et AH dans la suite IPsec ?",
    c: "ESP assure le chiffrement et l'intégrité ; AH assure uniquement l'intégrité et est incompatible avec le NAT",
    w: [
      "AH fournit un chiffrement plus fort qu'ESP",
      "ESP ne fonctionne qu'en mode transport",
      "AH est le protocole utilisé par WireGuard"
    ],
    ex: "AH signe également l'en-tête IP externe : toute modification d'adresse IP par un équipement NAT invalide donc la signature. En pratique, on utilise quasi exclusivement ESP.",
    say: "ESP chiffre les données et garantit leur intégrité, alors que AH ne fournit que l'intégrité et casse au passage du NAT car il protège aussi l'en-tête IP externe."
  },
  {
    q: "Quels paramètres doivent correspondre exactement des deux côtés d'un tunnel IPsec ? (plusieurs réponses)",
    c: [
      "Les algorithmes de chiffrement et de hachage",
      "Le groupe Diffie-Hellman (DH)",
      "La méthode d'authentification (PSK ou certificats)",
      "Les sélecteurs de trafic (sous-réseaux)"
    ],
    w: [
      "Les adresses MAC des pare-feu",
      "Le nom d'hôte (hostname)",
      "Le fuseau horaire"
    ],
    ex: "Une simple divergence de proposition cryptographique, de groupe DH ou de sous-réseau dans les sélecteurs de trafic est la cause la plus fréquente d'un tunnel qui ne monte pas.",
    say: "Des deux côtés d'un tunnel IPsec, il faut aligner les algorithmes de chiffrement et de hachage, le groupe Diffie-Hellman, la méthode d'authentification et les sélecteurs de trafic."
  },
  {
    q: "Pourquoi utilise-t-on GRE over IPsec ou des interfaces VTI entre deux sites ?",
    c: "Pour faire passer un protocole de routage dynamique (comme OSPF) dans le tunnel, ce qui nécessite le support du multicast",
    w: [
      "Pour doubler la vitesse de chiffrement matériel",
      "Pour se passer complètement de la négociation IKE",
      "Pour permettre la distribution d'adresses DHCP"
    ],
    ex: "L'IPsec classique basé sur des politiques (policy-based) ne transporte pas le multicast. L'encapsulation GRE ou une interface virtuelle VTI (route-based IPsec) lève cette limite.",
    say: "On recourt à GRE over IPsec ou aux interfaces VTI afin de supporter le multicast et faire tourner un routage dynamique comme OSPF au travers du tunnel."
  },
  {
    q: "Qu'est-ce que le split tunneling sur un VPN ?",
    c: "Seul le trafic destiné au réseau d'entreprise passe dans le tunnel VPN ; le trafic Internet sort directement par la connexion locale",
    w: [
      "Le tunnel VPN est réparti simultanément sur deux opérateurs",
      "Seule la moitié des paquets est chiffrée pour gagner en débit",
      "Deux tunnels redondants sont montés en parallèle"
    ],
    ex: "Risque principal : la navigation Internet échappe au proxy et au pare-feu de l'entreprise. Pour limiter ce risque si le full tunnel sature la bande passante, on combine un EDR et un proxy cloud (SWG).",
    say: "En split tunneling, seul le trafic interne traverse le VPN et l'accès Internet sort en direct, ce qui soulage la bande passante mais contourne le filtrage central sans EDR ni proxy cloud."
  },
  {
    q: "Qu'est-ce que le ZTNA (Zero Trust Network Access) ?",
    c: "Un accès granulaire à une application précise plutôt qu'à tout le réseau, après vérification continue de l'utilisateur et de la conformité du poste",
    w: [
      "Un VPN classique sans chiffrement",
      "Une zone DMZ dédiée exclusivement au cloud",
      "Un protocole de routage dynamique sécurisé"
    ],
    ex: "Contrairement à un VPN traditionnel qui ouvre un accès large au LAN, le ZTNA expose uniquement l'application autorisée après contrôle MFA et posture du terminal. Exemples : Zscaler Private Access, Cloudflare Access, Microsoft Entra Private Access.",
    say: "Le ZTNA remplace l'accès réseau large du VPN par un accès par application uniquement, après contrôle de l'identité avec MFA et de l'état de sécurité du poste."
  },
  {
    q: "Quel marquage DSCP attribue-t-on au trafic voix (VoIP) en QoS ?",
    c: "EF (46)",
    w: [
      "AF41",
      "CS0",
      "AF11"
    ],
    ex: "EF (Expedited Forwarding, 46) sert à la voix, placée dans une file LLQ (Low Latency Queueing) à priorité stricte. AF41 correspond plutôt à la visioconférence et CS0 (Best Effort) au trafic ordinaire.",
    say: "En QoS, le trafic voix reçoit le marquage DSCP EF, valeur 46, et passe dans une file prioritaire à faible latence."
  },
  {
    q: "Quelle est la différence entre policing et shaping en QoS ?",
    c: "Le policing jette immédiatement (ou remarque) le trafic dépassant le débit limite ; le shaping le met en file d'attente et lisse les pics",
    w: [
      "Le shaping jette les paquets tandis que le policing les met en mémoire tampon",
      "Ce sont deux synonymes exacts",
      "Le policing ne s'applique qu'au trafic vocal"
    ],
    ex: "Le shaping s'applique typiquement en sortie vers un lien opérateur (WAN) pour lisser le trafic sans provoquer de pertes brutales ni de retransmissions TCP excessives.",
    say: "En QoS, le policing supprime le trafic qui dépasse le seuil alors que le shaping tamponne les paquets pour lisser le débit, généralement en sortie vers l'opérateur."
  },
  {
    q: "Quels bénéfices principaux apporte une architecture SD-WAN ?",
    c: "Mutualiser plusieurs liens WAN économiques avec gestion centralisée et sélection dynamique du meilleur chemin par application selon la qualité réseau",
    w: [
      "Remplacer les commutateurs d'accès des bureaux",
      "Déployer une nouvelle norme Wi-Fi",
      "Assurer le chiffrement des disques durs"
    ],
    ex: "En combinant le SD-WAN avec les briques de sécurité cloud (SWG, CASB, ZTNA, FWaaS), on obtient une architecture SASE.",
    say: "Le SD-WAN pilote de manière centralisée plusieurs liens WAN économiques et oriente dynamiquement chaque application sur le lien offrant la meilleure qualité."
  },
  {
    q: "Comment concevriez-vous le périmètre réseau d'une PME disposant d'un site web public et de télétravailleurs ?",
    ans: "Je déploierais un pare-feu stateful ou NGFW (par exemple Stormshield ou FortiGate) découpé en zones WAN, DMZ, LAN, ADMIN et GUEST, avec une politique default deny gouvernée par une matrice de flux. Le site public est isolé en DMZ derrière un reverse proxy assurant la terminaison TLS et protégé par un WAF, avec NAT uniquement sur les ports nécessaires et interdiction stricte de tout flux DMZ vers LAN. Les utilisateurs du LAN sortent vers Internet via un proxy avec filtrage d'URL et journalisation. Les télétravailleurs se connectent par VPN (IPsec IKEv2, SSL ou WireGuard) avec authentification MFA, idéalement en full tunnel ou via une solution ZTNA. L'administration des équipements n'est autorisée que depuis la zone ADMIN. Enfin, les journaux du pare-feu et du VPN sont centralisés dans un SIEM, et les règles sont revues périodiquement.",
    say: "Je mets en place un NGFW avec zones WAN, DMZ, LAN, ADMIN et GUEST en default deny selon une matrice de flux, le site public en DMZ derrière un reverse proxy et un WAF avec blocage strict DMZ vers LAN, un VPN avec MFA pour les télétravailleurs et les logs centralisés en SIEM."
  },
  {
    q: "Un tunnel IPsec Site-to-Site ne monte pas. Quelle démarche de diagnostic suivez-vous ?",
    ans: "Je procède méthodiquement couche par couche. Je vérifie d'abord la joignabilité entre les adresses IP publiques des deux passerelles et leur routage. Ensuite, je contrôle que les flux UDP 500, UDP 4500 (NAT-T) et le protocole IP 50 (ESP) sont bien autorisés sur tous les pare-feu sur le chemin. Je passe à la Phase 1 IKE : version IKE (v1 ou v2), clé PSK ou validité des certificats et identifiants, chiffrement, hachage et groupe Diffie-Hellman doivent concorder exactement. Puis je vérifie la Phase 2 : sélecteurs de trafic (sous-réseaux en miroir), PFS et paramètres ESP. Si le tunnel est UP mais qu'aucun trafic utile ne passe, je vérifie la route vers le sous-réseau distant, l'exclusion de NAT (NAT exemption) et les règles de filtrage autorisant les flux dans le tunnel — le tout en croisant les logs IPsec des deux extrémités.",
    say: "Je vérifie d'abord la connectivité publique et l'ouverture d'UDP 500, UDP 4500 et ESP, puis la concordance de la phase 1 avec PSK ou certificats et groupe DH, ensuite les sélecteurs de la phase 2, enfin le routage et l'exclusion de NAT en comparant les logs IPsec des deux côtés."
  }
];

/* Module 7 (0..21) : Wi-Fi, 802.1X, NAC */
globalThis.TFR[7] = [
  {
    q: "Combien de canaux sans recouvrement utilise-t-on généralement dans la bande 2,4 GHz (largeur 20 MHz, Europe) ?",
    c: "3 : les canaux 1, 6 et 11",
    w: [
      "11",
      "1",
      "24"
    ],
    ex: "La bande 2,4 GHz étant très vite saturée, le Wi-Fi d'entreprise s'appuie principalement sur les bandes 5 GHz et 6 GHz.",
    say: "En 2,4 gigahertz sur 20 mégahertz de largeur, on n'utilise en pratique que trois canaux sans recouvrement : les canaux 1, 6 et 11."
  },
  {
    q: "En quoi la bande 5 GHz diffère-t-elle de la bande 2,4 GHz ?",
    c: "Elle offre davantage de canaux et des débits plus élevés, mais traverse moins bien les murs",
    w: [
      "Elle porte plus loin et traverse mieux les obstacles",
      "Elle fonctionne uniquement avec le chiffrement WPA",
      "Elle ne prend pas en charge l'itinérance (roaming)"
    ],
    ex: "Une partie des canaux 5 GHz impose le mécanisme DFS (Dynamic Frequency Selection) pour libérer automatiquement un canal dès qu'un radar est détecté.",
    say: "La bande 5 gigahertz propose plus de canaux et de meilleurs débits que le 2,4 gigahertz, mais sa portée est plus courte et elle traverse moins bien les murs."
  },
  {
    q: "Quelle norme IEEE correspond au Wi-Fi 6 ? (802.11…)",
    ex: "Wi-Fi 5 correspond à 802.11ac, Wi-Fi 6 à 802.11ax et Wi-Fi 7 à 802.11be. Le Wi-Fi 6E étend 802.11ax à la bande 6 GHz.",
    say: "Le Wi-Fi 6 correspond à la norme IEEE 802.11ax, succédant à 802.11ac pour le Wi-Fi 5 et précédant 802.11be pour le Wi-Fi 7."
  },
  {
    q: "Comment une borne Wi-Fi d'entreprise sépare-t-elle généralement plusieurs SSID vers différents réseaux ?",
    c: "Chaque SSID est associé à un VLAN dédié, et la borne est raccordée au commutateur sur un port trunk",
    w: [
      "Chaque SSID nécessite un câble Ethernet dédié",
      "Les SSID sont isolés uniquement par des mots de passe différents",
      "Tous les SSID aboutissent par défaut dans le VLAN 1"
    ],
    ex: "Exemple typique : le SSID CORP est mappé sur le VLAN 10 interne, tandis que le SSID GUEST est isolé dans le VLAN 40 avec accès Internet uniquement.",
    say: "Une borne Wi-Fi professionnelle associe chaque SSID à son propre VLAN et remonte le trafic vers le switch par un port trunk 802.1Q."
  },
  {
    q: "Qu'apporte un contrôleur Wi-Fi (WLC) associé à des bornes légères (lightweight AP) ?",
    c: "Une configuration centralisée, un roaming fluide ainsi que la gestion automatique des canaux et de la puissance radio",
    w: [
      "Le chiffrement des disques durs des postes",
      "La redondance de la passerelle par défaut",
      "Le routage dynamique BGP"
    ],
    ex: "Les bornes légères communiquent avec le contrôleur WLC à travers un tunnel CAPWAP (UDP 5246 pour le contrôle, UDP 5247 pour les données).",
    say: "Un contrôleur WLC centralise la configuration des bornes Wi-Fi, optimise le roaming et ajuste automatiquement les canaux et la puissance d'émission via CAPWAP."
  },
  {
    q: "Classez ces modes de sécurité Wi-Fi du plus faible au plus robuste.",
    items: [
      "WEP",
      "WPA (TKIP)",
      "WPA2-PSK",
      "WPA2-Enterprise",
      "WPA3-Enterprise"
    ],
    ex: "WEP se casse en quelques minutes et WPA/TKIP est obsolète ; le mode Enterprise authentifie individuellement chaque utilisateur ou machine via 802.1X/RADIUS.",
    say: "Du plus faible au plus fort, la sécurité Wi-Fi progresse de WEP à WPA TKIP, puis WPA2-PSK, puis WPA2-Enterprise et enfin WPA3-Enterprise."
  },
  {
    q: "Quelle est la principale faiblesse de WPA2-PSK en milieu professionnel ?",
    c: "Une clé unique partagée par tout le monde, qu'un attaquant peut casser hors ligne après capture du handshake",
    w: [
      "Il ne chiffre pas du tout le trafic radio",
      "Il ne fonctionne pas sur la bande 5 GHz",
      "Il impose obligatoirement un serveur RADIUS"
    ],
    ex: "WPA3-SAE empêche le cassage hors ligne du mot de passe, mais seule l'authentification Enterprise (802.1X) donne un identifiant individuel révocable à chaque collaborateur.",
    say: "En entreprise, WPA2-PSK souffre d'un secret unique partagé par tous les utilisateurs, difficile à révoquer et vulnérable au cassage hors ligne après capture du handshake."
  },
  {
    q: "Quel mécanisme protège un réseau Wi-Fi contre les attaques par désauthentification (deauthentication) ?",
    c: "PMF — Protected Management Frames (norme 802.11w)",
    w: [
      "Le masquage du SSID",
      "Le filtrage par adresse MAC",
      "L'utilisation du canal 6"
    ],
    ex: "Par défaut, les trames de gestion Wi-Fi (dont deauth) ne sont pas authentifiées, permettant à n'importe qui de déconnecter les clients. PMF (802.11w) protège ces trames ; obligatoire en WPA3, il est activable en optionnel ou requis en WPA2.",
    say: "La protection contre les attaques de désauthentification repose sur PMF, la norme 802.11w, qui signe les trames de gestion et est obligatoire en WPA3."
  },
  {
    q: "Qu'est-ce qu'une attaque Evil Twin en Wi-Fi ?",
    c: "Une fausse borne Wi-Fi diffusant le même SSID que l'entreprise afin d'intercepter les connexions et les identifiants",
    w: [
      "Deux bornes légitimes émettant sur le même canal",
      "Une borne Wi-Fi de secours en attente passive",
      "Un défaut de bascule lors du roaming"
    ],
    ex: "Défenses clés : détection WIPS, vérification stricte du certificat du serveur RADIUS sur les postes clients et déploiement d'EAP-TLS.",
    say: "Un Evil Twin est une fausse borne Wi-Fi qui usurpe le SSID légitime pour piéger les clients et capter leurs identifiants ; on s'en protège avec un WIPS, la vérification du certificat RADIUS et EAP-TLS."
  },
  {
    q: "Quelles mesures ne constituent PAS une véritable protection Wi-Fi ? (plusieurs réponses)",
    c: [
      "Le masquage du SSID",
      "Le filtrage par adresse MAC"
    ],
    w: [
      "WPA3-SAE",
      "802.1X avec EAP-TLS",
      "PMF (802.11w)"
    ],
    ex: "Un SSID caché apparaît en clair dans les trames probe request des clients, et une adresse MAC s'usurpe en une seconde.",
    say: "Le masquage du SSID et le filtrage par adresse MAC ne protègent pas réellement un réseau Wi-Fi : le nom du réseau circule dans les requêtes des clients et une adresse MAC se falsifie instantanément."
  },
  {
    q: "Quels éléments doivent impérativement équiper un Wi-Fi invités (Guest) en entreprise ? (plusieurs réponses)",
    c: [
      "Un SSID et un VLAN dédiés",
      "Un accès limité uniquement à Internet",
      "L'isolation des clients entre eux (client isolation)",
      "Un portail captif ou l'acceptation des conditions d'utilisation"
    ],
    w: [
      "Un accès direct au serveur de fichiers interne",
      "Le même mot de passe que le réseau collaborateurs",
      "Des ports trunk vers les PC des visiteurs"
    ],
    ex: "À compléter par une limitation de bande passante et la journalisation des connexions conformément aux obligations légales.",
    say: "Un Wi-Fi invités doit disposer d'un SSID et d'un VLAN isolés, d'un accès uniquement vers Internet, de l'isolation des clients entre eux et d'un portail captif avec journalisation."
  },
  {
    q: "Remettez dans l'ordre les trois acteurs de l'architecture 802.1X, du poste client jusqu'au serveur de vérification.",
    items: [
      "Supplicant (le poste client)",
      "Authenticator (le commutateur ou la borne Wi-Fi)",
      "Authentication Server (le serveur RADIUS)"
    ],
    ex: "Le client et le commutateur communiquent en EAPOL (couche 2), puis le commutateur relaie les échanges EAP encapsulés dans RADIUS vers le serveur d'authentification.",
    say: "L'architecture 802.1X fait intervenir dans l'ordre le Supplicant sur le poste client, l'Authenticator qui est le switch ou la borne Wi-Fi, et le serveur d'authentification RADIUS."
  },
  {
    q: "Quel trafic un port protégé par 802.1X laisse-t-il passer avant la réussite de l'authentification ?",
    c: "Uniquement les trames EAPOL",
    w: [
      "Tout le trafic sauf DHCP",
      "Uniquement les requêtes DNS",
      "Tout le trafic, mais avec une priorité réduite"
    ],
    ex: "Ce n'est qu'après réception du message `Access-Accept` du serveur RADIUS que le port s'ouvre, avec éventuellement affectation dynamique du VLAN et d'une ACL.",
    say: "Tant que l'authentification 802.1X n'a pas réussi, le port contrôlé ne laisse passer que les trames EAPOL ; il ne s'ouvre qu'après la réponse Access-Accept du serveur RADIUS."
  },
  {
    q: "Quelle méthode EAP est considérée comme la plus sûre en 802.1X ?",
    c: "EAP-TLS, qui repose sur des certificats mutuels côté client et côté serveur",
    w: [
      "PEAP-MSCHAPv2 sans vérification du certificat serveur",
      "EAP-MD5",
      "LEAP"
    ],
    ex: "EAP-TLS nécessite une infrastructure PKI ; en environnement Microsoft, on utilise AD CS avec déploiement automatique des certificats (auto-enrollment) via GPO.",
    say: "EAP-TLS est la méthode la plus robuste car elle authentifie mutuellement le client et le serveur par certificats, déployés automatiquement via AD CS et GPO."
  },
  {
    q: "Quel risque présente PEAP-MSCHAPv2 si le poste client ne vérifie pas le certificat du serveur RADIUS ?",
    c: "Une fausse borne Evil Twin dotée de son propre serveur RADIUS peut capturer les défis MSCHAPv2 et casser les mots de passe Active Directory",
    w: [
      "Tout le trafic Wi-Fi circule en clair sans chiffrement",
      "Le roaming entre bornes ne fonctionne plus",
      "Le port du switch passe automatiquement en err-disabled"
    ],
    ex: "Il faut imposer par GPO la validation du certificat serveur et du nom exact du serveur RADIUS, ou passer directement à EAP-TLS.",
    say: "Sans validation du certificat du serveur RADIUS, un Evil Twin en PEAP-MSCHAPv2 peut récolter les empreintes d'authentification des clients pour casser hors ligne leurs mots de passe Active Directory."
  },
  {
    q: "Comment raccorder à un réseau protégé par 802.1X une imprimante réseau qui ne supporte pas ce protocole ?",
    c: "Utiliser MAB (authentification par adresse MAC) et placer l'imprimante dans un VLAN dédié aux flux strictement limités",
    w: [
      "Désactiver 802.1X sur l'ensemble du commutateur",
      "Attribuer un compte administrateur du domaine à l'imprimante",
      "Connecter l'imprimante au Wi-Fi invités"
    ],
    ex: "Sur Cisco, `authentication order dot1x mab` tente d'abord 802.1X puis bascule sur MAB après temporisation, avec un cloisonnement strict car une adresse MAC reste usurpable.",
    say: "Pour une imprimante incompatible avec 802.1X, on utilise le repli MAB par adresse MAC en la confinant dans un VLAN dédié aux flux minimaux, car une adresse MAC peut être usurpée."
  },
  {
    q: "Quel rôle Windows Server fait office de serveur RADIUS pour 802.1X ?",
    ex: "Dans l'Observateur d'événements Windows, les journaux NPS clés sont l'Event ID 6272 (accès accordé) et l'Event ID 6273 (accès refusé).",
    say: "Sous Windows Server, c'est le rôle NPS, pour Network Policy Server, qui joue le rôle de serveur RADIUS, avec les événements 6272 pour un accès accordé et 6273 pour un refus."
  },
  {
    q: "Pourquoi déploie-t-on généralement 802.1X de manière progressive (monitor → low-impact → closed) ?",
    c: "Pour identifier d'abord les équipements qui échoueraient à l'authentification sans couper brutalement la moitié de l'entreprise dès le premier jour",
    w: [
      "Parce que la norme IEEE l'impose techniquement",
      "Pour économiser des licences RADIUS",
      "Pour contourner temporairement le serveur RADIUS"
    ],
    ex: "En mode Monitor, le commutateur journalise uniquement les échecs (imprimantes, téléphones IP, anciens postes) sans rien bloquer ; Low-Impact filtre partiellement avec une pré-ACL ; Closed bloque tout trafic hors EAPOL avant authentification.",
    say: "On déploie 802.1X par étapes, d'abord en mode monitor puis low-impact avant le mode closed, afin de repérer tous les équipements non conformes sans paralyser la production."
  },
  {
    q: "Qu'ajoute une solution NAC (Network Access Control) par rapport à un simple 802.1X ?",
    c: "Le contrôle de conformité du poste (posture assessment), le profilage des équipements et la mise en quarantaine",
    w: [
      "Le chiffrement radio des trames Wi-Fi",
      "Le routage inter-VLAN sur les cœurs de réseau",
      "La redondance matérielle des serveurs RADIUS"
    ],
    ex: "Solutions NAC de référence : Cisco ISE, Aruba ClearPass, FortiNAC et l'open-source PacketFence.",
    say: "Le NAC complète 802.1X en ajoutant le profilage des équipements, la vérification de l'état de sécurité des postes et la bascule automatique en quarantaine en cas de non-conformité."
  },
  {
    q: "Qu'est-ce que l'évaluation de conformité (posture assessment) dans un NAC ?",
    c: "La vérification que le poste respecte la politique de sécurité avant d'accéder au réseau : antivirus à jour, correctifs, chiffrement disque et appartenance au domaine",
    w: [
      "La mesure de la puissance du signal Wi-Fi",
      "Un test de débit du lien réseau",
      "Un audit de robustesse des mots de passe Active Directory"
    ],
    ex: "Un poste non conforme est automatiquement orienté vers un VLAN de quarantaine (remédiation) n'autorisant que l'accès aux serveurs de mises à jour et d'antivirus.",
    say: "Le posture assessment contrôle qu'un terminal respecte les exigences de sécurité comme l'antivirus, les correctifs et le chiffrement, faute de quoi il est placé en VLAN de quarantaine."
  },
  {
    q: "Comment organiseriez-vous le réseau Wi-Fi d'une entreprise de 200 collaborateurs ?",
    ans: "Je commence par une étude de couverture radio (site survey) et un plan de déploiement : bornes pilotées par contrôleur WLC ou management cloud, priorité aux bandes 5 et 6 GHz, bornes voisines sur des canaux distincts, puissance réglée finement (jamais au maximum par défaut) et activation de 802.11r/k/v pour un roaming fluide. Je crée un SSID CORP en WPA2/WPA3-Enterprise avec 802.1X adossé à NPS ou Cisco ISE et Active Directory — idéalement en EAP-TLS avec certificats AD CS et affectation dynamique de VLAN selon le groupe. Je crée un SSID GUEST sur un VLAN dédié, limité à Internet avec isolation des clients, portail captif et limitation de débit. Côté sécurité : PMF (802.11w) activé, WPS désactivé et détection WIPS contre les bornes pirates (rogue AP). Les bornes sont raccordées sur des ports trunk avec leur management dans le VLAN d'administration, et les journaux RADIUS et du contrôleur remontent dans le SIEM.",
    say: "Pour 200 utilisateurs, je réalise une étude radio avec des bornes centralisées en 5 et 6 gigahertz et 802.11r, k et v pour le roaming. Je sépare un SSID interne en 802.1X EAP-TLS avec certificats AD CS et VLAN dynamique, et un SSID invités isolé avec portail captif, tout en activant PMF, WIPS et la remontée des logs en SIEM."
  },
  {
    q: "Expliquez le fonctionnement de 802.1X : ses acteurs, le déroulement d'une connexion et le rôle de MAB.",
    ans: "802.1X assure le contrôle d'accès par port sur un commutateur filaire ou un réseau Wi-Fi. Il repose sur trois acteurs : le Supplicant sur le poste client, l'Authenticator qui est le commutateur ou la borne Wi-Fi, et l'Authentication Server qui est un serveur RADIUS (NPS, Cisco ISE) vérifiant le certificat ou le compte dans Active Directory. Tant que l'authentification n'a pas réussi, le port ne laisse passer que les trames EAPOL. Le client et le serveur RADIUS effectuent un échange EAP — idéalement EAP-TLS par certificats, ou sinon PEAP avec validation stricte du certificat serveur. En cas de succès, le RADIUS renvoie un `Access-Accept` et peut pousser dynamiquement le VLAN et une ACL. Enfin, MAB (MAC Authentication Bypass) sert de repli pour les équipements qui ne supportent pas 802.1X, comme les imprimantes ou capteurs : ils sont authentifiés par adresse MAC et placés dans un VLAN strictement isolé, car une adresse MAC reste facile à usurper.",
    say: "802.1X contrôle l'accès au réseau grâce à trois acteurs : le Supplicant sur le client, l'Authenticator sur le switch ou la borne et le serveur RADIUS. Avant validation, seul EAPOL passe ; après un échange EAP-TLS ou PEAP réussi, le RADIUS renvoie Access-Accept et attribue le VLAN. Pour les équipements sans 802.1X comme les imprimantes, on utilise MAB dans un VLAN isolé car une adresse MAC est facile à usurper."
  }
];
