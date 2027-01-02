/* Version francaise de toutes les cartes des Modules 15 (27 cartes), 16 (25 cartes) et 17 (26 cartes).
   Les indices correspondent exactement a l'ordre des cartes dans data/m15.js, data/m16.js et data/m17.js (les ID SM-2 ne changent pas). */
globalThis.TFR = globalThis.TFR || {};

// ---------- Module 15 (0..26) : SOC, SIEM, IDS/IPS, reponse a incident, forensique ----------
globalThis.TFR[15] = [
  // 0 (m)
  {
    q: "Quel est le rôle d'un SIEM ?",
    c: "Collecter et normaliser les journaux de multiples sources, corréler les événements et générer des alertes",
    w: [
      "Bloquer le trafic réseau en coupure (inline)",
      "Chiffrer uniquement les fichiers de journaux",
      "Remplacer complètement un EDR sur les postes"
    ],
    ex: "Exemples de SIEM : Splunk, Microsoft Sentinel, QRadar, Elastic, Wazuh ou encore Sekoia.io.",
    say: "Un SIEM collecte et normalise les journaux issus de multiples sources, corrèle les événements entre eux et génère des alertes pour les analystes SOC."
  },
  // 1 (m)
  {
    q: "Qu'est-ce qu'un SOAR ?",
    c: "L'orchestration et l'automatisation de la réponse aux incidents via des scénarios prédéfinis (playbooks)",
    w: [
      "Un type de sonde de détection d'intrusion (IDS)",
      "Un format universel d'écriture de règles de détection",
      "Un protocole de transport des journaux réseau"
    ],
    ex: "Par exemple, enrichir automatiquement un IoC, isoler un poste via l'EDR et bloquer une adresse IP sur le pare-feu selon un playbook.",
    say: "Un SOAR automatise et orchestre la réponse aux incidents grâce à des playbooks, par exemple pour enrichir un indicateur ou isoler automatiquement un poste compromis."
  },
  // 2 (m)
  {
    q: "Qu'est-ce qu'un faux négatif (false negative) en détection ?",
    c: "Une attaque a réellement eu lieu, mais aucune alerte n'a été déclenchée",
    w: [
      "Une alerte s'est déclenchée alors qu'il n'y avait aucune attaque",
      "Une attaque a eu lieu et a bien généré une alerte",
      "Il n'y a eu ni attaque ni alerte"
    ],
    ex: "Un faux négatif est le cas le plus dangereux : l'attaque passe inaperçue. Un faux positif correspond à une alerte sans attaque réelle, source de fatigue aux alertes. On réduit les deux par le tuning et les tests de détection.",
    say: "Un faux négatif signifie qu'une attaque réelle s'est produite sans déclencher d'alerte : c'est le cas le plus critique car l'intrusion passe inaperçue."
  },
  // 3 (m)
  {
    q: "Qu'est-ce qu'un faux positif (false positive) dans un SOC ?",
    c: "Une alerte s'est déclenchée alors qu'il n'y avait pas d'attaque réelle",
    w: [
      "Une attaque réelle passée sans aucune alerte",
      "Une alerte confirmée correspondant à un vrai incident",
      "Une erreur de format lors de la collecte des logs"
    ],
    ex: "Un trop grand nombre de faux positifs provoque une fatigue aux alertes (alert fatigue) chez les analystes. La solution passe par l'affinage (tuning) des règles de détection.",
    say: "Un faux positif est une alerte déclenchée sur une activité légitime sans attaque réelle ; trop de faux positifs créent de la fatigue aux alertes et imposent un tuning des règles."
  },
  // 4 (i)
  {
    q: "Indicateur SOC : quel est le sigle du temps moyen de détection d'un incident ?",
    ex: "MTTD = Mean Time To Detect (temps moyen de détection). À ne pas confondre avec le MTTR (Mean Time To Respond / Remediate), le temps moyen de réponse ou de remédiation.",
    say: "Le MTTD mesure le temps moyen nécessaire pour détecter un incident, tandis que le MTTR mesure le temps moyen pour y répondre et le corriger."
  },
  // 5 (o)
  {
    q: "Remettez dans l'ordre les étapes du triage d'une alerte par un analyste SOC N1.",
    items: [
      "Identifier la règle déclenchée et sa raison",
      "Vérifier le contexte de l'utilisateur et de la machine",
      "Enrichir les IoC (réputation IP, domaine, hash)",
      "Analyser les événements corrélés avant et après",
      "Clôturer en faux positif ou escalader avec un ticket complet"
    ],
    ex: "Un bon ticket d'escalade précise clairement quoi, où, quand, ce qui a déjà été vérifié, les IoC collectés et l'action proposée.",
    say: "Lors du triage N1, je comprends d'abord la règle déclenchée, je vérifie le contexte utilisateur et machine, j'enrichis les indicateurs, j'analyse les événements autour, puis je clôture en faux positif ou j'escalade avec un ticket complet."
  },
  // 6 (m)
  {
    q: "Qu'est-ce que le format Sigma en cybersécurité ?",
    c: "Un format ouvert et générique de règles de détection sur les journaux, convertible en requêtes pour différents SIEM",
    w: [
      "Un format de signatures dédié à l'analyse de fichiers malveillants",
      "Un ensemble de règles réseau propres à Suricata",
      "Le langage de requête propriétaire de Splunk"
    ],
    ex: "En détection, Sigma sert aux règles sur les logs (SIEM), YARA aux signatures de fichiers et de mémoire, et Snort/Suricata aux signatures réseau.",
    say: "Sigma est un format générique et ouvert pour écrire des règles de détection sur les journaux, ensuite convertibles vers différents SIEM, là où YARA cible les fichiers et Suricata le réseau."
  },
  // 7 (m)
  {
    q: "Quel langage de requête utilise-t-on dans Microsoft Sentinel ?",
    c: "KQL",
    w: [
      "SPL",
      "SQL",
      "PromQL"
    ],
    ex: "Microsoft Sentinel et Microsoft Defender XDR utilisent KQL (Kusto Query Language), tandis que Splunk utilise SPL. Savoir filtrer des événements de connexion en KQL est une compétence de base en SOC.",
    say: "Microsoft Sentinel et Defender utilisent le langage KQL, pour Kusto Query Language, tandis que Splunk s'appuie sur SPL."
  },
  // 8 (m)
  {
    q: "Quelle est la différence entre un IDS et un IPS ?",
    c: "L'IDS observe une copie du trafic en écoute passive et alerte uniquement, tandis que l'IPS est placé en coupure (inline) et peut bloquer le trafic",
    w: [
      "L'IDS bloque activement le trafic, tandis que l'IPS se contente d'alerter",
      "Ce sont deux synonymes exacts désignant le même équipement",
      "L'IPS fonctionne exclusivement sur les postes de travail et jamais sur le réseau"
    ],
    ex: "Comme l'IPS bloque en temps réel, un faux positif peut interrompre un flux métier légitime : on commence souvent par le déployer en mode détection (IDS) avant d'activer le blocage.",
    say: "Un IDS analyse une copie du trafic en passif pour générer des alertes, alors qu'un IPS est placé en coupure et peut bloquer les paquets, au risque de couper du trafic légitime en cas de faux positif."
  },
  // 9 (m)
  {
    q: "Qu'appelle-t-on le beaconing dans le trafic réseau ?",
    c: "Des connexions courtes et régulières d'une machine compromise vers un serveur de commande et contrôle (C2)",
    w: [
      "Les requêtes ARP envoyées sur le réseau local",
      "Les requêtes DHCP émises en broadcast au démarrage",
      "Les trames balises émises par une borne Wi-Fi"
    ],
    ex: "Le beaconing (balisage C2) sert au malware à demander de nouvelles instructions au serveur de l'attaquant. Autres signaux réseau suspects : tunnels DNS et exfiltrations volumineuses la nuit.",
    say: "Le beaconing correspond à des connexions courtes et périodiques d'un poste infecté vers son serveur de commande et contrôle, ce qui constitue un indicateur fort de compromission réseau."
  },
  // 10 (i)
  {
    q: "Quel moteur IDS/IPS open source est très souvent installé comme paquet sur pfSense ou OPNsense ?",
    ex: "Suricata (tout comme Snort) inspecte le trafic par signatures : en mode IDS il alerte, en mode IPS il bloque. À côté, Zeek ne bloque pas mais produit des journaux très riches de métadonnées réseau.",
    say: "Suricata, tout comme Snort, est un moteur IDS et IPS open source couramment déployé sur pfSense ou OPNsense, tandis que Zeek complète l'analyse par des métadonnées réseau détaillées."
  },
  // 11 (o)
  {
    q: "Remettez dans l'ordre les 6 phases de réponse à incident selon SANS (modèle PICERL).",
    items: [
      "Preparation (Préparation)",
      "Identification (Détection et analyse)",
      "Containment (Confinement)",
      "Eradication (Éradication)",
      "Recovery (Rétablissement)",
      "Lessons learned (Retour d'expérience)"
    ],
    ex: "En français : préparation, identification, confinement, éradication, rétablissement et retour d'expérience (RETEX). Le guide NIST SP 800-61 (rév. 2) regroupe confinement, éradication et rétablissement en une seule grande phase, pour un principe identique.",
    say: "Les six phases de réponse à incident du modèle PICERL de SANS sont la préparation, l'identification, le confinement, l'éradication, le rétablissement et enfin le retour d'expérience."
  },
  // 12 (m)
  {
    q: "Quel est le premier réflexe à adopter face à un poste suspecté d'être compromis ?",
    c: "L'isoler du réseau (via l'EDR ou en coupant le port / le câble) sans l'éteindre",
    w: [
      "Couper immédiatement son alimentation électrique",
      "Réinstaller Windows sur-le-champ pour gagner du temps",
      "Envoyer simplement un e-mail à l'utilisateur pour le prévenir"
    ],
    ex: "Éteindre la machine efface la mémoire vive (RAM), qui contient les processus actifs, les connexions réseau et parfois des clés de chiffrement ou du code injecté.",
    say: "Face à un poste compromis, mon premier réflexe est de l'isoler du réseau via l'EDR ou le port réseau sans l'éteindre, afin de bloquer la propagation tout en préservant la mémoire vive pour l'investigation."
  },
  // 13 (m)
  {
    q: "Pourquoi tient-on une main courante lors d'un incident de cybersécurité ?",
    c: "Pour consigner la chronologie horodatée des décisions et actions à des fins d'investigation, de reporting et de preuve juridique",
    w: [
      "Uniquement pour occuper les équipes pendant le rétablissement",
      "Parce que c'est une exigence technique de l'antivirus",
      "Exclusivement pour le service comptable"
    ],
    ex: "On y note l'heure, l'auteur, l'action et la justification dès les premières minutes. Elle sert à l'enquête technique, au reporting direction, à l'ANSSI, à l'assureur et au dépôt de plainte.",
    say: "La main courante trace de façon horodatée qui a fait quoi et pourquoi dès le début de la crise ; elle est indispensable pour l'investigation, la direction, l'ANSSI, l'assureur et le volet juridique."
  },
  // 14 (i)
  {
    q: "Sous quel délai maximum (en heures, nombre uniquement) faut-il notifier la CNIL après la constatation d'une violation de données personnelles ?",
    ex: "Article 33 du RGPD : notification à la CNIL dans les 72 heures dès lors qu'il existe un risque pour les droits et libertés des personnes. Si le risque est élevé, il faut aussi informer les personnes concernées (article 34), et tout consigner dans le registre interne des violations.",
    say: "Selon l'article 33 du RGPD, une violation de données personnelles présentant un risque doit être notifiée à la CNIL sous soixante-douze heures, et aux personnes concernées si le risque est élevé."
  },
  // 15 (m)
  {
    q: "Quels sont les délais de notification d'un incident significatif imposés par la directive NIS2 ?",
    c: "Alerte précoce sous 24 heures, notification d'incident sous 72 heures et rapport final sous 1 mois",
    w: [
      "Un unique rapport annuel envoyé en fin d'exercice",
      "Une simple notification unique dans un délai d'une semaine",
      "Aucune notification obligatoire auprès des autorités"
    ],
    ex: "NIS2 impose un signalement en trois temps : alerte précoce sous 24 h, première évaluation sous 72 h, puis rapport final un mois après. En France, le signalement s'effectue auprès de l'ANSSI (CERT-FR).",
    say: "La directive NIS2 impose une alerte précoce sous vingt-quatre heures, une notification d'incident sous soixante-douze heures et un rapport final sous un mois, adressés en France à l'ANSSI."
  },
  // 16 (i)
  {
    q: "En France, quel est le sigle des prestataires de réponse aux incidents de sécurité qualifiés par l'ANSSI ?",
    ex: "PRIS = Prestataires de Réponse aux Incidents de Sécurité, qualifiés par l'ANSSI pour intervenir lors de cyberattaques majeures.",
    say: "En France, les prestataires spécialisés qualifiés par l'ANSSI pour intervenir sur une cyberattaque s'appellent des PRIS, pour Prestataires de Réponse aux Incidents de Sécurité."
  },
  // 17 (m)
  {
    q: "Quelle est la recommandation officielle de l'ANSSI concernant le paiement d'une rançon lors d'une attaque par rançongiciel ?",
    c: "Ne pas payer la rançon",
    w: [
      "Payer immédiatement pour limiter l'arrêt de production",
      "Négocier pour ne payer que la moitié du montant",
      "Payer uniquement si le versement se fait en cryptomonnaie"
    ],
    ex: "Payer ne garantit ni la récupération complète des données ni l'absence de publication, tout en finançant la cybercriminalité et en incitant à de nouvelles attaques.",
    say: "L'ANSSI recommande clairement de ne jamais payer la rançon, car rien ne garantit le déchiffrement ni la suppression des données volées, et cela finance directement les attaquants."
  },
  // 18 (o)
  {
    q: "Remettez dans l'ordre la collecte des preuves numériques selon leur volatilité (de la plus volatile à la moins volatile).",
    items: [
      "Mémoire vive (RAM) et connexions réseau",
      "Processus en cours d'exécution",
      "Disque dur et système de fichiers",
      "Archives et sauvegardes"
    ],
    ex: "Conformément à la RFC 3227, on collecte d'abord les éléments les plus volatils qui disparaissent à l'extinction (RAM, connexions, processus), avant le disque et les sauvegardes. C'est pourquoi on isole un poste sans l'éteindre.",
    say: "Selon la RFC 3227, on collecte les preuves du plus volatil au moins volatil : d'abord la mémoire vive et les connexions réseau, puis les processus, ensuite le disque dur, et enfin les archives et sauvegardes."
  },
  // 19 (m)
  {
    q: "Quel outil de référence utilise-t-on pour analyser une image (dump) de mémoire vive ?",
    c: "Volatility",
    w: [
      "Wireshark",
      "Nmap",
      "Hashcat"
    ],
    ex: "Volatility permet d'extraire d'un dump RAM les processus, connexions réseau, DLL chargées, code injecté et parfois des clés. L'acquisition se fait avant extinction avec WinPmem ou DumpIt.",
    say: "Volatility est l'outil de référence pour analyser un dump mémoire et retrouver les processus, connexions et codes injectés, après une acquisition réalisée avec WinPmem ou DumpIt."
  },
  // 20 (i)
  {
    q: "Quel outil open source développé par l'ANSSI permet de collecter les artefacts Windows lors d'une réponse à incident (DFIR …) ?",
    ex: "DFIR ORC (Outil de Recherche de Compromission) collecte les journaux d'événements, ruches du registre, table MFT et artefacts Windows dans une archive prête pour l'analyse forensique. Alternatives connues : KAPE et Velociraptor.",
    say: "DFIR ORC est l'outil open source de l'ANSSI qui collecte les journaux, le registre et la MFT sur Windows en vue d'une analyse forensique, dans la même famille que KAPE et Velociraptor."
  },
  // 21 (m)
  {
    q: "Pourquoi calcule-t-on immédiatement l'empreinte (hash) d'une image disque juste après son acquisition forensique ?",
    c: "Pour prouver ultérieurement que l'image n'a pas été altérée (garantir l'intégrité de la preuve)",
    w: [
      "Pour compresser la taille du fichier image",
      "Pour chiffrer automatiquement le contenu du disque",
      "Pour accélérer la vitesse d'analyse par les outils"
    ],
    ex: "En forensique, on calcule le hash (ex. SHA-256) dès l'acquisition, on travaille uniquement sur une copie de travail et on maintient une chaîne de possession (chain of custody) rigoureuse.",
    say: "Calculer immédiatement le hash d'une image disque permet de prouver son intégrité tout au long de l'enquête, en travaillant toujours sur une copie avec une chaîne de possession documentée."
  },
  // 22 (xC)
  {
    q: "Quels artefacts Windows permettent de prouver l'exécution d'un programme ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "Fichiers Prefetch",
      "Amcache / Shimcache",
      "Clé de registre UserAssist"
    ],
    w: [
      "Le fichier hosts",
      "Le fond d'écran du bureau"
    ],
    ex: "On recoupe ces preuves d'exécution avec les journaux d'événements Windows (Event ID 4688), Sysmon Event ID 1, les tâches planifiées et les services créés.",
    say: "Sous Windows, pour prouver qu'un binaire a été exécuté, on analyse notamment les fichiers Prefetch, Amcache, Shimcache et la clé UserAssist, en complément des événements 4688 et Sysmon 1."
  },
  // 23 (mC)
  {
    q: "Que démontre la « Pyramide de la douleur » (Pyramid of Pain) en détection ?",
    c: "Détecter les comportements et TTP cause beaucoup plus de difficulté à l'attaquant que bloquer des empreintes (hashes) ou des adresses IP",
    w: [
      "Les hashes de fichiers constituent l'indicateur de détection le plus durable",
      "Les adresses IP d'un attaquant sont impossibles à changer",
      "Il suffit de bloquer les noms de domaine pour arrêter toute attaque"
    ],
    ex: "Un attaquant modifie un hash ou une adresse IP en quelques minutes. En revanche, détecter ses tactiques, techniques et procédures (TTP, mappées sur MITRE ATT&CK) l'oblige à revoir toute sa méthode.",
    say: "La Pyramide de la douleur montre qu'un attaquant change très vite un hash ou une adresse IP, alors qu'une détection fondée sur ses comportements et ses TTP le ralentit beaucoup plus durablement."
  },
  // 24 (mC)
  {
    q: "Quelle paire regroupe deux plateformes open source de Cyber Threat Intelligence (CTI) ?",
    c: "MISP et OpenCTI",
    w: [
      "Nessus et Qualys",
      "Splunk et QRadar",
      "Burp Suite et OWASP ZAP"
    ],
    ex: "MISP et OpenCTI (initiée par l'ANSSI et le CERT-EU) servent à stocker, structurer et partager les IoC et les TTP des groupes d'attaquants, puis à alimenter les SIEM et EDR.",
    say: "MISP et OpenCTI sont deux plateformes open source majeures de Threat Intelligence qui centralisent les IoC et les TTP pour enrichir la détection dans le SIEM et l'EDR."
  },
  // 25 (q)
  {
    q: "Vous êtes analyste SOC N1 et une alerte remonte. Comment la traitez-vous ?",
    ans: "Je commence par lire la règle qui s'est déclenchée pour comprendre exactement ce qu'elle détecte. Ensuite, je recueille le contexte : qui est l'utilisateur, quelle est la machine et sa criticité, ce comportement est-il habituel pour son métier et un changement récent a-t-il été planifié ? J'enrichis les indicateurs (réputation des adresses IP, domaines et hashes via VirusTotal, AbuseIPDB ou la plateforme CTI). J'examine ensuite les événements corrélés avant et après sur le même poste et le même compte : processus lancés, flux réseau, authentifications. Enfin, je tranche : s'il s'agit d'un faux positif avéré, je clôture avec une justification précise et je propose un tuning de la règle ; si la suspicion est confirmée, j'escalade au N2 selon la procédure avec un ticket structuré (quoi, où, quand, vérifications effectuées, IoC) et j'applique immédiatement les actions de confinement prévues au playbook, comme l'isolation du poste dans l'EDR.",
    say: "Je commence par comprendre la règle déclenchée, je vérifie le contexte utilisateur et machine, j'enrichis les indicateurs et j'analyse les événements avant et après. Selon le résultat, je clôture en faux positif avec proposition de tuning ou j'escalade au N2 avec un ticket complet et, si le playbook le prévoit, une isolation EDR."
  },
  // 26 (q)
  {
    q: "Un vendredi soir, plusieurs serveurs commencent à être chiffrés par un rançongiciel. Quelle est votre démarche ?",
    ans: "Ma priorité immédiate est le confinement : j'isole les segments réseau et les accès sortants sur les pare-feu et commutateurs, je déconnecte du réseau les machines touchées sans les éteindre afin de préserver la mémoire vive, et je sécurise immédiatement les sauvegardes en vérifiant leur intégrité. En parallèle, j'active la cellule de crise selon la procédure, avec un canal de communication hors bande (indépendant de l'infrastructure compromise), et j'ouvre une main courante horodatée. J'alerte la direction et le RSSI, je mobilise un prestataire PRIS (ou le contrat de réponse à incident), le DPO pour évaluer la notification CNIL sous 72 heures, l'assureur cyber, et je prépare le dépôt de plainte. Vient ensuite l'investigation pour identifier le point d'entrée, le périmètre compromis, les comptes touchés et les mécanismes de persistance, puis l'éradication (réinitialisation des mots de passe, double rotation de krbtgt, correction de la faille) et la reconstruction dans un environnement sain selon le PRA à partir de sauvegardes vérifiées. Conformément à l'ANSSI, on ne paie pas la rançon, et on termine par un RETEX pour renforcer durablement le SI.",
    say: "Je confine d'abord le réseau sans éteindre les machines et je protège les sauvegardes. J'active la cellule de crise hors bande avec une main courante, j'alerte le RSSI, un PRIS, le DPO pour le délai CNIL de soixante-douze heures et l'assureur, sans payer de rançon, avant l'investigation, l'éradication, la reprise selon le PRA et le RETEX."
  }
];

// ---------- Module 16 (0..24) : Gestion des vulnerabilites et pentest ----------
globalThis.TFR[16] = [
  // 0 (o)
  {
    q: "Remettez dans l'ordre les étapes du cycle de gestion des vulnérabilités.",
    items: [
      "Inventaire des actifs",
      "Scan et détection",
      "Priorisation par le risque",
      "Remédiation (correctifs ou mesures compensatoires)",
      "Vérification (re-scan)",
      "Reporting et suivi"
    ],
    ex: "On ne peut pas protéger ce que l'on ne connaît pas : tout commence par l'inventaire. Viennent ensuite le scan, la priorisation selon le risque réel (CVSS, EPSS, KEV, exposition Internet), la remédiation, le scan de contrôle et le reporting.",
    say: "Le cycle de gestion des vulnérabilités suit six étapes : l'inventaire des actifs, le scan, la priorisation par le risque, la remédiation, la vérification par un nouveau scan et enfin le reporting."
  },
  // 1 (m)
  {
    q: "Qu'est-ce qu'un identifiant CVE ?",
    c: "Un identifiant unique attribué à une vulnérabilité publique précise dans un produit donné",
    w: [
      "Une catégorie générique de faiblesse logicielle dans le code",
      "Un score de gravité compris entre 0 et 10",
      "Un catalogue officiel des failles activement exploitées"
    ],
    ex: "Exemple célèbre : CVE-2021-44228 correspond à Log4Shell. À ne pas confondre avec CWE (type générique de faiblesse) ni CVSS (score de gravité).",
    say: "Un CVE est l'identifiant unique d'une vulnérabilité connue et précise dans un produit, comme CVE 2021 44228 pour Log4Shell, alors que CWE classe les familles de faiblesses."
  },
  // 2 (m)
  {
    q: "À quoi correspond la nomenclature CWE ?",
    c: "Une classification des types génériques de faiblesses logicielles ou matérielles (par exemple l'injection SQL)",
    w: [
      "L'identifiant unique d'une faille précise dans un logiciel donné",
      "L'échelle de notation de gravité de 0 à 10",
      "Le centre gouvernemental français d'alerte cyber"
    ],
    ex: "CWE décrit la famille de faiblesse (ex. CWE-89 pour l'injection SQL, CWE-79 pour le XSS), tandis qu'un CVE désigne une vulnérabilité précise dans un produit. Une même CWE regroupe des milliers de CVE.",
    say: "CWE classe les types génériques de faiblesses, comme CWE 89 pour l'injection SQL, là où un CVE identifie une faille précise dans un logiciel particulier."
  },
  // 3 (i)
  {
    q: "Dans l'échelle CVSS, un score de 9,0 à 10 correspond à quel niveau de sévérité ? (en anglais ou en français)",
    a: [
      "Critical",
      "critique"
    ],
    ex: "Échelle CVSS : Critical (Critique) 9,0–10, High 7,0–8,9, Medium 4,0–6,9, Low 0,1–3,9. Le CVSS mesure la gravité technique, pas le risque métier : la priorisation dépend aussi de l'exploitation (EPSS, KEV) et de l'exposition Internet.",
    say: "Un score CVSS entre neuf et dix correspond au niveau critique, mais ce score ne mesure que la sévérité technique : pour prioriser, on le croise avec l'exposition et l'exploitation réelle."
  },
  // 4 (m)
  {
    q: "Qu'est-ce que le catalogue CISA KEV ?",
    c: "Un catalogue recensant les vulnérabilités activement exploitées dans la nature par des attaquants",
    w: [
      "Un scanner de vulnérabilités open source",
      "La formule mathématique de calcul du score CVSS",
      "Une méthodologie française d'audit de sécurité"
    ],
    ex: "KEV signifie Known Exploited Vulnerabilities. En France, on suit en parallèle les avis et alertes de sécurité publiés par le CERT-FR.",
    say: "Le catalogue CISA KEV recense les vulnérabilités réellement exploitées par les attaquants ; en France, je le croise systématiquement avec les alertes du CERT-FR pour prioriser les correctifs urgents."
  },
  // 5 (m)
  {
    q: "Que mesure le score EPSS ?",
    c: "La probabilité qu'une vulnérabilité soit exploitée dans les 30 prochains jours",
    w: [
      "La gravité technique maximale des impacts",
      "Le coût financier estimé de la remédiation",
      "Le nombre total de serveurs concernés dans l'entreprise"
    ],
    ex: "Le CVSS indique l'ampleur potentielle de l'impact, tandis que l'EPSS estime la probabilité d'exploitation à 30 jours. Combinés au catalogue KEV, ils permettent de patcher en priorité ce qui est réellement menaçant.",
    say: "L'EPSS estime la probabilité qu'une vulnérabilité soit exploitée dans les trente prochains jours : combiné au CVSS et au catalogue KEV, il aide à prioriser les correctifs les plus urgents."
  },
  // 6 (x)
  {
    q: "Quels critères faut-il prendre en compte pour prioriser une vulnérabilité en plus du score CVSS ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "L'exploitation active (CISA KEV, alertes CERT-FR)",
      "L'exposition du système sur Internet",
      "La criticité métier de l'actif",
      "La présence de mesures compensatoires"
    ],
    w: [
      "L'ordre alphabétique de l'identifiant CVE",
      "L'année de sortie du scanner de vulnérabilités"
    ],
    ex: "Une faille CVSS 7,5 sur une passerelle VPN exposée sur Internet est bien plus urgente qu'une faille CVSS 9,8 sur une machine de test totalement isolée.",
    say: "Au-delà du CVSS, je priorise selon l'exploitation active comme KEV et le CERT-FR, l'exposition sur Internet, la criticité de l'actif et l'existence de mesures compensatoires."
  },
  // 7 (m)
  {
    q: "Pourquoi un scan de vulnérabilités authentifié (avec identifiants) est-il beaucoup plus fiable qu'un scan non authentifié ?",
    c: "Le scanner lit directement de l'intérieur les versions exactes des logiciels et des correctifs installés",
    w: [
      "Parce qu'il s'exécute systématiquement en quelques secondes",
      "Parce qu'il ne génère aucun trafic réseau",
      "Parce qu'il exploite réellement chaque faille détectée"
    ],
    ex: "Un scan externe sans authentification se limite aux ports ouverts et aux bannières réseau, ce qui entraîne davantage de faux positifs et de failles manquées (faux négatifs).",
    say: "Un scan authentifié est nettement plus précis car il consulte directement les paquets, logiciels et correctifs installés sur la machine, au lieu d'estimer les versions à partir des bannières réseau."
  },
  // 8 (i)
  {
    q: "Quel scanner de vulnérabilités open source est développé par Greenbone ?",
    ex: "OpenVAS (au sein de Greenbone Vulnerability Management, GVM) est la référence open source. Côté solutions commerciales, on retrouve surtout Nessus, Qualys et Rapid7 InsightVM.",
    say: "OpenVAS, intégré à la suite Greenbone GVM, est le principal scanner de vulnérabilités open source, aux côtés d'outils commerciaux comme Nessus, Qualys ou Rapid7."
  },
  // 9 (m)
  {
    q: "Que faire lorsqu'une vulnérabilité ne peut pas être corrigée par un patch (par exemple sur un équipement industriel ancien) ?",
    c: "Mettre en place des mesures compensatoires (isolement, ACL, surveillance) et faire formaliser l'acceptation du risque résiduel par le propriétaire du risque",
    w: [
      "Ne rien faire puisqu'aucun correctif n'est disponible",
      "Désactiver les mises à jour sur l'ensemble du parc par cohérence",
      "Supprimer l'équipement du périmètre du scanner pour nettoyer le rapport"
    ],
    ex: "On réduit l'exposition autrement : VLAN dédié, filtrage réseau strict (ACL), désactivation des services inutiles et supervision renforcée. Le risque résiduel est accepté formellement par le métier avec une date de revue et un plan de remplacement.",
    say: "Quand un correctif est impossible, j'applique des mesures compensatoires comme l'isolement dans un VLAN dédié, des ACL et de la supervision, puis je fais formaliser l'acceptation du risque résiduel avec une date de révision."
  },
  // 10 (m)
  {
    q: "En quoi un test d'intrusion (pentest) diffère-t-il d'un scan de vulnérabilités ?",
    c: "Un auditeur humain exploite activement les faiblesses et combine des chaînes d'attaque dans un périmètre autorisé",
    w: [
      "Il est entièrement automatisé sans intervention humaine",
      "Il se limite strictement à la recherche de CVE connus",
      "Il est exécuté automatiquement chaque jour sur tout le SI"
    ],
    ex: "Les deux approches sont complémentaires : le scan couvre un périmètre large et fréquent de façon automatisée, tandis que le pentest va en profondeur de manière périodique pour prouver l'impact réel.",
    say: "Contrairement au scan automatisé qui détecte largement des vulnérabilités connues, un pentest est mené par un auditeur qui exploite les failles et enchaîne des rebonds pour démontrer l'impact réel."
  },
  // 11 (m)
  {
    q: "En quoi consiste un test d'intrusion en « boîte grise » (grey box) ?",
    c: "L'auditeur dispose d'informations partielles ou d'un compte utilisateur standard",
    w: [
      "L'auditeur ne reçoit absolument aucune information préalable",
      "L'auditeur dispose de l'intégralité du code source, des schémas et des accès admin",
      "Le test porte exclusivement sur l'intrusion physique dans les locaux"
    ],
    ex: "Le mode boîte grise est très répandu en test interne pour simuler un collaborateur malveillant ou un poste déjà compromis, tout en optimisant le temps d'audit.",
    say: "Un pentest en boîte grise fournit à l'auditeur des informations partielles ou un compte utilisateur standard, ce qui simule efficacement un poste compromis tout en optimisant la durée de l'audit."
  },
  // 12 (m)
  {
    q: "Quelle est la différence entre un exercice Red Team et un pentest classique ?",
    c: "La Red Team simule un attaquant réel de façon furtive vers un objectif métier précis afin d'évaluer aussi la détection et la réaction du SOC",
    w: [
      "La Red Team cherche le maximum de vulnérabilités techniques sur une très courte durée",
      "La Red Team intervient sans aucune autorisation écrite de la direction",
      "La Red Team se limite à lancer des scans automatisés"
    ],
    ex: "Le pentest vise l'exhaustivité technique sur un périmètre donné. La Red Team agit furtivement sur un scénario réaliste pour tester la capacité de la Blue Team / du SOC à détecter et réagir ; elle s'adresse aux organisations déjà matures.",
    say: "Alors qu'un pentest cherche un maximum de failles dans un périmètre donné, un exercice Red Team simule un attaquant furtif avec un objectif précis pour tester concrètement la détection et la réaction du SOC."
  },
  // 13 (o)
  {
    q: "Remettez dans l'ordre les étapes d'un test d'intrusion (pentest).",
    items: [
      "Cadrage et autorisation écrite",
      "Reconnaissance",
      "Énumération",
      "Exploitation",
      "Post-exploitation",
      "Rapport de restitution",
      "Contre-audit (re-test)"
    ],
    ex: "Sans convention d'audit signée, toute tentative d'intrusion constitue un délit en France (article 323-1 du Code pénal : accès frauduleux à un STAD).",
    say: "Un test d'intrusion se déroule en sept étapes : cadrage avec autorisation écrite, reconnaissance, énumération, exploitation, post-exploitation, rédaction du rapport et enfin contre-audit après correction."
  },
  // 14 (i)
  {
    q: "En France, quel est le sigle des prestataires d'audit de la sécurité des systèmes d'information qualifiés par l'ANSSI ?",
    ex: "PASSI = Prestataires d'Audit de la Sécurité des Systèmes d'Information. À distinguer des PRIS, qualifiés pour la réponse aux incidents.",
    say: "En France, les cabinets d'audit cybersécurité qualifiés par l'ANSSI sont appelés PASSI, pour Prestataires d'Audit de la Sécurité des Systèmes d'Information."
  },
  // 15 (m)
  {
    q: "Quel préalable est strictement obligatoire avant de démarrer un test d'intrusion ?",
    c: "Une autorisation écrite signée du propriétaire du SI et un périmètre précisément cadré (adresses IP, dates, actions interdites)",
    w: [
      "Un simple accord oral d'un administrateur système",
      "Aucun document particulier si le test est mené sur le réseau interne",
      "L'achat préalable d'une licence commerciale de Kali Linux"
    ],
    ex: "Sans autorisation écrite (convention d'audit), un pentest relève de l'article 323-1 du Code pénal (accès frauduleux à un STAD). Le cadrage précise les cibles, plages horaires, exclusions (déni de service, ingénierie sociale) et contacts d'urgence.",
    say: "Avant tout pentest, il faut impérativement une autorisation écrite du propriétaire du système et un périmètre clair précisant les IP, les dates, les exclusions et les contacts d'urgence, sinon c'est un délit au titre de l'article 323-1 du Code pénal."
  },
  // 16 (m)
  {
    q: "Avec Nmap, quelle option permet de découvrir les hôtes actifs sans scanner leurs ports ?",
    c: "-sn",
    w: [
      "-sV",
      "-p-",
      "-sU"
    ],
    ex: "`-sn` effectue uniquement la découverte d'hôtes actifs (ARP sur le réseau local, sondes ICMP/TCP à distance) sans scan de ports : `nmap -sn 10.10.10.0/24`. Cette option remplace l'ancien `-sP`.",
    say: "Dans Nmap, l'option tiret s n permet de découvrir les machines actives d'un réseau sans lancer de scan de ports."
  },
  // 17 (m)
  {
    q: "Avec Nmap, quelle option permet d'identifier les services et leurs versions sur les ports ouverts ?",
    c: "-sV",
    w: [
      "-sn",
      "-Pn",
      "-oA"
    ],
    ex: "`-sV` sonde les ports ouverts pour déterminer le service exact et sa version afin de rechercher d'éventuels CVE. `-sC` exécute les scripts NSE par défaut et `-A` active `-sV`, `-sC`, la détection d'OS (`-O`) et traceroute.",
    say: "Dans Nmap, l'option tiret s majuscule V identifie les services et leurs numéros de version sur les ports ouverts afin de repérer des vulnérabilités connues."
  },
  // 18 (m)
  {
    q: "Avec Nmap, quelle option permet de scanner l'intégralité des 65 535 ports TCP ?",
    c: "-p-",
    w: [
      "-sn",
      "-F",
      "-sU"
    ],
    ex: "`-p-` scanne tous les ports de 1 à 65 535. Par défaut, Nmap ne vérifie que les 1 000 ports les plus courants et `-F` se limite aux 100 principaux : seul un scan complet révèle les services sur des ports non standards.",
    say: "Dans Nmap, l'option tiret p tiret scanne l'ensemble des 65 535 ports TCP, ce qui est indispensable pour repérer des services exposés sur des ports non standards."
  },
  // 19 (mC)
  {
    q: "Que fait la commande nmap -oA scan ?",
    c: "Elle enregistre les résultats dans les trois principaux formats (normal, XML et grepable)",
    w: [
      "Elle scanne automatiquement toutes les adresses IPv4 et IPv6",
      "Elle active le mode de scan agressif",
      "Elle désactive la découverte d'hôtes par ping"
    ],
    ex: "`-oA scan` génère simultanément trois fichiers : `scan.nmap` (lisible par un humain), `scan.xml` (exploitable par d'autres outils et rapports) et `scan.gnmap` (pratique avec `grep`).",
    say: "L'option tiret o majuscule A dans Nmap enregistre directement les résultats dans les trois formats : texte normal, XML pour les outils et grepable pour le filtrage en ligne de commande."
  },
  // 20 (i)
  {
    q: "Quelle est la principale plateforme française (et européenne) de bug bounty ?",
    ex: "YesWeHack est une plateforme française de bug bounty permettant aux organisations de récompenser les chercheurs en sécurité pour les vulnérabilités signalées. Autres acteurs majeurs : HackerOne, Bugcrowd et Intigriti.",
    say: "YesWeHack est la principale plateforme française de bug bounty, aux côtés d'acteurs internationaux comme HackerOne, Bugcrowd ou Intigriti."
  },
  // 21 (xC)
  {
    q: "Quelles sont les méthodologies de référence pour les tests d'intrusion ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "PTES",
      "OWASP WSTG",
      "OSSTMM"
    ],
    w: [
      "ITIL",
      "PRINCE2"
    ],
    ex: "PTES cadre le déroulement général d'un pentest, OWASP WSTG cible les applications web, OSSTMM mesure la sécurité opérationnelle (avec aussi le NIST SP 800-115). ITIL concerne la gestion des services IT et PRINCE2 la gestion de projet.",
    say: "Les grandes méthodologies de pentest sont PTES pour le cadre général, OWASP WSTG pour les applications web et OSSTMM, alors qu'ITIL et PRINCE2 relèvent de l'exploitation et de la gestion de projet."
  },
  // 22 (mC)
  {
    q: "Quel est l'élément le plus précieux dans un rapport de pentest pour une équipe d'administration ?",
    c: "Les chemins d'attaque combinés et la correction des causes racines, plutôt qu'une simple liste isolée de vulnérabilités",
    w: [
      "Le nombre brut de CVE listés dans le document",
      "L'esthétique des captures d'écran de preuve",
      "Le nom et les certifications personnelles du pentester"
    ],
    ex: "En pratique, l'enchaînement de trois faiblesses de gravité moyenne suffit souvent à obtenir les droits Domain Admin : comprendre le scénario complet et corriger les causes structurelles est essentiel.",
    say: "Ce qui compte le plus dans un rapport de pentest, ce sont les chaînes d'attaque et la correction des causes racines, car plusieurs failles moyennes combinées peuvent mener jusqu'au contrôle complet du domaine."
  },
  // 23 (mE)
  {
    q: "Quelle est la certification pratique de pentest la plus reconnue par les employeurs ?",
    c: "OSCP",
    w: [
      "CISSP",
      "ITIL",
      "CCNA"
    ],
    ex: "L'OSCP (OffSec) repose sur un examen pratique de 24 heures de compromission de machines suivi d'un rapport. Parcours complémentaires courants : eJPT pour débuter, CRTP ou CRTO sur Active Directory, et CPTS (Hack The Box).",
    say: "L'OSCP d'OffSec est la certification pratique de pentest la plus connue des recruteurs, avec un examen de vingt-quatre heures sur machines réelles, souvent complétée par eJPT, CRTP ou CPTS."
  },
  // 24 (q)
  {
    q: "Votre scanner de vulnérabilités remonte 1 200 vulnérabilités. Comment procédez-vous ?",
    ans: "Je ne traite surtout pas la liste bêtement par ordre décroissant de CVSS. Je commence par isoler les vulnérabilités activement exploitées (catalogue CISA KEV, alertes CERT-FR), celles qui touchent des systèmes exposés sur Internet et celles présentes sur les actifs critiques comme les contrôleurs de domaine, passerelles VPN et serveurs de sauvegarde. Ensuite, je regroupe les constats par produit ou correctif : une seule mise à jour de navigateur, d'OS ou de composant tiers résout souvent des centaines d'alertes d'un coup. Je vérifie les faux positifs, surtout si le scan était non authentifié. J'assigne des responsables et des échéances réalistes, je coordonne le déploiement des correctifs puis je lance un scan de vérification. Pour les systèmes impossibles à patcher, je mets en place des mesures compensatoires (isolement, ACL, supervision) avec acceptation formelle du risque. Enfin, je suis les indicateurs dans la durée et je cherche la cause racine : pourquoi ces machines étaient-elles sorties du cycle normal de mises à jour ?",
    say: "Je ne trie pas uniquement par CVSS : je priorise les failles exploitées dans KEV et le CERT-FR, les systèmes exposés sur Internet et les actifs critiques. Je regroupe les correctifs, j'écarte les faux positifs, j'assigne des responsables avec re-scan de contrôle, et je pose des mesures compensatoires là où le patch est impossible."
  }
];

// ---------- Module 17 (0..25) : GRC : PSSI, ISO 27001, EBIOS RM, RGPD, NIS2 ----------
globalThis.TFR[17] = [
  // 0 (m)
  {
    q: "En cybersécurité, le risque résulte de la combinaison de…",
    c: "Une menace exploitant une vulnérabilité et provoquant un impact (vraisemblance × gravité)",
    w: [
      "Uniquement le nombre total de vulnérabilités techniques",
      "Uniquement la valeur financière d'achat du matériel",
      "Uniquement la moyenne des scores CVSS"
    ],
    ex: "Un risque survient lorsqu'une menace exploite une vulnérabilité et engendre des conséquences métiers. Il s'évalue en croisant la vraisemblance et la gravité, notamment dans la méthode EBIOS RM.",
    say: "En cybersécurité, un risque correspond à une menace qui exploite une vulnérabilité avec un impact métier ; on l'évalue en croisant sa vraisemblance et sa gravité, comme dans EBIOS RM."
  },
  // 1 (x)
  {
    q: "Quelles sont les quatre options classiques de traitement d'un risque ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "Réduire",
      "Transférer",
      "Éviter",
      "Accepter"
    ],
    w: [
      "Dissimuler",
      "Ignorer sans décision formelle"
    ],
    ex: "On peut réduire le risque (mesures techniques ou organisationnelles), le transférer (assurance, sous-traitance), l'éviter (renoncer à l'activité ou à l'usage risqué) ou l'accepter de façon formelle et éclairée.",
    say: "Les quatre options de traitement d'un risque sont le réduire par des mesures de sécurité, le transférer par exemple via une assurance, l'éviter en renonçant à l'activité, ou l'accepter formellement."
  },
  // 2 (m)
  {
    q: "À quelle option de traitement du risque correspond la souscription d'une cyberassurance ?",
    c: "Le transfert du risque",
    w: [
      "La réduction du risque",
      "L'évitement du risque",
      "L'acceptation du risque"
    ],
    ex: "La cyberassurance transfère une partie de l'impact financier à l'assureur, mais n'empêche ni l'arrêt d'activité ni l'atteinte à la réputation. Les assureurs exigent d'ailleurs des prérequis (MFA, sauvegardes isolées, EDR).",
    say: "La cyberassurance relève du transfert du risque : elle couvre une partie du coût financier, mais ne supprime ni l'arrêt d'activité ni l'impact réputationnel, et exige des mesures de base comme le MFA, l'EDR et des sauvegardes fiables."
  },
  // 3 (m)
  {
    q: "Qui est le propriétaire du risque (risk owner) dans une organisation ?",
    c: "Le responsable métier ou dirigeant qui porte la responsabilité de l'activité concernée",
    w: [
      "L'administrateur réseau chargé des pare-feu",
      "La solution antivirus ou EDR",
      "Le pentester externe ayant réalisé l'audit"
    ],
    ex: "Les équipes IT et cybersécurité évaluent le risque, alertent et proposent des mesures, mais seul le responsable métier ou la direction décide des arbitrages et assume formellement le risque résiduel.",
    say: "Le propriétaire du risque est le responsable métier ou dirigeant de l'activité : l'IT et le RSSI évaluent le risque et proposent des mesures, mais c'est au métier d'arbitrer et d'accepter le risque résiduel."
  },
  // 4 (i)
  {
    q: "Comment appelle-t-on le risque qui subsiste après la mise en œuvre des mesures de sécurité ? (risque …)",
    ex: "Le risque résiduel est la part de risque restante après traitement. Il doit être accepté formellement par le propriétaire du risque, avec une trace écrite et une date de révision.",
    say: "Le risque qui subsiste après l'application des mesures de sécurité s'appelle le risque résiduel : il doit être validé formellement par le propriétaire du risque avec une date de révision."
  },
  // 5 (m)
  {
    q: "Qu'est-ce que la PSSI ?",
    c: "La Politique de Sécurité des Systèmes d'Information, validée par la direction : objectifs, principes, rôles et grandes règles",
    w: [
      "Un guide technique détaillé de durcissement de Windows",
      "Le rapport final d'un test d'intrusion externe",
      "Un type de pare-feu applicatif nouvelle génération"
    ],
    ex: "La PSSI est le document de référence stratégique qui traduit l'engagement de la direction en matière de cybersécurité et encadre ensuite les procédures, guides techniques et chartes.",
    say: "La PSSI est la Politique de Sécurité des Systèmes d'Information validée par la direction ; elle fixe les objectifs, les grands principes, les responsabilités et le cadre des règles de sécurité."
  },
  // 6 (m)
  {
    q: "En France, pourquoi annexe-t-on la charte informatique au règlement intérieur de l'entreprise ?",
    c: "Pour rendre les règles d'usage du SI juridiquement opposables aux salariés",
    w: [
      "Pour éviter qu'elle ne soit lue lors de l'intégration",
      "Parce que c'est une exigence technique de la norme ISO 22301",
      "Pour bénéficier d'une réduction fiscale sur les investissements IT"
    ],
    ex: "Annexée au règlement intérieur après consultation du CSE (Comité Social et Économique), la charte informatique acquiert une valeur contraignante permettant de sanctionner disciplinairement les manquements.",
    say: "En France, annexer la charte informatique au règlement intérieur après consultation du CSE la rend juridiquement opposable aux salariés et permet de fonder des sanctions en cas de manquement."
  },
  // 7 (i)
  {
    q: "En France, quel est le sigle désignant le responsable de la sécurité des systèmes d'information (équivalent du CISO) ?",
    ex: "RSSI = Responsable de la Sécurité des Systèmes d'Information.",
    say: "En France, l'équivalent du CISO est le RSSI, pour Responsable de la Sécurité des Systèmes d'Information."
  },
  // 8 (i)
  {
    q: "Quel est le sigle du délégué à la protection des données personnelles dans le cadre du RGPD ?",
    ex: "Le DPO (Délégué à la Protection des Données / Data Protection Officer) veille à la conformité au RGPD et constitue le point de contact avec la CNIL. Il est obligatoire pour les organismes publics et les traitements à grande échelle de données sensibles.",
    say: "Le DPO, délégué à la protection des données, pilote la conformité au RGPD et sert d'interlocuteur privilégié avec la CNIL."
  },
  // 9 (m)
  {
    q: "Que définit la norme ISO/IEC 27001 ?",
    c: "Les exigences pour établir, mettre en œuvre et certifier un Système de Management de la Sécurité de l'Information (SMSI)",
    w: [
      "Uniquement un catalogue détaillé de recommandations techniques non certifiable",
      "Une méthodologie pratique de test d'intrusion",
      "Un règlement législatif obligatoire de l'Union européenne"
    ],
    ex: "ISO/IEC 27001 est la norme certifiable du SMSI. Elle est complétée par ISO 27002 (guide détaillé de mise en œuvre des mesures) et ISO 27005 (gestion des risques).",
    say: "ISO 27001 définit les exigences certifiables d'un système de management de la sécurité de l'information, tandis qu'ISO 27002 détaille les bonnes pratiques de mesures et ISO 27005 la gestion des risques."
  },
  // 10 (m)
  {
    q: "Combien de mesures de sécurité compte l'Annexe A de la norme ISO/IEC 27001:2022 ?",
    c: "93",
    w: [
      "114",
      "42",
      "20"
    ],
    ex: "La version 2022 regroupe 93 mesures réparties en 4 thèmes : organisationnelles, liées aux personnes, physiques et technologiques. La version 2013 en comptait 114.",
    say: "L'Annexe A d'ISO 27001 version 2022 compte quatre-vingt-treize mesures réparties en quatre thèmes, contre cent quatorze dans la version de 2013."
  },
  // 11 (o)
  {
    q: "Remettez dans l'ordre les quatre étapes du cycle d'amélioration continue PDCA (roue de Deming).",
    items: [
      "Plan (Planifier)",
      "Do (Déployer)",
      "Check (Vérifier)",
      "Act (Corriger et améliorer)"
    ],
    ex: "Plan : évaluer les risques et définir les objectifs ; Do : déployer les mesures ; Check : mesurer et auditer ; Act : corriger les écarts et améliorer. Ce cycle fonde l'amélioration continue du SMSI dans ISO 27001.",
    say: "Le cycle d'amélioration continue PDCA suit quatre phases : planifier les mesures, les déployer, vérifier leur efficacité par des contrôles et audits, puis corriger et améliorer en continu."
  },
  // 12 (m)
  {
    q: "Qu'est-ce que la méthode EBIOS Risk Manager (EBIOS RM) ?",
    c: "La méthode française d'appréciation et de traitement des risques numériques publiée par l'ANSSI, structurée en 5 ateliers",
    w: [
      "Un scanner automatique de vulnérabilités réseau",
      "Une loi européenne sur la protection des données personnelles",
      "Une qualification ANSSI réservée aux hébergeurs cloud"
    ],
    ex: "EBIOS RM part des missions et valeurs métiers de l'organisation pour bâtir des scénarios stratégiques (écosystème) puis opérationnels (chemins techniques), avant de définir le plan de traitement du risque.",
    say: "EBIOS Risk Manager est la méthode d'analyse de risques de l'ANSSI, articulée en cinq ateliers allant des valeurs métiers jusqu'aux scénarios d'attaque et au plan de traitement du risque."
  },
  // 13 (o)
  {
    q: "Remettez dans l'ordre les 5 ateliers de la méthode EBIOS RM.",
    items: [
      "Cadrage et socle de sécurité",
      "Sources de risque",
      "Scénarios stratégiques",
      "Scénarios opérationnels",
      "Traitement du risque"
    ],
    ex: "Les scénarios stratégiques (atelier 3) identifient les chemins d'attaque de haut niveau via l'écosystème, tandis que les scénarios opérationnels (atelier 4) détaillent le mode opératoire technique.",
    say: "Les cinq ateliers d'EBIOS RM sont le cadrage et le socle de sécurité, les sources de risque, les scénarios stratégiques via l'écosystème, les scénarios opérationnels techniques et enfin le traitement du risque."
  },
  // 14 (i)
  {
    q: "Combien de règles compte le Guide d'hygiène informatique de l'ANSSI ? (en chiffre)",
    ex: "Le Guide d'hygiène informatique de l'ANSSI recense 42 règles essentielles constituant le socle minimal pour toute organisation : inventaire, mises à jour, gestion des comptes, cloisonnement et sauvegardes.",
    say: "Le Guide d'hygiène informatique de l'ANSSI regroupe quarante-deux règles fondamentales qui servent d'excellent socle de départ pour sécuriser un système d'information."
  },
  // 15 (m)
  {
    q: "Quelles sont les six fonctions du cadre NIST Cybersecurity Framework (CSF) 2.0 ?",
    c: "Govern, Identify, Protect, Detect, Respond, Recover",
    w: [
      "Plan, Do, Check, Act",
      "Scan, Patch, Verify",
      "Uniquement Protect et Detect"
    ],
    ex: "La fonction Govern (gouvernance) a été ajoutée en version 2.0 aux cinq fonctions historiques (Identify, Protect, Detect, Respond, Recover). Le NIST CSF offre un langage commun pour évaluer la maturité et dialoguer avec la direction.",
    say: "Le NIST CSF 2.0 repose sur six fonctions : Govern, ajoutée en version deux, puis Identify, Protect, Detect, Respond et Recover, ce qui fournit un cadre clair pour piloter la maturité cyber."
  },
  // 16 (x)
  {
    q: "Quels principes fondamentaux font partie du RGPD ? Sélectionnez toutes les bonnes réponses.",
    c: [
      "Minimisation des données",
      "Limitation des finalités",
      "Limitation de la durée de conservation",
      "Responsabilité (accountability)"
    ],
    w: [
      "Conserver toutes les données sans limite de durée",
      "Collecter un maximum de données au cas où elles serviraient plus tard"
    ],
    ex: "Le RGPD impose également la licéité, loyauté et transparence, l'exactitude des données, ainsi que leur intégrité et confidentialité (sécurité).",
    say: "Parmi les grands principes du RGPD figurent la minimisation des données, la limitation des finalités et des durées de conservation, ainsi que la responsabilité de démontrer sa conformité."
  },
  // 17 (m)
  {
    q: "Dans quel cas une AIPD (Analyse d'Impact relative à la Protection des Données / DPIA) est-elle obligatoire ?",
    c: "Lorsque le traitement de données personnelles est susceptible d'engendrer un risque élevé pour les droits et libertés des personnes",
    w: [
      "Systématiquement pour n'importe quel tableau bureautique interne",
      "Uniquement pour les archives stockées sur papier",
      "Uniquement pour les entreprises situées aux États-Unis"
    ],
    ex: "L'AIPD (article 35 du RGPD) évalue en amont la nécessité, la proportionnalité et les risques d'un traitement sensible (données de santé, profilage ou surveillance à grande échelle) afin de définir les garanties adaptées.",
    say: "Une AIPD est obligatoire dès qu'un traitement de données personnelles peut créer un risque élevé pour les droits et libertés des personnes, afin d'analyser et de réduire ce risque en amont."
  },
  // 18 (m)
  {
    q: "Quel est le montant maximal de la sanction administrative prévue par le RGPD ?",
    c: "Jusqu'à 20 millions d'euros ou 4 % du chiffre d'affaires annuel mondial (le montant le plus élevé étant retenu)",
    w: [
      "1 000 euros forfaitaires par incident",
      "1 % du chiffre d'affaires national au maximum",
      "Le RGPD ne prévoit aucune amende financière"
    ],
    ex: "Pour les manquements les plus graves, l'amende peut atteindre 20 M€ ou 4 % du chiffre d'affaires annuel mondial. Pour des infractions de premier palier, le plafond est de 10 M€ ou 2 %.",
    say: "Les sanctions maximales du RGPD atteignent vingt millions d'euros ou quatre pour cent du chiffre d'affaires annuel mondial, le montant le plus élevé étant retenu."
  },
  // 19 (i)
  {
    q: "Quel document obligatoire prévu à l'article 30 du RGPD recense les activités manipulant des données personnelles ? (registre des …)",
    ex: "Le registre des activités de traitement (ou registre des traitements) décrit les finalités, catégories de données, destinataires, durées de conservation et mesures de sécurité. Il est incontournable pour démontrer sa conformité.",
    say: "Le registre des traitements, imposé par l'article 30 du RGPD, recense pour chaque traitement les finalités, les catégories de données, les destinataires, les durées de conservation et les mesures de sécurité."
  },
  // 20 (m)
  {
    q: "Quelles sont les deux catégories d'organisations régulées par la directive européenne NIS2 ?",
    c: "Les entités essentielles (EE) et les entités importantes (EI)",
    w: [
      "Les OIV et les PME uniquement",
      "Les organismes publics et les sociétés privées",
      "Les grandes entreprises et les micro-entreprises"
    ],
    ex: "NIS2 couvre 18 secteurs critiques selon la taille et la criticité des acteurs. Les entités essentielles font l'objet d'une supervision plus stricte et de sanctions plus élevées : jusqu'à 10 M€ ou 2 % du CA mondial (contre 7 M€ ou 1,4 % pour les entités importantes).",
    say: "La directive NIS2 distingue les entités essentielles et les entités importantes dans dix-huit secteurs, avec des contrôles plus stricts et des sanctions plus élevées pour les entités essentielles."
  },
  // 21 (m)
  {
    q: "Que change concrètement la directive NIS2 pour les organes de direction ?",
    c: "Les dirigeants approuvent les mesures de cybersécurité, engagent leur responsabilité personnelle et doivent suivre des formations",
    w: [
      "Elle ne change rien au rôle de la direction générale",
      "Elle dégage les dirigeants de toute responsabilité en cas de cyberattaque",
      "Elle transfère l'intégralité de la responsabilité juridique à l'équipe informatique"
    ],
    ex: "Avec NIS2, les organes de direction doivent approuver et superviser les mesures de gestion des risques cyber, se former régulièrement et peuvent voir leur responsabilité engagée en cas de manquement.",
    say: "Avec NIS2, la cybersécurité devient un sujet de direction générale : les dirigeants doivent approuver les mesures, suivre une formation et peuvent voir leur responsabilité personnelle engagée."
  },
  // 22 (mC)
  {
    q: "Quel règlement européen encadre la résilience opérationnelle numérique du secteur financier ?",
    c: "DORA",
    w: [
      "NIS1",
      "CRA",
      "HDS"
    ],
    ex: "DORA (Digital Operational Resilience Act) s'applique depuis le 17 janvier 2025 aux banques, assureurs et prestataires TIC critiques : gestion des risques TIC, notification d'incidents, tests de résilience et maîtrise des tiers.",
    say: "DORA, le Digital Operational Resilience Act, est le règlement européen applicable depuis janvier 2025 qui impose la gestion des risques, les tests de résilience et le contrôle des prestataires IT dans le secteur financier."
  },
  // 23 (mC)
  {
    q: "Qu'est-ce que la qualification SecNumCloud ?",
    c: "Un référentiel et une qualification délivrés par l'ANSSI pour les prestataires de services d'informatique en nuage (cloud)",
    w: [
      "Un SIEM souverain développé en France",
      "Un algorithme français de chiffrement symétrique",
      "La réglementation spécifique à l'hébergement des données de santé"
    ],
    ex: "SecNumCloud garantit un très haut niveau de sécurité technique et opérationnelle ainsi qu'une protection juridique contre les lois extraterritoriales (comme le Cloud Act), exigée pour les données sensibles du secteur public.",
    say: "SecNumCloud est la qualification de l'ANSSI pour les fournisseurs cloud, garantissant un haut niveau de sécurité et une protection contre les lois extraterritoriales comme le Cloud Act."
  },
  // 24 (mC)
  {
    q: "Selon les recommandations de la CNIL, quelle est la durée maximale de conservation du CV d'un candidat non retenu ?",
    c: "2 ans après le dernier contact avec le candidat",
    w: [
      "10 ans par défaut",
      "1 mois maximum après l'entretien",
      "Sans aucune limite de durée"
    ],
    ex: "En application du principe de limitation de la durée de conservation, le dossier d'un candidat non retenu est conservé au maximum 2 ans après le dernier contact (sauf opposition ou demande de suppression). Côté IT, cela se traduit par des règles de purge automatique.",
    say: "La CNIL recommande de ne pas conserver le CV d'un candidat non retenu au-delà de deux ans après le dernier contact, ce qui implique côté IT de prévoir des règles de purge automatique."
  },
  // 25 (q)
  {
    q: "Un directeur vous demande de désactiver son MFA parce que cela le gêne au quotidien. Que lui répondez-vous ?",
    ans: "Je lui explique d'abord les enjeux en langage de risque métier, sans jargon : un compte de direction est une cible prioritaire, et sans MFA un simple mot de passe volé par phishing ouvre directement l'accès à la messagerie et au VPN, porte d'entrée classique des rançongiciels, des fraudes au président (FOVI) et des fuites de données avec arrêt d'activité et notification CNIL. Plutôt que de désactiver la protection, je lui propose d'en réduire la friction : passer à une clé FIDO2 ou à Windows Hello for Business, ou utiliser l'Accès conditionnel pour limiter les sollicitations sur un appareil géré et de confiance. Enfin, s'il maintient malgré tout sa demande en tant que propriétaire du risque, je ne valide pas cela à l'oral : je demande une acceptation formelle par écrit précisant le risque résiduel assumé et une date de révision, en associant le RSSI.",
    say: "J'explique le risque concret : sans MFA, un mot de passe volé par phishing suffit pour compromettre la messagerie ou le VPN et mener à un rançongiciel. Je propose de réduire la friction avec FIDO2, Windows Hello ou l'accès conditionnel, et s'il maintient son refus en tant que propriétaire du risque, j'exige une acceptation écrite du risque résiduel avec date de révision."
  }
];
