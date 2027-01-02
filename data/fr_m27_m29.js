/* Version française de toutes les cartes du Module 27 (24 cartes) et du Module 29 (25 cartes).
   Les indices correspondent exactement à l'ordre des cartes dans data/m27.js et data/m29.js (les ID SM-2 ne changent pas). */
globalThis.TFR = globalThis.TFR || {};

// ---------- Module 27 (0..23) : Réseaux industriels (OT) ----------
globalThis.TFR[27] = [
  {
    q: "Qu'est-ce qui prime généralement pour un système industriel (OT) ?",
    c: "La disponibilité et la sûreté des personnes et des équipements (safety)",
    w: [
      "La confidentialité des données",
      "La vitesse d'installation des mises à jour",
      "L'anonymat des opérateurs"
    ],
    ex: "En IT, l'ordre habituel est C-I-D (Confidentialité, Intégrité, Disponibilité) ; en OT, c'est D-I-C plus la sûreté de fonctionnement (safety). Redémarrer pour appliquer un correctif peut arrêter une ligne ou créer une situation dangereuse.",
    say: "Dans un environnement OT, la priorité absolue est la disponibilité et la sûreté des personnes et des équipements, avant la confidentialité, car un redémarrage intempestif peut stopper une ligne ou provoquer un accident."
  },
  {
    q: "Qu'est-ce qu'un API (Automate Programmable Industriel, ou PLC en anglais) ?",
    c: "Un contrôleur industriel qui pilote en temps réel les capteurs et les actionneurs selon un programme",
    w: [
      "Un écran de supervision pour l'opérateur",
      "Un serveur de base de données historiques",
      "Un pare-feu dédié aux réseaux industriels"
    ],
    ex: "L'API (PLC) fonctionne en temps réel pendant des années sans redémarrage. Il est programmé depuis un poste d'ingénierie (TIA Portal, EcoStruxure Control Expert / Unity, etc.).",
    say: "Un API, ou PLC, est un automate programmable industriel qui pilote en temps réel les capteurs et les actionneurs pendant des années sans redémarrage, programmé depuis un poste d'ingénierie."
  },
  {
    q: "Une IHM (Interface Homme-Machine, ou HMI en anglais), c'est…",
    c: "L'interface opérateur : l'écran qui permet de visualiser le procédé industriel et de le commander",
    w: [
      "Un contrôleur de terrain de bas niveau",
      "Un protocole de communication réseau",
      "Un système instrumenté de sécurité d'urgence"
    ],
    ex: "L'IHM repose souvent sur une ancienne version de Windows et dialogue avec les automates sans authentification. Compromettre une IHM revient donc à pouvoir piloter le procédé.",
    say: "Une IHM est l'interface homme-machine utilisée par les opérateurs pour visualiser et piloter le procédé ; souvent sur un ancien Windows et sans authentification vers l'automate, sa compromission expose directement la production."
  },
  {
    q: "Qu'est-ce qu'un serveur Historian en environnement industriel ?",
    c: "Une base de données de séries temporelles qui enregistre les mesures du procédé (températures, pressions, états)",
    w: [
      "Un journal d'événements de sécurité dans un SIEM",
      "Une archive des programmes d'automates (API)",
      "Un registre de prise de poste des opérateurs"
    ],
    ex: "Comme les équipes métiers côté IT ont besoin des données de production, on place un réplica de l'Historian dans la DMZ IT/OT pour éviter tout accès direct de l'IT vers l'OT.",
    say: "L'Historian est une base de séries temporelles qui stocke les mesures industrielles comme les températures et les pressions ; on en place un réplica en DMZ pour alimenter l'IT sans accès direct à l'OT."
  },
  {
    q: "Classez les niveaux du modèle de Purdue de bas en haut.",
    items: [
      "Niveau 0 : capteurs et actionneurs",
      "Niveau 1 : automates (API / PLC) et contrôleurs",
      "Niveau 2 : IHM et supervision SCADA",
      "Niveau 3 : opérations du site — Historian, poste d'ingénierie",
      "Niveau 3.5 : DMZ industrielle entre IT et OT",
      "Niveaux 4–5 : réseau d'entreprise (IT) et Internet"
    ],
    ex: "Le modèle de Purdue définit qui peut communiquer avec qui : les flux ne transitent qu'entre niveaux adjacents, et l'IT et l'OT ne dialoguent jamais autrement qu'à travers la DMZ.",
    say: "Le modèle de Purdue va de bas en haut : niveau 0 pour les capteurs et actionneurs, niveau 1 pour les automates, niveau 2 pour les IHM et le SCADA, niveau 3 pour les opérations du site, niveau 3,5 pour la DMZ, puis niveaux 4 et 5 pour l'IT et Internet."
  },
  {
    q: "Pourquoi déploie-t-on une DMZ entre l'IT et l'OT (niveau 3.5) ?",
    c: "Pour qu'aucun flux ne passe directement de l'IT vers l'OT : tous les échanges passent par des serveurs relais dédiés",
    w: [
      "Pour permettre aux automates OT d'accéder directement à Internet",
      "Pour héberger le Wi-Fi invité de l'usine",
      "Pour fournir une liaison de secours redondante"
    ],
    ex: "On place en DMZ le réplica de l'Historian, le serveur de mises à jour et de signatures antivirus, ainsi que le bastion d'accès distant. Un rançongiciel présent en IT ne peut ainsi pas traverser directement vers l'OT.",
    say: "La DMZ au niveau 3,5 rompt les flux directs entre l'IT et l'OT : tous les échanges passent par des serveurs relais comme le réplica Historian, le serveur de mises à jour ou le bastion, ce qui freine un rançongiciel."
  },
  {
    q: "Numéro de la principale norme internationale de cybersécurité des systèmes industriels (IEC …).",
    ex: "La norme IEC 62443 (ISA/IEC 62443) définit le découpage en zones et conduits, les niveaux de sécurité SL 1 à SL 4, ainsi que les exigences pour l'exploitant, l'intégrateur et le constructeur.",
    say: "La norme internationale de référence pour la cybersécurité des systèmes industriels est l'IEC 62443, qui structure le réseau en zones et conduits avec des niveaux de sécurité SL 1 à SL 4."
  },
  {
    q: "Que désignent les « zones et conduits » dans la norme IEC 62443 ?",
    c: "Des groupes d'actifs partageant les mêmes exigences de sécurité, reliés par des flux contrôlés",
    w: [
      "Simplement des VLAN et des ports trunk",
      "Les bâtiments physiques de l'usine et les chemins de câbles",
      "Des zones DNS et des tunnels VPN"
    ],
    ex: "On découpe d'abord le système en zones selon la criticité et le niveau de sécurité visé, puis on définit pour chaque conduit les flux strictement autorisés et les mesures de protection associées.",
    say: "Dans l'IEC 62443, une zone regroupe des actifs ayant les mêmes exigences de sécurité, et un conduit désigne le canal de communication strictement contrôlé qui relie deux zones."
  },
  {
    q: "Quel est le port TCP par défaut de Modbus TCP ?",
    c: "502",
    w: [
      "102",
      "20000",
      "4840"
    ],
    ex: "102 correspond à Siemens S7, 20000 à DNP3, 4840 à OPC UA et 44818 à EtherNet/IP. Connaître ces ports est indispensable pour écrire les règles de pare-feu industriel et identifier les flux.",
    say: "Modbus TCP utilise le port 502 par défaut, tandis que le 102 sert à Siemens S7, le 20000 à DNP3 et le 4840 à OPC UA."
  },
  {
    q: "Pourquoi le protocole Modbus TCP est-il dangereux d'un point de vue sécurité ?",
    c: "Il ne comporte ni authentification ni chiffrement : quiconque atteint l'automate peut lire et écrire ses registres",
    w: [
      "Il expose automatiquement l'automate sur Internet",
      "Il est incompatible avec les commutateurs Ethernet",
      "Il transmet des mots de passe administrateur en clair"
    ],
    ex: "Conçu en 1979 pour des réseaux isolés, Modbus TCP ne sécurise pas les échanges. On protège donc le réseau autour : cloisonnement, listes blanches IP et pare-feu industriel à inspection approfondie (DPI) limitant certains flux à la lecture seule.",
    say: "Modbus TCP n'intègre ni authentification ni chiffrement : toute machine qui joint l'automate sur le port 502 peut modifier ses registres, d'où la nécessité du cloisonnement et d'un pare-feu industriel avec DPI."
  },
  {
    q: "Quel est le port TCP par défaut d'OPC UA ?",
    ex: "OPC UA est un standard industriel moderne qui intègre authentification, signature et chiffrement. Il faut toutefois vérifier que le mode de sécurité n'a pas été laissé sur None, une mauvaise configuration très fréquente.",
    say: "OPC UA utilise le port 4840 par défaut ; c'est un protocole moderne qui supporte l'authentification, la signature et le chiffrement, à condition de ne pas laisser son mode de sécurité sur None."
  },
  {
    q: "Pourquoi réalise-t-on l'inventaire d'un réseau OT de façon passive plutôt qu'avec un scan Nmap classique ?",
    c: "Un scan actif peut faire planter un automate (API) ou une IHM ancienne et provoquer l'arrêt de la production",
    w: [
      "Parce que Nmap ne sait pas détecter les protocoles industriels",
      "Parce que l'écoute passive est toujours plus rapide",
      "Parce que le RGPD interdit les scans actifs"
    ],
    ex: "Les sondes passives écoutent une copie du trafic réseau (port SPAN / TAP) pour identifier les équipements, firmwares et flux sans envoyer un seul paquet : Nozomi Guardian, Claroty, Cisco Cyber Vision, Tenable OT.",
    say: "En OT, on privilégie l'inventaire passif via un port SPAN ou un TAP, avec des sondes comme Nozomi, Claroty ou Cisco Cyber Vision, car un scan actif comme Nmap risque de faire planter un automate ancien et d'arrêter la production."
  },
  {
    q: "Comment organiser correctement l'accès distant d'un prestataire de maintenance vers un automate (API) ?",
    c: "Via un bastion en DMZ avec MFA, enregistrement de session et activation de l'accès uniquement pendant l'intervention",
    w: [
      "Avec TeamViewer installé sur le poste d'ingénierie et laissé actif en permanence",
      "En redirigeant directement le port 502 sur le routeur de sortie",
      "Avec un compte VPN générique partagé entre tous les prestataires"
    ],
    ex: "Les accès distants permanents « pratiques » sont l'un des principaux vecteurs d'attaque contre l'OT. Un bastion (PAM) apporte traçabilité, enregistrement vidéo de la session et révocation immédiate dès la fin des travaux.",
    say: "L'accès distant d'un prestataire en OT doit passer par un bastion en DMZ avec authentification multifacteur, enregistrement de session et ouverture temporaire limitée à la durée de l'intervention."
  },
  {
    q: "Qu'est-ce qu'une station blanche en environnement industriel ?",
    c: "Un poste isolé dédié à la décontamination et à l'analyse multi-antivirus des supports amovibles avant leur entrée en zone OT",
    w: [
      "Un poste d'administration vierge réservé aux administrateurs réseau",
      "Un pupitre opérateur de secours en cas de panne de l'IHM",
      "Un serveur de fichiers sans aucune carte réseau"
    ],
    ex: "La clé USB d'un prestataire est un vecteur classique de compromission des réseaux isolés (comme lors de Stuxnet). On condamne les ports USB sur les IHM et tout support doit passer par la station blanche.",
    say: "Une station blanche est une borne isolée équipée de plusieurs moteurs antivirus qui contrôle et décontamine les clés USB avant leur utilisation en zone industrielle, en complément du blocage des ports USB."
  },
  {
    q: "Qu'est-ce qu'une diode de données (ou diode réseau) ?",
    c: "Un équipement qui ne laisse physiquement passer les données que dans un seul sens — de l'OT vers l'IT",
    w: [
      "Un voyant lumineux d'état sur un commutateur industriel",
      "Un pare-feu configuré avec une seule règle unidirectionnelle",
      "Un tunnel VPN configuré uniquement en trafic sortant"
    ],
    ex: "L'unidirectionnalité est garantie par le matériel (liaison optique sans voie de retour), pas par une configuration logicielle : elle ne peut donc pas être contournée. On la déploie sur les systèmes les plus critiques.",
    say: "Une diode de données impose une communication strictement unidirectionnelle par le matériel, grâce à une fibre optique sans voie de retour, ce qui rend tout retour vers la zone OT physiquement impossible."
  },
  {
    q: "Pourquoi la cyberattaque TRITON (2017) était-elle particulièrement grave ?",
    c: "Elle ciblait le système instrumenté de sécurité (SIS), chargé de prévenir les explosions et les rejets dangereux",
    w: [
      "Elle a exfiltré les plans industriels de l'usine",
      "Elle a chiffré la base de données Historian",
      "Elle a coupé l'éclairage des bureaux administratifs"
    ],
    ex: "Le SIS constitue l'ultime ligne de défense pour la sécurité des personnes. L'attaquer expose directement à des victimes humaines, pas seulement à un arrêt de production. L'attaque n'a été découverte qu'après un arrêt d'urgence involontaire.",
    say: "L'attaque TRITON a été particulièrement critique parce qu'elle visait le système instrumenté de sécurité, le SIS, qui est le dernier rempart contre les explosions et les accidents humains."
  },
  {
    q: "En pratique, quel scénario provoque le plus souvent l'arrêt d'une usine lors d'une cyberattaque ?",
    c: "Un rançongiciel côté IT qui se propage jusqu'aux postes OT via un réseau plat ou un domaine Active Directory partagé",
    w: [
      "Une attaque étatique ciblant directement le firmware d'un automate",
      "La compromission isolée d'un capteur de température",
      "La modification du firmware d'un commutateur d'accès"
    ],
    ex: "C'est ce qu'ont vécu Norsk Hydro ou Colonial Pipeline : parfois l'entreprise arrête elle-même la production par précaution ou parce que les services IT indispensables sont hors service. Le cloisonnement et un domaine AD distinct pour l'OT réduisent fortement ce risque.",
    say: "Dans la majorité des cas réels, la production s'arrête à cause d'un rançongiciel parti de l'IT qui atteint l'OT via un réseau mal cloisonné ou un Active Directory partagé, d'où l'importance de la DMZ et de la séparation des domaines."
  },
  {
    q: "Pourquoi trouve-t-on encore Windows 7 sur des IHM industrielles, et comment gérer ce risque ?",
    c: "Le constructeur n'a certifié l'équipement que sur cet OS ; on applique des mesures compensatoires : isolement réseau, liste blanche applicative et contrôle des supports",
    w: [
      "Les administrateurs ont oublié de mettre à jour ; il faut migrer immédiatement vers Windows 11",
      "Windows 7 offre une meilleure sécurité que les versions récentes",
      "C'est une exigence imposée par la norme IEC 62443"
    ],
    ex: "Mettre à jour un poste OT sans l'accord du constructeur peut faire perdre la garantie ou casser le procédé. On compense alors le risque par le cloisonnement réseau, le filtrage strict, l'application whitelisting et la surveillance passive.",
    say: "On rencontre encore Windows 7 sur les IHM car le constructeur n'a certifié l'application que sur cet OS ; sans son aval on ne migre pas, mais on réduit le risque par l'isolement réseau, les listes blanches applicatives et la supervision passive."
  },
  {
    q: "Comment l'ANSSI classifie-t-elle les systèmes industriels ?",
    c: "En classes 1, 2 et 3 selon la gravité des conséquences d'une attaque ; la classe 3 impose les mesures les plus strictes, jusqu'aux flux unidirectionnels",
    w: [
      "En niveaux A, B et C selon la superficie de l'usine",
      "Uniquement selon le nombre d'automates déployés",
      "Selon la version de Windows utilisée sur les postes opérateurs"
    ],
    ex: "La méthode de classification et les mesures associées figurent dans les deux guides de l'ANSSI sur la cybersécurité des systèmes industriels. En classe 3, les échanges vers l'IT doivent être strictement unidirectionnels.",
    say: "L'ANSSI classe les systèmes industriels en classes 1, 2 et 3 selon l'impact potentiel d'une attaque, avec des exigences croissantes allant jusqu'à l'échange unidirectionnel par diode pour la classe 3."
  },
  {
    q: "Quelles mesures font partie des fondamentaux de la sécurisation OT ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "Inventaire des actifs et cartographie des flux",
      "Cloisonnement IT/OT via une DMZ dédiée",
      "Contrôle strict des accès distants et des supports amovibles",
      "Sauvegardes hors ligne des programmes d'automates (API) et configurations"
    ],
    w: [
      "Scan actif Nmap hebdomadaire sur tous les automates",
      "Installation automatique de toutes les mises à jour Windows sur les IHM"
    ],
    ex: "On complète ces bases par une supervision passive, un domaine Active Directory distinct pour l'OT, un mode dégradé manuel documenté et des exercices de crise conjoints avec les équipes d'exploitation.",
    say: "Les bases de la sécurité OT reposent sur l'inventaire passif, la cartographie des flux, le cloisonnement entre IT et OT par DMZ, le contrôle des accès distants et des clés USB, ainsi que les sauvegardes hors ligne des programmes d'automates."
  },
  {
    q: "Un pare-feu industriel doté d'inspection approfondie (DPI) pour Modbus permet de…",
    c: "N'autoriser que la lecture des registres et bloquer l'écriture ou le chargement d'un programme dans l'automate",
    w: [
      "Chiffrer nativement le trafic Modbus sur le réseau",
      "Ajouter un mécanisme d'authentification intégré au protocole Modbus",
      "Accélérer la cadence d'interrogation des capteurs"
    ],
    ex: "Un pare-feu classique ne voit que le port TCP 502. Le DPI analyse les codes fonction Modbus : on peut ainsi autoriser la supervision SCADA à écrire tout en limitant l'Historian à la lecture seule.",
    say: "Contrairement à un pare-feu classique qui ne filtre que le port 502, un pare-feu industriel avec DPI comprend les codes fonction Modbus et peut autoriser uniquement la lecture tout en bloquant l'écriture ou le chargement de programme."
  },
  {
    q: "Un rançongiciel est détecté dans le réseau OT. En quoi la réponse à incident diffère-t-elle de l'IT ?",
    c: "Les décisions se prennent conjointement avec les équipes d'exploitation : d'abord la sécurité des personnes et la mise en repli sûr du procédé, puis l'isolation",
    w: [
      "Il faut couper immédiatement l'alimentation de tous les automates",
      "On applique exactement les mêmes réflexes qu'en IT sans impliquer la production",
      "On attend tranquillement la fin de l'équipe de quart avant d'agir"
    ],
    ex: "Un arrêt brutal peut être plus dangereux que l'attaque elle-même. Il faut un plan de réponse préparé à l'avance : qui décide l'arrêt de production, comment basculer en mode manuel et où sont stockées les sauvegardes saines des programmes d'automates.",
    say: "En cas de rançongiciel en OT, on coordonne immédiatement avec les équipes d'exploitation : on privilégie la sûreté des personnes et la mise en état sûr du procédé avant d'isoler, car une coupure brutale peut être plus dangereuse que l'attaque."
  },
  {
    q: "Comment aborderiez-vous la sécurisation du réseau industriel d'une usine dont on ne connaît presque rien ?",
    ans: "Je commence par établir une visibilité fiable avec les équipes d'exploitation, grâce à un inventaire passif sans scan actif (Cisco Cyber Vision, Nozomi, Claroty) pour recenser les équipements, les versions, les flux et tous les points d'entrée externes, y compris les accès prestataires et les modems. Je classifie ensuite les systèmes selon la méthode de l'ANSSI ou les zones et conduits de l'IEC 62443. Je lance des gains rapides prioritaires : cloisonner l'OT et l'IT via une DMZ avec pare-feu, supprimer les accès distants directs pour basculer les prestataires sur un bastion avec MFA et enregistrement de session, mettre en place une station blanche pour les clés USB et réaliser des sauvegardes hors ligne des programmes d'automates et configurations. Enfin, je déploie la segmentation interne en zones, un domaine dédié à l'OT, une supervision passive des anomalies, des correctifs planifiés en fenêtre de maintenance avec l'accord du constructeur et un plan de réponse à incident co-construit avec la production.",
    say: "Je commencerais avec l'exploitation par un inventaire passif sans scan actif, puis une classification ANSSI ou IEC 62443. Ensuite, cloisonnement entre IT et OT par DMZ, bastion MFA pour les prestataires, station blanche et sauvegardes hors ligne des automates, avant la segmentation interne, le monitoring passif et un plan de crise commun avec la production."
  },
  {
    q: "Expliquez en quoi la cybersécurité OT diffère de la cybersécurité IT.",
    ans: "En OT, la priorité absolue est la disponibilité et la sûreté des personnes et des équipements : on ne peut pas arrêter une ligne de production pour appliquer un correctif, et une mauvaise manipulation peut provoquer un accident physique. Les équipements ont une durée de vie de 15 à 25 ans, tournent souvent sur d'anciens OS et ne peuvent être mis à jour qu'avec la validation du constructeur. Les protocoles industriels historiques comme Modbus ou S7 n'offrent ni authentification ni chiffrement. Les scans actifs et les agents EDR classiques risquent de perturber le temps réel, donc on s'appuie sur une détection passive. La protection repose avant tout sur l'architecture : modèle de Purdue, zones et conduits IEC 62443, DMZ entre IT et OT, contrôle strict des accès distants et des supports amovibles. Enfin, toute décision en cas d'incident se prend conjointement avec les équipes d'exploitation.",
    say: "En OT, la disponibilité et la sûreté priment sur la confidentialité. Le matériel dure 15 à 25 ans sur d'anciens OS avec des protocoles non sécurisés comme Modbus, et on évite les scans actifs. On protège donc surtout par l'architecture Purdue, l'IEC 62443, la DMZ, le bastion et le monitoring passif, toujours en coordination avec la production."
  }
];

// ---------- Module 29 (0..24) : Journaux et détection ----------
globalThis.TFR[29] = [
  {
    q: "Quel est le type d'ouverture de session (Logon Type) dans l'événement Windows 4624 pour une connexion RDP ? Indiquez uniquement le chiffre.",
    ex: "2 = interactif (au clavier), 3 = réseau (partage SMB, majorité des outils distants), 10 = RemoteInteractive (RDP), 5 = service, 7 = déverrouillage de session, 11 = ouverture avec identifiants mis en cache.",
    say: "Dans l'événement Windows 4624, le type d'ouverture de session pour une connexion RDP est le 10, RemoteInteractive, tandis que le 2 est interactif local et le 3 correspond à une connexion réseau."
  },
  {
    q: "Quel est le type d'ouverture de session (Logon Type) dans l'événement 4624 lors d'un accès à un partage réseau SMB ? Indiquez uniquement le chiffre.",
    ex: "Une connexion réseau (type 3) ne dépose pas les identifiants en mémoire sur la machine distante, contrairement aux types 2 et 10. De nombreuses connexions de type 3 depuis un même compte vers des dizaines de postes sont un signal typique de déplacement latéral.",
    say: "L'accès à un partage réseau SMB génère un événement 4624 de type 3 : un même compte effectuant de nombreuses ouvertures de type 3 vers plusieurs machines est un indicateur fort de déplacement latéral."
  },
  {
    q: "Que signifie l'événement Windows 4672 ?",
    c: "L'ouverture de session d'un compte doté de privilèges spéciaux (droits administrateur)",
    w: [
      "Un échec d'authentification",
      "La création d'un nouveau compte utilisateur",
      "La réinitialisation d'un mot de passe"
    ],
    ex: "L'événement 4672 est journalisé juste après un 4624 lors d'une connexion privilégiée. Il est très utile pour repérer où et quand des comptes administrateurs se connectent — en particulier sur des postes de travail, ce que le modèle en niveaux (Tiering) interdit.",
    say: "L'événement 4672 signale l'attribution de privilèges spéciaux à l'ouverture de session : il permet de tracer immédiatement les connexions de comptes administrateurs, notamment sur des postes utilisateurs."
  },
  {
    q: "Que signifie l'événement Windows 4648 ?",
    c: "Une tentative d'ouverture de session avec des identifiants explicites (runas, connexion sous un autre compte)",
    w: [
      "Le verrouillage d'un compte utilisateur",
      "La modification de la politique d'audit",
      "L'installation d'un nouveau service Windows"
    ],
    ex: "Cet événement indique qu'un processus ou un utilisateur utilise les identifiants d'un autre compte depuis la machine. Corrélé avec un 4624 de type 3 sur la cible, il aide à reconstituer le cheminement d'un attaquant.",
    say: "L'événement 4648 trace une ouverture de session avec des identifiants explicites, comme via runas : corrélé à un 4624 de type 3 sur la machine cible, il permet de suivre un déplacement latéral."
  },
  {
    q: "Quel est l'Event ID dans le journal System indiquant l'installation d'un nouveau service Windows ?",
    ex: "PsExec et de nombreux outils offensifs créent un service sur la machine distante. L'apparition d'un nouveau service sur un serveur ou un contrôleur de domaine hors changement planifié mérite une alerte. Dans le journal Security, l'équivalent est l'Event ID 4697.",
    say: "L'Event ID 7045 dans le journal System signale l'installation d'un nouveau service Windows, tout comme le 4697 dans le journal Security ; c'est un indicateur classique d'exécution distante comme PsExec."
  },
  {
    q: "Quel est l'Event ID Windows indiquant la création d'une tâche planifiée ?",
    ex: "Les tâches planifiées sont une technique très courante de persistance et d'exécution distante (MITRE ATT&CK T1053). Leur journalisation nécessite d'activer la sous-catégorie d'audit Other Object Access Events.",
    say: "L'Event ID 4698 indique la création d'une tâche planifiée, une technique très fréquente de persistance référencée T1053 dans MITRE ATT&CK."
  },
  {
    q: "Que faut-il activer pour que l'événement 4688 (création de processus) soit réellement exploitable en détection ?",
    c: "La journalisation de la ligne de commande du processus (GPO « Include command line in process creation events »)",
    w: [
      "L'audit d'accès aux fichiers partagés",
      "La journalisation des requêtes DNS",
      "Le journal de débogage du processus LSASS"
    ],
    ex: "Sans la ligne de commande, on voit seulement que powershell.exe a été lancé ; avec elle, on voit la commande encodée (powershell -enc …). Pour encore plus de contexte (empreinte du binaire, processus parent complet), on déploie Sysmon Event ID 1.",
    say: "Pour rendre l'événement 4688 vraiment utile, il faut activer l'inclusion de la ligne de commande par GPO afin de voir les arguments exécutés, ou compléter avec Sysmon Event 1."
  },
  {
    q: "Que signifie l'événement 4771 sur un contrôleur de domaine ?",
    c: "Un échec de pré-authentification Kerberos — le plus souvent un mot de passe incorrect",
    w: [
      "La délivrance d'un ticket TGT",
      "La délivrance d'un ticket de service (TGS)",
      "La modification du mot de passe du compte krbtgt"
    ],
    ex: "De nombreux 4771 visant des comptes différents depuis une même IP révèlent un password spraying via Kerberos, qui n'apparaît pas dans le 4625. Pour rappel : 4768 = demande de TGT, 4769 = demande de ticket de service.",
    say: "Sur un contrôleur de domaine, l'événement 4771 indique un échec de pré-authentification Kerberos, souvent lié à un mauvais mot de passe ; répété sur de nombreux comptes depuis une même source, il trahit un password spraying."
  },
  {
    q: "Que journalise l'événement 4776 sur un contrôleur de domaine ?",
    c: "Une tentative de validation d'identifiants via NTLM",
    w: [
      "La délivrance d'un ticket Kerberos",
      "La modification d'une stratégie de groupe (GPO)",
      "La réplication Active Directory entre contrôleurs de domaine"
    ],
    ex: "Le 4776 permet d'identifier quels systèmes utilisent encore NTLM avant de le restreindre, et de repérer des tentatives de force brute NTLM. Le code d'erreur 0xC000006A indique un mot de passe erroné.",
    say: "L'événement 4776 trace la validation d'identifiants en NTLM sur le contrôleur de domaine : il aide à cartographier les usages NTLM restants et à détecter les attaques par force brute NTLM."
  },
  {
    q: "Dans les journaux, comment le password spraying se distingue-t-il d'une attaque par force brute classique ?",
    c: "Le spraying teste un ou deux mots de passe sur une multitude de comptes depuis une même source ; la force brute multiplie les essais sur un seul compte",
    w: [
      "Le spraying déclenche systématiquement un événement 4740 de verrouillage sur chaque compte",
      "Le spraying ne laisse aucune trace dans les journaux d'authentification",
      "Les deux attaques produisent exactement la même signature dans les logs"
    ],
    ex: "Le password spraying reste volontairement sous le seuil de verrouillage de chaque compte, si bien qu'une règle « plus de 10 échecs sur un compte » ne le voit pas. Il faut une règle détectant une même source ciblant de nombreux utilisateurs distincts en peu de temps.",
    say: "Contrairement à la force brute qui s'acharne sur un compte, le password spraying fait une ou deux tentatives sur de nombreux comptes depuis une même source pour éviter le verrouillage ; il exige donc une corrélation par source sur plusieurs utilisateurs."
  },
  {
    q: "Quel événement Sysmon journalise l'accès d'un processus à la mémoire d'un autre processus (par exemple LSASS) ?",
    c: "Event ID 10 (ProcessAccess)",
    w: [
      "Event ID 1",
      "Event ID 3",
      "Event ID 22"
    ],
    ex: "La lecture de la mémoire de LSASS avec les droits PROCESS_VM_READ par un processus inhabituel est un indicateur classique d'extraction d'identifiants (Mimikatz, procdump).",
    say: "Sysmon Event ID 10, ProcessAccess, détecte lorsqu'un processus ouvre un accès mémoire sur un autre processus comme LSASS, ce qui est un marqueur typique de dump d'identifiants."
  },
  {
    q: "Que journalise Sysmon Event ID 22 ?",
    c: "Une requête DNS effectuée par un processus",
    w: [
      "Une modification du registre Windows",
      "La création d'un fichier sur le disque",
      "Le chargement d'un pilote noyau"
    ],
    ex: "Cet événement associe directement le nom de domaine résolu au processus appelant : par exemple Word résolvant un domaine suspect ou un malware contactant son serveur C2. Rappels Sysmon : 1 = processus, 3 = réseau, 11 = fichier, 13 = registre.",
    say: "Sysmon Event ID 22 journalise les requêtes DNS avec le processus à l'origine de la résolution, ce qui permet par exemple de repérer un logiciel bureautique ou un malware contactant un domaine suspect."
  },
  {
    q: "Qu'est-ce que Windows Event Forwarding (WEF) ?",
    c: "Un mécanisme natif Windows permettant aux postes et serveurs de transférer des événements sélectionnés vers un serveur collecteur (WEC) sans agent tiers",
    w: [
      "L'envoi automatique des journaux Windows par e-mail",
      "La synchronisation directe des journaux locaux vers Entra ID",
      "La rotation automatique des journaux selon leur taille maximale"
    ],
    ex: "Les abonnements WEF se déploient facilement par GPO, puis le SIEM collecte les journaux depuis le serveur WEC. C'est intégré et gratuit, mais le filtrage des abonnements doit être soigneusement conçu.",
    say: "Windows Event Forwarding est une fonctionnalité native qui permet aux machines Windows d'envoyer leurs événements par GPO vers un collecteur WEC sans installer d'agent tiers, avant ingestion dans le SIEM."
  },
  {
    q: "Pourquoi les journaux deviennent-ils quasiment inexploitables en investigation sans synchronisation NTP ?",
    c: "Si les horloges des machines dérivent, il devient impossible de reconstituer la chronologie exacte des événements entre plusieurs systèmes",
    w: [
      "Parce que sans NTP, le système cesse d'écrire les journaux",
      "Parce qu'un SIEM rejette techniquement tout journal sans NTP",
      "Parce que le protocole NTP assure le chiffrement des journaux"
    ],
    ex: "Toutes les sources doivent être synchronisées sur les mêmes serveurs NTP, avec des horodatages en UTC ou accompagnés du fuseau horaire. Sans cela, la chaîne « connexion, exécution, flux réseau » ne peut plus être corrélée de façon fiable.",
    say: "Sans synchronisation NTP homogène, les horloges dérivent entre les serveurs et les pare-feu, ce qui empêche de reconstituer une chronologie fiable lors d'une investigation."
  },
  {
    q: "Quelles sources de journaux sont indispensables pour mener une investigation de sécurité ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "DHCP — pour savoir quelle machine détenait quelle adresse IP à un instant donné",
      "Requêtes DNS",
      "Pare-feu et proxy web",
      "VPN et RADIUS"
    ],
    w: [
      "Le journal d'impression des fonds d'écran",
      "Le cache du navigateur web de l'administrateur"
    ],
    ex: "À compléter par les contrôleurs de domaine, l'EDR et les journaux cloud (connexions Entra ID). Sans les baux DHCP, une adresse IP vue dans le proxy ne peut pas être rattachée avec certitude à un poste précis.",
    say: "Pour investiguer efficacement, il faut croiser les journaux DHCP, DNS, pare-feu, proxy, VPN et RADIUS, en plus des contrôleurs de domaine, de l'EDR et des journaux cloud."
  },
  {
    q: "Quelle durée de conservation la CNIL recommande-t-elle généralement pour les journaux d'accès et de sécurité ?",
    c: "Généralement entre 6 mois et 1 an",
    w: [
      "1 semaine",
      "Une conservation illimitée",
      "10 ans"
    ],
    ex: "Il s'agit d'une recommandation de référence, et non d'une durée unique valable pour tous les cas réglementaires. Le délai moyen de détection d'une intrusion se compte souvent en semaines ou en mois : conserver moins de 6 mois empêche souvent d'investiguer. Comme les logs contiennent des données personnelles, ils relèvent aussi du RGPD.",
    say: "La CNIL recommande généralement de conserver les journaux de sécurité entre 6 mois et 1 an, un compromis entre le respect du RGPD et la capacité à investiguer des intrusions détectées tardivement."
  },
  {
    q: "Comment protéger les journaux contre toute altération ou suppression par un attaquant ?",
    c: "En les transmettant immédiatement vers un serveur central où les sources n'ont qu'un droit d'écriture, et en restreignant strictement l'accès au SIEM",
    w: [
      "En les conservant uniquement en local sur chaque machine",
      "En désactivant la journalisation sur les serveurs critiques",
      "En les chiffrant avec le mot de passe de l'administrateur local"
    ],
    ex: "Un attaquant disposant des droits administrateur peut effacer les journaux locaux (événement 1102). En revanche, la copie déjà envoyée vers le SIEM ou un stockage immuable reste intacte pour l'investigation.",
    say: "Pour empêcher un attaquant d'effacer ses traces, on centralise les journaux en temps réel sur un serveur où les sources n'ont qu'un droit d'ajout, avec un accès au SIEM strictement cloisonné."
  },
  {
    q: "Qu'appelle-t-on une baseline (ligne de base) en détection d'intrusions ?",
    c: "La connaissance du comportement normal du système : qui travaille, d'où, à quelles heures et avec quels outils habituellement",
    w: [
      "La configuration minimale par défaut d'un SIEM",
      "La première règle de détection écrite dans le SOC",
      "Le jeu standard de journaux activés par défaut sous Windows"
    ],
    ex: "Une anomalie ne ressort que par contraste avec la normale : un administrateur connecté en pleine nuit depuis un pays inhabituel, ou un comptable lançant PowerShell. Sans baseline, tous les événements se ressemblent.",
    say: "La baseline représente le comportement normal du parc et des utilisateurs : c'est cette référence qui permet de repérer rapidement une anomalie comme un comptable exécutant PowerShell ou une connexion nocturne inhabituelle."
  },
  {
    q: "Pourquoi faut-il tester régulièrement chaque règle de détection (par exemple avec Atomic Red Team) ?",
    c: "Pour vérifier que la source de logs remonte bien et que la règle déclenche réellement une alerte, au lieu de rester silencieuse",
    w: [
      "Pour accélérer les performances de requête du SIEM",
      "Parce que c'est une obligation imposée par la licence du SIEM",
      "Pour réduire le volume de stockage des journaux"
    ],
    ex: "Une source peut cesser d'envoyer ses logs ou changer de format après une mise à jour. Des tests réguliers (detection testing) révèlent ces angles morts avant qu'un vrai attaquant n'en profite.",
    say: "Tester régulièrement les règles de détection avec des outils comme Atomic Red Team garantit que la chaîne de collecte fonctionne toujours et que l'alerte se déclenche réellement, sans angle mort caché."
  },
  {
    q: "Qu'est-ce qui mesure le mieux la couverture de détection d'un SOC ?",
    c: "Une cartographie sur la matrice MITRE ATT&CK : quelles techniques d'attaque sont détectées et lesquelles ne le sont pas",
    w: [
      "Le nombre total de règles actives dans le SIEM",
      "Le volume quotidien de journaux ingérés en gigaoctets",
      "Le nombre d'alertes générées chaque jour"
    ],
    ex: "Avoir 1 000 règles ne prouve pas une bonne couverture si elles couvrent toutes les mêmes scénarios. La matrice MITRE ATT&CK met en évidence les lacunes et aide à prioriser les prochaines détections à créer.",
    say: "La couverture de détection se mesure sur la matrice MITRE ATT&CK plutôt qu'au nombre de règles ou au volume de logs : elle montre concrètement quelles techniques sont couvertes et où sont les angles morts."
  },
  {
    q: "Votre SIEM génère 500 alertes par jour et les analystes ne les traitent plus. Quelle est la bonne réaction ?",
    c: "Affiner les règles : éliminer le bruit, ajouter des exclusions et du contexte, et ne garder que des alertes réellement actionnables",
    w: [
      "Désactiver temporairement le SIEM",
      "Recruter immédiatement 10 analystes supplémentaires",
      "Rediriger toutes les alertes dans une boîte e-mail générique"
    ],
    ex: "Chaque alerte doit avoir un niveau de criticité clair et un playbook associé. Une alerte qui ne déclenche jamais aucune action doit être réglée ou supprimée, sinon une vraie attaque passera inaperçue dans la fatigue d'alerte.",
    say: "Face à la fatigue d'alerte, il faut régler le SIEM : supprimer le bruit, ajouter des exclusions légitimes et du contexte, et ne conserver que des alertes qualifiées associées à un playbook d'action."
  },
  {
    q: "Quels événements méritent une alerte immédiate ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "L'ajout d'un compte au groupe Domain Admins",
      "L'effacement du journal de sécurité Windows (Event ID 1102)",
      "L'installation d'un nouveau service sur un contrôleur de domaine",
      "Un processus Microsoft Office qui lance PowerShell"
    ],
    w: [
      "L'ouverture de session réussie d'un utilisateur le matin",
      "L'impression d'un document bureautique"
    ],
    ex: "Ce sont des événements rares à très fort rapport signal/bruit : quasi inexistants en fonctionnement normal, mais caractéristiques d'une compromission.",
    say: "Un ajout dans Domain Admins, un effacement du journal de sécurité 1102, un nouveau service sur un contrôleur de domaine ou Office qui lance PowerShell sont des événements rares à fort signal qui justifient une alerte immédiate."
  },
  {
    q: "Pourquoi vaut-il mieux filtrer les journaux à la source ou sur le collecteur plutôt qu'une fois dans le SIEM ?",
    c: "Parce que les licences et le stockage du SIEM sont souvent facturés au volume : le bruit coûte cher et ralentit les recherches",
    w: [
      "Parce qu'un SIEM est incapable de filtrer les événements reçus",
      "Parce que le RGPD interdit tout filtrage côté SIEM",
      "Parce que le filtrage à la source chiffre automatiquement les journaux"
    ],
    ex: "Le filtrage doit toutefois rester réfléchi : il faut d'abord valider quels événements sont nécessaires aux règles de détection et aux investigations, sous peine d'écarter précisément la trace dont on aura besoin.",
    say: "Filtrer les logs dès la source ou le collecteur évite de payer licence et stockage SIEM pour du bruit tout en gardant des recherches rapides, à condition de bien valider d'abord les événements indispensables à la détection."
  },
  {
    q: "Comment mettriez-vous en place la journalisation dans une entreprise où les logs ne sont encore stockés qu'en local sur les machines ?",
    ans: "Je commence par définir les objectifs : quels scénarios d'attaque détecter et quelles traces garantir pour les investigations. Côté Windows, je déploie par GPO une politique d'audit avancée (Advanced Audit Policy), l'événement 4688 avec ligne de commande, la journalisation PowerShell Script Block (4104), ainsi que Sysmon avec une configuration éprouvée sur les serveurs et postes sensibles. Je centralise ensuite les journaux vers un SIEM via WEF/WEC ou des agents (Wazuh, Elastic), en ajoutant syslog pour les équipements réseau et Linux, ainsi que les logs DNS, DHCP, pare-feu, VPN, proxy et Entra ID. J'impose une synchronisation NTP homogène, une conservation de 6 à 12 mois, un envoi en écriture seule depuis les sources et un accès strictement restreint au SIEM. Enfin, je déploie des règles sur les cas prioritaires — force brute et password spraying, modification de groupes privilégiés, effacement de journaux, nouveaux services, connexion d'administrateurs sur postes utilisateurs — avec des tests réguliers, des playbooks et une supervision de la santé des sources.",
    say: "Je définis d'abord les scénarios à détecter, puis j'active l'audit Windows avancé par GPO avec 4688 en ligne de commande, PowerShell 4104 et Sysmon. Je centralise tout vers le SIEM avec les logs réseau, DNS, DHCP, pare-feu, VPN et Entra ID, sur une base NTP, conservés 6 à 12 mois en écriture seule, avec des règles prioritaires testées et des playbooks."
  },
  {
    q: "Comment détecter dans les journaux le déplacement latéral d'un attaquant au sein d'un domaine Active Directory ?",
    ans: "J'analyse d'abord qui s'authentifie et vers quelles machines : des événements 4624 de type 3 ou 10 d'un même compte vers de nombreux hôtes en peu de temps, et surtout des connexions privilégiées (4672) sur des postes de travail. Je surveille le 4648 pour l'utilisation d'identifiants explicites, les événements 7045 ou 4697 pour la création de services distants (type PsExec), le 4698 pour de nouvelles tâches planifiées, ainsi que les exécutions WMI ou WinRM dans le 4688 ou Sysmon Event 1. Côté Kerberos, je recherche les anomalies comme le 4769 chiffré en RC4 ou des demandes de tickets vers des services inhabituels. Avec Sysmon Event 3 et les pare-feu, je repère les connexions SMB, RDP ou WinRM de poste à poste, anormales en production. Enfin, je compare avec la baseline et je reconstruis la chronologie dans le SIEM en corrélant les adresses IP aux machines grâce aux journaux DHCP.",
    say: "Pour repérer un déplacement latéral, je croise les 4624 de type 3 et 10 d'un même compte sur plusieurs machines, les connexions admin 4672 sur des postes, le 4648, les créations de services 7045 et tâches 4698, les anomalies Kerberos 4769, ainsi que les flux SMB, RDP ou WinRM entre postes dans Sysmon 3, corrélés au DHCP et à la baseline."
  }
];
