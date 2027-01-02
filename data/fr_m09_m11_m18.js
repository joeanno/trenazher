/* Version francaise de toutes les cartes des Modules 9 (Linux, 29 cartes),
   11 (Haute disponibilite, sauvegardes, PRA/PCA, supervision, 24 cartes)
   et 18 (Automatisation : Bash, PowerShell, Python, Ansible, Git, 27 cartes).
   Les index correspondent strictement a l'ordre des cartes dans data/m09.js,
   data/m11.js et data/m18.js (les identifiants SM-2 ne changent pas). */
globalThis.TFR = globalThis.TFR || {};

globalThis.TFR[9] = [
  // 0 (m)
  {
    q: "Où se trouvent les fichiers de configuration système sous Linux ?",
    c: "/etc",
    w: [
      "/var",
      "/opt",
      "/usr/bin"
    ],
    ex: "`/etc` regroupe la configuration système : `sshd_config`, `fstab`, `hosts`, `sudoers`, `netplan`. `/var` contient les données variables et les journaux (`/var/log`), `/home` les répertoires utilisateurs et `/opt` les logiciels tiers. On fait toujours une copie de sauvegarde avant de modifier un fichier dans `/etc`.",
    say: "Sous Linux, les fichiers de configuration système sont stockés dans le répertoire etc, comme sshd config, fstab ou sudoers, et on réalise toujours une copie avant toute modification."
  },
  // 1 (m)
  {
    q: "Où sont stockés les journaux (logs) système sous Linux ?",
    c: "/var/log",
    w: [
      "/etc/log",
      "/tmp",
      "/home/log"
    ],
    ex: "On y retrouve notamment `auth.log` (Debian/Ubuntu) ou `secure` (RHEL), ainsi que `syslog` ou `messages`.",
    say: "Les journaux système sous Linux se trouvent dans le répertoire var log, notamment auth point log ou secure pour l'authentification et syslog ou messages pour le système."
  },
  // 2 (m)
  {
    q: "Dans quel fichier sont stockés les condensats (hashes) des mots de passe utilisateurs ?",
    c: "/etc/shadow",
    w: [
      "/etc/passwd",
      "/etc/group",
      "/etc/sudoers"
    ],
    ex: "Seul `root` peut lire `/etc/shadow`. Le fichier `/etc/passwd` contient la liste des comptes sans leurs hashes de mot de passe.",
    say: "Les hashes des mots de passe utilisateurs sont stockés dans le fichier etc shadow, lisible uniquement par root, tandis que etc passwd ne contient que les informations publiques des comptes."
  },
  // 3 (i)
  {
    q: "Quelle est la notation octale (en chiffres) des droits `rw-r-----` ?",
    ex: "r = 4, w = 2, x = 1 : propriétaire 6 (`rw-`), groupe 4 (`r--`), autres 0 (`---`), soit `640`.",
    say: "Avec lecture égale quatre, écriture deux et exécution un, les droits r w tiret r tiret donnent six pour le propriétaire, quatre pour le groupe et zéro pour les autres, soit six cent quarante."
  },
  // 4 (i)
  {
    q: "À quoi correspondent les droits `750` en notation symbolique (9 caractères) ?",
    ex: "Le propriétaire a tous les droits (`rwx` = 7), le groupe peut lire et exécuter (`r-x` = 5), les autres n'ont aucun accès (`---` = 0).",
    say: "Les droits sept cent cinquante correspondent à r w x pour le propriétaire, r tiret x pour le groupe et trois tirets pour les autres, qui n'ont aucun accès."
  },
  // 5 (m)
  {
    q: "Quel est l'effet du bit SUID sur un programme exécutable ?",
    c: "Le programme s'exécute avec les droits de son propriétaire plutôt qu'avec ceux de l'utilisateur qui le lance",
    w: [
      "Il interdit la suppression du fichier",
      "Il rend le fichier caché",
      "Il chiffre le contenu du fichier"
    ],
    ex: "Un bit SUID superflu sur un binaire appartenant à `root` constitue un vecteur d'élévation de privilèges. On les recense avec `find / -perm -4000`.",
    say: "Le bit SUID fait tourner un programme avec les droits de son propriétaire plutôt que ceux de l'utilisateur qui le lance, ce qui crée un risque d'élévation de privilèges s'il est mal contrôlé sur un binaire root."
  },
  // 6 (m)
  {
    q: "À quoi sert le sticky bit sur le répertoire `/tmp` ?",
    c: "À garantir que chaque utilisateur ne peut supprimer que ses propres fichiers",
    w: [
      "À vider automatiquement `/tmp` à chaque démarrage",
      "À empêcher toute exécution de fichier dans `/tmp`",
      "À accélérer les écritures disque"
    ],
    ex: "Le sticky bit (droits `drwxrwxrwt`, lettre `t` à la fin) sur un dossier partagé autorise tout le monde à écrire, mais seul le propriétaire d'un fichier (ou `root`) peut le supprimer ou le renommer. Il s'active avec `chmod +t` ou `chmod 1777`.",
    say: "Le sticky bit sur un répertoire partagé comme tmp permet à tous d'y créer des fichiers, tout en empêchant un utilisateur de supprimer ou renommer les fichiers des autres."
  },
  // 7 (m)
  {
    q: "Quelle est la bonne pratique pour modifier le fichier `/etc/sudoers` ?",
    c: "Utiliser `visudo`, qui vérifie la syntaxe avant d'enregistrer",
    w: [
      "L'éditer directement avec `nano /etc/sudoers`",
      "Ajouter une ligne avec `echo >> /etc/sudoers`",
      "Passer le fichier en `chmod 777`"
    ],
    ex: "Une erreur de syntaxe dans `/etc/sudoers` peut casser complètement `sudo` et faire perdre l'accès administrateur.",
    say: "Il faut toujours modifier le fichier etc sudoers avec la commande visudo, car elle contrôle la syntaxe avant d'enregistrer et évite de casser l'accès sudo."
  },
  // 8 (i)
  {
    q: "Quelle commande (remplaçant `netstat`) affiche les ports TCP et UDP en écoute ainsi que les processus associés ?",
    ex: "`-t` pour TCP, `-u` pour UDP, `-l` pour les sockets en écoute (listening), `-p` pour le processus, `-n` pour afficher les numéros sans résolution DNS.",
    say: "Pour remplacer netstat, j'utilise la commande ss avec les options t, u, l, p et n afin de lister les ports TCP et UDP en écoute, les processus associés et les valeurs numériques sans résolution de noms."
  },
  // 9 (i)
  {
    q: "Quelle commande Linux permet d'afficher les adresses IP des interfaces réseau ?",
    ex: "`ifconfig` est obsolète. On utilise la suite `iproute2` : `ip a` pour les adresses, `ip r` pour la table de routage et `ip neigh` pour la table ARP.",
    say: "J'utilise la commande ip a ou ip addr pour afficher les adresses IP des interfaces, ip r pour les routes et ip neigh pour la table ARP, car ifconfig est obsolète."
  },
  // 10 (i)
  {
    q: "Quelle commande `systemd` permet de consulter les journaux du service `ssh` ?",
    ex: "Options utiles : `-f` pour suivre en temps réel, `-p err` pour filtrer les erreurs uniquement et `--since` pour choisir une plage horaire.",
    say: "Je consulte les logs d'un service systemd avec journalctl tiret u suivi du nom du service comme ssh, en ajoutant tiret f pour suivre en temps réel ou tiret p err pour filtrer les erreurs."
  },
  // 11 (m)
  {
    q: "Que fait la commande `systemctl enable nginx` ?",
    c: "Elle active le démarrage automatique du service au boot",
    w: [
      "Elle démarre immédiatement le service sans activer le boot",
      "Elle redémarre le service",
      "Elle installe le paquet nginx"
    ],
    ex: "Pour démarrer tout de suite, on utilise `systemctl start nginx` ; pour activer au démarrage et lancer immédiatement, `systemctl enable --now nginx`.",
    say: "La commande systemctl enable active uniquement le démarrage automatique au boot ; pour démarrer le service en même temps, j'ajoute l'option now."
  },
  // 12 (i)
  {
    q: "Écrivez les 5 champs de temps d'une tâche cron exécutée chaque jour à 2 h 30.",
    ex: "Ordre des 5 champs : minute (`30`), heure (`2`), jour du mois (`*`), mois (`*`), jour de la semaine (`*`).",
    say: "Pour planifier une tâche chaque jour à deux heures trente dans cron, j'écris trente, deux, puis trois étoiles, ce qui suit l'ordre minute, heure, jour du mois, mois et jour de la semaine."
  },
  // 13 (o)
  {
    q: "Classez les 5 champs temporels d'une ligne cron dans le bon ordre.",
    items: [
      "Minute",
      "Heure",
      "Jour du mois",
      "Mois",
      "Jour de la semaine"
    ],
    ex: "Exemple : `30 2 * * * /opt/backup.sh` lance le script chaque jour à 02h30.",
    say: "Les cinq champs d'une entrée cron se lisent dans l'ordre suivant : minute, heure, jour du mois, mois et jour de la semaine."
  },
  // 14 (m)
  {
    q: "Quelle est la différence entre `kill -15` et `kill -9` ?",
    c: "`-15` (SIGTERM) demande un arrêt propre, tandis que `-9` (SIGKILL) tue immédiatement le processus sans qu'il puisse intercepter le signal",
    w: [
      "Les deux commandes sont strictement identiques",
      "`-9` est plus doux que `-15`",
      "`-15` redémarre le processus"
    ],
    ex: "SIGTERM (`-15`) laisse le temps au processus de fermer proprement ses fichiers et connexions. SIGKILL (`-9`) coupe brutalement l'exécution avec un risque de corruption de données : on tente toujours `-15` (ou `systemctl stop`) avant d'utiliser `-9` en dernier recours.",
    say: "Le signal moins quinze SIGTERM demande au processus de s'arrêter proprement en fermant ses fichiers, alors que moins neuf SIGKILL le tue brutalement et ne doit servir qu'en dernier recours."
  },
  // 15 (m)
  {
    q: "Quelle est la différence entre les redirections `>` et `>>` en shell ?",
    c: "`>` écrase le contenu du fichier, tandis que `>>` ajoute à la fin",
    w: [
      "`>` ajoute à la fin et `>>` écrase le fichier",
      "Les deux écrasent toujours le fichier",
      "`>>` redirige uniquement les erreurs"
    ],
    ex: "`>` écrase le fichier cible et `>>` concatène en fin de fichier. `2>` redirige la sortie d'erreur (stderr) et `2>&1` fusionne stderr avec stdout. Confondre `>` et `>>` peut effacer un journal ou un fichier de configuration.",
    say: "Un chevron simple écrase complètement le fichier cible, tandis qu'un double chevron ajoute la sortie à la fin du fichier, et l'erreur classique de confondre les deux peut vider un fichier de configuration ou un log."
  },
  // 16 (o)
  {
    q: "Assemblez le pipeline pour afficher le top des adresses IP par nombre de lignes dans `access.log`.",
    items: [
      "awk '{print $1}' access.log",
      "sort",
      "uniq -c",
      "sort -rn",
      "head"
    ],
    ex: "`awk` extrait la première colonne (l'IP), `sort` regroupe les lignes identiques, `uniq -c` compte les occurrences consécutives, `sort -rn` trie par ordre numérique décroissant et `head` affiche les 10 premières lignes.",
    say: "Pour extraire le top des adresses IP d'un journal d'accès, j'enchaîne awk pour prendre la première colonne, sort pour regrouper les doublons, uniq tiret c pour compter, sort tiret r n pour trier en décroissant et head pour garder le top dix."
  },
  // 17 (x)
  {
    q: "Quels paramètres de `sshd_config` renforcent la sécurité de SSH ? (plusieurs réponses)",
    c: [
      "PermitRootLogin no",
      "PasswordAuthentication no",
      "AllowGroups ssh-admins",
      "MaxAuthTries 3"
    ],
    w: [
      "PermitEmptyPasswords yes",
      "PermitRootLogin yes"
    ],
    ex: "Avant de recharger le service SSH, on valide toujours la syntaxe avec `sshd -t` et on teste la connexion dans un second terminal tout en gardant la session active ouverte.",
    say: "Pour durcir SSH dans sshd config, je désactive la connexion root et l'authentification par mot de passe, je restreins les groupes autorisés et je limite le nombre d'essais, puis je valide avec sshd tiret t avant de recharger."
  },
  // 18 (i)
  {
    q: "Quel outil bannit automatiquement une adresse IP après plusieurs tentatives de connexion échouées ?",
    ex: "`fail2ban` analyse les journaux (SSH, Nginx, etc.) et ajoute dynamiquement des règles de blocage dans le pare-feu.",
    say: "Fail2ban surveille les journaux d'authentification et ajoute automatiquement une règle de blocage dans le pare-feu lorsqu'une adresse IP multiplie les échecs."
  },
  // 19 (m)
  {
    q: "Quel type de clé SSH est recommandé de générer aujourd'hui ?",
    c: "ed25519",
    w: [
      "DSA",
      "RSA 1024",
      "ECDSA 160"
    ],
    ex: "`ed25519` est court, rapide et robuste. RSA reste acceptable à partir de 3072 bits ; DSA est obsolète. Exemple : `ssh-keygen -t ed25519`, puis `ssh-copy-id user@srv`, et `PasswordAuthentication no` dans `sshd_config`.",
    say: "Aujourd'hui, je génère des clés SSH de type ed25519, plus courtes, plus rapides et plus robustes que les anciennes clés, ou à défaut du RSA d'au moins trois mille soixante-douze bits."
  },
  // 20 (m)
  {
    q: "Que sont `ufw` et `firewalld` sous Linux ?",
    c: "Des interfaces simplifiées au-dessus de Netfilter pour gérer le pare-feu local",
    w: [
      "Des antivirus Linux",
      "Des outils de sauvegarde incrémentielle",
      "Des gestionnaires de paquets"
    ],
    ex: "`ufw` est courant sur Ubuntu/Debian, `firewalld` (organisé en zones) sur RHEL/Rocky/Alma. Tous deux pilotent `nftables` ou `iptables` en arrière-plan.",
    say: "Ufw sur Debian ou Ubuntu et firewalld avec ses zones sur la famille Red Hat sont des interfaces pratiques pour piloter le pare-feu noyau Netfilter, basé sur nftables ou iptables."
  },
  // 21 (m)
  {
    q: "`df` indique que le disque est plein, alors que `du` affiche beaucoup moins d'espace utilisé. Quelle est la cause classique ?",
    c: "Un fichier supprimé est encore maintenu ouvert par un processus en cours d'exécution",
    w: [
      "Une panne de grappe RAID",
      "Un manque de mémoire vive (RAM)",
      "Une erreur de résolution DNS"
    ],
    ex: "`lsof +L1` identifie ces fichiers marqués `(deleted)` ; redémarrer ou recharger le processus concerné libère immédiatement l'espace. Pensez aussi à vérifier les inodes avec `df -i`.",
    say: "Quand df montre un disque plein alors que du indique moins, c'est classiquement un fichier supprimé mais encore ouvert par un processus : je le repère avec lsof plus L 1 et je redémarre le service pour libérer l'espace, tout en vérifiant les inodes avec df tiret i."
  },
  // 22 (m)
  {
    q: "Quel est le gestionnaire de paquets standard sur RHEL, Rocky Linux et AlmaLinux ?",
    c: "dnf (rpm)",
    w: [
      "apt (dpkg)",
      "pacman",
      "zypper"
    ],
    ex: "La famille RHEL/Rocky/Alma utilise `dnf` (successeur de `yum`) sur des paquets `.rpm`, tandis que Debian et Ubuntu utilisent `apt` sur des paquets `.deb` (`dnf install nginx` face à `apt install nginx`).",
    say: "Sur RHEL, Rocky et AlmaLinux, on utilise le gestionnaire de paquets dnf au-dessus du format rpm, alors que Debian et Ubuntu utilisent apt au-dessus de dpkg."
  },
  // 23 (mC)
  {
    q: "Quel est le rôle de SELinux et d'AppArmor ?",
    c: "Appliquer un contrôle d'accès obligatoire (MAC) qui limite ce qu'un processus peut faire, même s'il tourne en `root`",
    w: [
      "Chiffrer les partitions disque",
      "Filtrer le trafic réseau en entrée et sortie",
      "Vérifier la robustesse des mots de passe"
    ],
    ex: "Il ne faut jamais désactiver SELinux « parce que ça bloque » : on diagnostique avec `audit2why` et on corrige le contexte ou le booléen adapté.",
    say: "SELinux et AppArmor assurent un contrôle d'accès obligatoire qui confine chaque processus, même lancé en root : en cas de blocage, on ne les désactive pas, on analyse avec audit2why pour corriger le contexte."
  },
  // 24 (mC)
  {
    q: "À quoi sert le démon `auditd` sous Linux ?",
    c: "À journaliser les accès aux fichiers sensibles et les appels système selon des règles précises",
    w: [
      "À automatiser les mises à jour de paquets",
      "À effectuer des sauvegardes système",
      "À répartir la charge réseau"
    ],
    ex: "Exemple de règle : `-w /etc/shadow -p wa -k shadow` pour tracer toute écriture ou modification d'attributs, puis recherche via `ausearch -k shadow`.",
    say: "Le service auditd permet de journaliser finement les accès aux fichiers sensibles et les appels système selon des règles définies, puis d'interroger ces traces avec ausearch."
  },
  // 25 (iC)
  {
    q: "Quel outil d'audit de durcissement Linux attribue un score appelé « hardening index » ?",
    ex: "`lynis audit system` contrôle des centaines de paramètres et fournit un indice de durcissement assorti de recommandations. Pour la conformité formelle, on utilise aussi OpenSCAP avec les profils CIS et ANSSI-BP-028.",
    say: "Lynis réalise un audit complet de durcissement Linux et calcule un hardening index avec des recommandations, et on le complète au besoin par OpenSCAP pour les référentiels CIS ou ANSSI."
  },
  // 26 (xC)
  {
    q: "Quels éléments sont des signes de compromission sur un serveur Linux ? (plusieurs réponses)",
    c: [
      "Un nouveau compte avec UID 0",
      "Une clé inconnue dans `authorized_keys`",
      "Une tâche `cron` inconnue",
      "Des journaux (logs) effacés"
    ],
    w: [
      "Des paquets récemment mis à jour",
      "Le service `sshd` en écoute sur le port 22"
    ],
    ex: "Autres indicateurs à surveiller : nouveaux binaires SUID, processus exécutés depuis des binaires supprimés et connexions sortantes inhabituelles.",
    say: "Les signes classiques de compromission sur Linux incluent un compte inattendu en UID zéro, une clé étrangère dans authorized keys, une tâche cron suspecte, des logs effacés ou de nouveaux binaires SUID."
  },
  // 27 (q)
  {
    q: "Comment sécurisez-vous un nouveau serveur Linux avant sa mise en production ?",
    ans: "Je commence par une installation minimale avec uniquement les services indispensables (contrôlés via `ss -tulpn`), suivie des mises à jour système et de l'activation des mises à jour de sécurité automatiques. Je crée un compte dédié avec `sudo`, j'interdis `root` en SSH, j'impose l'authentification par clé, je limite SSH au VLAN d'administration ou via un bastion et j'active `fail2ban`. Je configure un pare-feu local (`ufw` ou `firewalld`) en politique `deny` par défaut. Je vérifie les permissions, `umask`, le montage de `/tmp` avec `noexec` et l'audit des binaires SUID. Je maintiens SELinux ou AppArmor actif avec `auditd`, je synchronise l'horloge en NTP et j'envoie les journaux vers le SIEM via `rsyslog`. Enfin, je mets en place des sauvegardes avec test de restauration et je passe un audit de conformité Lynis ou OpenSCAP selon les guides ANSSI et CIS.",
    say: "Avant mise en production, je fais une installation minimale à jour, je durcis SSH par clés sans root avec fail2ban et un pare-feu en refus par défaut, je garde SELinux ou AppArmor et auditd actifs, j'envoie les journaux vers le SIEM avec NTP, je valide les sauvegardes et je passe un audit Lynis ou OpenSCAP selon les recommandations de l'ANSSI."
  },
  // 28 (q)
  {
    q: "Un service ne démarre pas sur un serveur Linux. Quelle est votre démarche de diagnostic ?",
    ans: "Je lance d'abord `systemctl status` pour lire l'état du service, le code de retour et les dernières lignes de log, puis `journalctl -u <service>` pour obtenir le message d'erreur complet. Je contrôle la syntaxe de la configuration avec l'outil natif (`nginx -t`, `sshd -t`). Je vérifie ensuite si le port est déjà occupé (`ss -tulpn`), les droits et le propriétaire des fichiers, l'espace disque et les inodes (`df -h`, `df -i`), ainsi qu'un éventuel blocage SELinux (`ausearch -m avc`, `audit2why`). Je compare avec la copie de sauvegarde de la configuration et j'effectue un retour arrière si nécessaire. Après correction, je redémarre le service et je vérifie qu'il écoute bien sur son port et répond correctement.",
    say: "Je commence par systemctl status et journalctl pour lire l'erreur exacte, puis je teste la syntaxe de la configuration, je vérifie la disponibilité du port avec ss, les droits, l'espace disque et SELinux, et je compare avec la sauvegarde avant de corriger, redémarrer et valider que le service répond."
  }
];

globalThis.TFR[11] = [
  // 0 (m)
  {
    q: "Que désigne le RPO (Recovery Point Objective) ?",
    c: "La quantité maximale de données qu'on accepte de perdre, qui détermine la fréquence des sauvegardes ou de la réplication",
    w: [
      "Le délai maximal pour rétablir le service",
      "Le temps moyen entre deux pannes",
      "Le pourcentage de disponibilité annuelle"
    ],
    ex: "En français, le RPO correspond à la **PDMA** : Perte de Données Maximale Admissible.",
    say: "Le RPO, ou PDMA en français, correspond à la perte de données maximale admissible : c'est cet objectif qui fixe la fréquence des sauvegardes ou de la réplication."
  },
  // 1 (m)
  {
    q: "Que désigne le RTO (Recovery Time Objective) ?",
    c: "Le délai maximal dans lequel le service doit être rétabli après un incident",
    w: [
      "La quantité maximale de données pouvant être perdue",
      "La durée de rétention des sauvegardes",
      "Le temps de réponse d'un serveur applicatif"
    ],
    ex: "En français, le RTO correspond à la **DMIA** : Durée Maximale d'Interruption Admissible.",
    say: "Le RTO, ou DMIA en français, définit la durée maximale d'interruption admissible, c'est-à-dire le temps dont on dispose pour remettre le service en ligne après un sinistre."
  },
  // 2 (m)
  {
    q: "Quelle durée d'indisponibilité par an autorise environ une disponibilité de 99,9 % ?",
    c: "Environ 8,8 heures",
    w: [
      "Environ 53 minutes",
      "Environ 3,65 jours",
      "Environ 5 minutes"
    ],
    ex: "365 × 24 = 8 760 heures ; 0,1 % représente environ 8,8 heures par an. 99,99 % correspond à ~53 minutes et 99,999 % à ~5 minutes. Chaque « neuf » supplémentaire augmente fortement le coût (redondance, clusters, astreintes).",
    say: "Une disponibilité de quatre-vingt-dix-neuf virgule neuf pour cent autorise environ huit heures quarante-cinq d'arrêt par an, contre cinquante-trois minutes à quatre neufs et cinq minutes à cinq neufs, chaque niveau coûtant beaucoup plus cher."
  },
  // 3 (m)
  {
    q: "Qu'est-ce qu'un SPOF (Single Point of Failure) ?",
    c: "Un point de défaillance unique dont la panne entraîne l'arrêt complet du service",
    w: [
      "Un protocole de redondance de passerelle",
      "Un niveau de grappe RAID",
      "Une stratégie de rotation des sauvegardes"
    ],
    ex: "On élimine les SPOF en redondant chaque couche critique : alimentation, liens réseau, équipements, serveurs et site physique.",
    say: "Un SPOF est un point de défaillance unique dont la panne coupe tout le service : on l'élimine en redondant chaque couche, de l'alimentation électrique jusqu'au réseau, aux serveurs et au site."
  },
  // 4 (m)
  {
    q: "À quoi sert un quorum (témoin / witness) dans un cluster à deux nœuds ?",
    c: "À éviter le split-brain (cerveau scindé), où les deux nœuds se croient chacun actif principal",
    w: [
      "À accélérer la réplication des données",
      "À répartir la charge réseau entre les nœuds",
      "À stocker les archives de sauvegarde"
    ],
    ex: "La voix d'un troisième élément (témoin disque, partage ou serveur tiers) arbitre quelle moitié du cluster conserve l'autorité et continue de servir.",
    say: "Dans un cluster à deux nœuds, le témoin de quorum apporte une troisième voix pour éviter le split-brain, situation où les deux nœuds se croiraient actifs en même temps et corrompraient les données."
  },
  // 5 (o)
  {
    q: "Détaillez la règle de sauvegarde `3-2-1-1-0` dans l'ordre.",
    items: [
      "3 copies des données",
      "2 supports différents",
      "1 copie hors site",
      "1 copie immuable ou hors ligne",
      "0 erreur lors des tests de restauration"
    ],
    ex: "Les deux derniers chiffres (`1` immuable/hors ligne et `0` erreur au test) répondent directement à la menace des rançongiciels et aux sauvegardes jamais vérifiées.",
    say: "La règle 3 2 1 1 0 signifie trois copies des données, sur deux supports différents, dont une hors site, une copie immuable ou hors ligne contre les rançongiciels, et zéro erreur lors des tests réguliers de restauration."
  },
  // 6 (m)
  {
    q: "Que copie une sauvegarde incrémentielle ?",
    c: "Uniquement les modifications depuis la dernière sauvegarde, quel que soit son type",
    w: [
      "Toutes les modifications depuis la dernière sauvegarde complète",
      "L'intégralité des données à chaque exécution",
      "Uniquement les fichiers système"
    ],
    ex: "Pour restaurer, il faut la dernière sauvegarde complète suivie de toute la chaîne des incrémentielles successives.",
    say: "Une sauvegarde incrémentielle ne copie que les changements depuis la dernière sauvegarde de tout type : elle est rapide et légère, mais la restauration nécessite la complète plus toute la chaîne d'incrémentielles."
  },
  // 7 (m)
  {
    q: "Que copie une sauvegarde différentielle ?",
    c: "Toutes les modifications depuis la dernière sauvegarde complète",
    w: [
      "Uniquement les modifications depuis la dernière sauvegarde de tout type",
      "L'intégralité des données à chaque passage",
      "Uniquement les journaux d'événements"
    ],
    ex: "La restauration ne demande que deux éléments : la dernière sauvegarde complète et la dernière différentielle.",
    say: "Une sauvegarde différentielle enregistre tous les changements depuis la dernière complète : elle grossit de jour en jour, mais la restauration est plus simple puisqu'il suffit de la complète et de la dernière différentielle."
  },
  // 8 (m)
  {
    q: "Qu'est-ce que la rotation de sauvegardes GFS ?",
    c: "Une rétention combinant des copies journalières, hebdomadaires et mensuelles (Grandfather-Father-Son)",
    w: [
      "Une réplication géographique synchrone entre datacenters",
      "Un niveau de tolérance aux pannes RAID",
      "Un protocole de stockage en mode bloc"
    ],
    ex: "La rotation GFS permet de conserver un historique long (semaines, mois, années) tout en maîtrisant l'espace disque consommé.",
    say: "La rotation GFS, pour Grandfather Father Son, combine des sauvegardes journalières, hebdomadaires et mensuelles afin de garder une longue profondeur d'historique sans saturer le stockage."
  },
  // 9 (x)
  {
    q: "Comment protéger efficacement les sauvegardes contre un rançongiciel ? (plusieurs réponses)",
    c: [
      "Stockage immuable (Object Lock, hardened repository)",
      "Serveur de sauvegarde hors domaine ou comptes dédiés avec MFA",
      "Copie hors ligne (air-gapped) ou sur bande",
      "Alerte en cas de suppression de points de restauration"
    ],
    w: [
      "NAS joint au domaine avec un compte administrateur partagé",
      "Instantanés (snapshots) de VM sur le même stockage"
    ],
    ex: "Les rançongiciels ciblent en priorité les sauvegardes pour empêcher toute reprise. D'où l'importance de l'immuabilité, de l'isolation hors Active Directory avec MFA, d'une copie déconnectée et d'alertes sur les suppressions (règle 3-2-1-1-0).",
    say: "Pour protéger les sauvegardes contre un rançongiciel, j'utilise un stockage immuable, j'isole le serveur de sauvegarde hors du domaine avec des comptes dédiés protégés par MFA, je conserve une copie hors ligne ou sur bande et j'alerte sur toute suppression de point de restauration."
  },
  // 10 (m)
  {
    q: "Quand peut-on réellement considérer qu'une sauvegarde est fiable ?",
    c: "Lorsqu'on teste régulièrement la restauration à partir de cette sauvegarde",
    w: [
      "Dès que la tâche de sauvegarde se termine sans erreur",
      "Lorsqu'elle est stockée sur une grappe RAID",
      "Lorsqu'elle est compressée et chiffrée"
    ],
    ex: "Une sauvegarde dont la restauration n'a jamais été testée est un espoir, pas un plan de reprise.",
    say: "Une sauvegarde n'est réellement fiable que si sa restauration est testée régulièrement : un job vert sans test de restauration ne prouve pas que les données sont exploitables."
  },
  // 11 (m)
  {
    q: "Quelle est la différence entre un PCA et un PRA ?",
    c: "Le PCA permet de poursuivre l'activité pendant une crise ; le PRA vise à reconstruire et redémarrer le SI après un sinistre",
    w: [
      "Ce sont deux synonymes exacts",
      "Le PRA englobe le PCA et est plus large",
      "Le PCA ne concerne que les équipements réseau"
    ],
    ex: "Le **PCA** (Plan de Continuité d'Activité) couvre l'organisation métier pendant la crise (modes dégradés, procédures manuelles, site de repli). Le **PRA** (Plan de Reprise d'Activité) détaille la remise en route technique de l'informatique. Tous deux reposent sur le BIA (RTO/RPO).",
    say: "Le PCA organise la poursuite de l'activité métier pendant la crise, y compris en mode dégradé, tandis que le PRA est le volet technique qui permet de reconstruire et redémarrer le système d'information après un sinistre."
  },
  // 12 (i)
  {
    q: "Quelle analyse (acronyme) identifie les processus critiques de l'entreprise ainsi que leurs RTO et RPO ?",
    ex: "Démarche classique : BIA → choix des stratégies → rédaction du PRA → exercices de reprise → mise à jour régulière.",
    say: "Le BIA, ou bilan d'impact sur l'activité, recense les processus métier critiques et fixe leurs objectifs de RTO et de RPO avant de bâtir le PRA et de le tester par des exercices."
  },
  // 13 (o)
  {
    q: "Classez dans un ordre logique la reconstruction d'une infrastructure après un sinistre majeur.",
    items: [
      "Réseau",
      "AD et DNS",
      "Stockage",
      "Bases de données",
      "Applications"
    ],
    ex: "On rétablit d'abord le réseau (connectivité), puis Active Directory et DNS (authentification et résolution de noms), ensuite le stockage, les bases de données et enfin les applications qui en dépendent, selon la cartographie des dépendances.",
    say: "Après un sinistre majeur, on remonte l'infrastructure selon ses dépendances : d'abord le réseau, puis Active Directory et le DNS, ensuite le stockage, les bases de données et enfin les applications métier."
  },
  // 14 (m)
  {
    q: "Où doit-on conserver la documentation du PRA ?",
    c: "Également hors du système d'information : en version papier ou dans un service externe sécurisé",
    w: [
      "Uniquement sur le serveur de fichiers interne",
      "Uniquement dans le SharePoint de l'entreprise",
      "Uniquement dans la boîte mail de l'administrateur"
    ],
    ex: "En cas de cyberattaque par rançongiciel, les serveurs internes sont chiffrés ou coupés : c'est précisément à ce moment que le PRA doit rester accessible.",
    say: "Le document de PRA doit aussi exister hors du SI, sur papier en lieu sûr ou dans un coffre externe, car lors d'un rançongiciel les serveurs internes et SharePoint sont inaccessibles."
  },
  // 15 (i)
  {
    q: "Quelle norme ISO est dédiée à la continuité d'activité ?",
    ex: "ISO 27001 porte sur le système de management de la sécurité de l'information (SMSI), tandis qu'**ISO 22301** encadre le management de la continuité d'activité.",
    say: "La norme ISO 22301 est la référence internationale dédiée au management de la continuité d'activité, alors qu'ISO 27001 porte sur la sécurité de l'information."
  },
  // 16 (m)
  {
    q: "Quelle version de SNMP chiffre les échanges de supervision ?",
    c: "SNMPv3 (authPriv)",
    w: [
      "SNMPv1",
      "SNMPv2c",
      "Toutes les versions"
    ],
    ex: "SNMPv2c transmet la chaîne de communauté (`community`) en clair : si son usage est inévitable, on le limite strictement à la lecture seule et on le restreint par ACL réseau.",
    say: "Seul SNMP version 3 en mode authPriv assure à la fois l'authentification et le chiffrement du trafic de supervision, contrairement à SNMP v2c qui passe la communauté en clair."
  },
  // 17 (m)
  {
    q: "À quoi servent les dépendances entre déclencheurs (ou hôtes) en supervision ?",
    c: "À ne recevoir qu'une seule alerte sur un commutateur tombé plutôt que 50 alertes pour tous les équipements derrière lui",
    w: [
      "À accélérer l'envoi des alertes par e-mail",
      "À superviser les serveurs sans installer d'agent",
      "À activer le chiffrement SNMP"
    ],
    ex: "Les dépendances indiquent à l'outil de supervision que les hôtes situés derrière un switch en panne sont injoignables à cause de lui : on obtient une alerte de cause racine au lieu d'une tempête d'alertes. On complète avec des seuils pertinents, de l'hystérésis et des fenêtres de maintenance.",
    say: "Les dépendances en supervision évitent les tempêtes d'alertes : si un commutateur tombe, l'outil n'envoie qu'une seule alerte de cause racine au lieu d'alerter sur les cinquante équipements placés derrière."
  },
  // 18 (x)
  {
    q: "Quels éléments est-il pertinent de superviser en production ? (plusieurs réponses)",
    c: [
      "Date d'expiration des certificats",
      "Résultat des tâches de sauvegarde",
      "Taux de remplissage disque et inodes",
      "État de HSRP et d'OSPF"
    ],
    w: [
      "Couleur du châssis du serveur",
      "Nombre d'onglets de navigateur ouverts par les utilisateurs"
    ],
    ex: "On supervise également la disponibilité, les ressources (CPU, RAM), les services, la sécurité et l'état matériel (RAID, alimentations, température).",
    say: "En production, je supervise bien sûr la disponibilité et les ressources, mais aussi l'expiration des certificats, la réussite des sauvegardes, les disques et inodes ainsi que l'état des protocoles réseau comme HSRP et OSPF."
  },
  // 19 (m)
  {
    q: "Quel outil de supervision français est particulièrement répandu en entreprise en France ?",
    c: "Centreon",
    w: [
      "Nagios",
      "PRTG",
      "Datadog"
    ],
    ex: "Zabbix est également très présent dans les infrastructures ; dans l'écosystème DevOps et cloud, on rencontre surtout Prometheus et Grafana.",
    say: "Centreon est l'outil de supervision français très répandu en entreprise en France, aux côtés de Zabbix pour l'infrastructure et de Prometheus et Grafana dans les environnements DevOps."
  },
  // 20 (mC)
  {
    q: "Quels sont les trois piliers de l'observabilité ?",
    c: "Métriques, journaux (logs) et traces",
    w: [
      "CPU, RAM et disque",
      "SNMP, syslog et NetFlow",
      "SLA, SLO et SLI"
    ],
    ex: "Les métriques mesurent des valeurs numériques dans le temps (CPU, latence), les logs consignent des événements précis et les traces suivent le parcours d'une requête à travers plusieurs services. Le standard ouvert de collecte est OpenTelemetry.",
    say: "Les trois piliers de l'observabilité sont les métriques, les journaux et les traces : ensemble, souvent collectés via OpenTelemetry, ils permettent de comprendre précisément où et pourquoi un service se dégrade."
  },
  // 21 (mC)
  {
    q: "Que signifie la méthode RED utilisée pour superviser des services ?",
    c: "Rate, Errors, Duration",
    w: [
      "Read, Execute, Delete",
      "Recovery, Error, Downtime",
      "Redundancy, Encryption, Detection"
    ],
    ex: "Pour les ressources matérielles (CPU, mémoire, disque), on utilise la méthode complémentaire **USE** : Utilization, Saturation, Errors.",
    say: "La méthode RED suit trois indicateurs clés pour un service : le débit de requêtes Rate, le taux d'erreurs Errors et la latence Duration, en complément de la méthode USE dédiée aux ressources matérielles."
  },
  // 22 (q)
  {
    q: "Comment organiseriez-vous la stratégie de sauvegarde d'une PME de 100 collaborateurs ?",
    ans: "Je commence par définir avec les métiers les systèmes critiques ainsi que leurs objectifs RPO et RTO via un BIA. J'applique ensuite la règle 3-2-1-1-0 : sauvegardes incrémentielles quotidiennes et complètes hebdomadaires des serveurs et VM (par exemple avec Veeam), rotation GFS, copie sur un second support, réplication hors site ou dans le cloud, et au moins une copie immuable ou hors ligne. J'isole le serveur de sauvegarde hors du domaine Active Directory (ou en Tier 0), avec des comptes dédiés protégés par MFA et un réseau d'administration séparé. Je n'oublie pas une sauvegarde dédiée pour Microsoft 365. Je configure des alertes sur les échecs de jobs et toute suppression de points de restauration. Enfin, je planifie des tests réguliers de restauration (fichier, VM et Active Directory) en mesurant le RTO réel, et je documente la procédure dans le PRA.",
    say: "Je pars d'un BIA pour fixer les RPO et RTO, j'applique la règle 3 2 1 1 0 avec Veeam, rotation GFS et copie immuable, j'isole le serveur de sauvegarde hors domaine avec MFA sans oublier Microsoft 365, j'alerte sur les échecs ou suppressions et je teste régulièrement les restaurations pour valider le RTO réel dans le PRA."
  },
  // 23 (q)
  {
    q: "Expliquez comment vous mettriez en place la supervision d'une infrastructure.",
    ans: "Je commence par identifier les services critiques pour l'activité et inventorier l'ensemble des équipements. Je déploie Zabbix ou Centreon avec des agents sur les serveurs Windows et Linux, du SNMPv3 sur les équipements réseau et pare-feu, et des sondes HTTP ou applicatives pour les services métiers. Je supervise la disponibilité, les ressources (CPU, RAM, disques et inodes), les interfaces et erreurs réseau, les services, les protocoles (OSPF, HSRP), les dates de certificats, les sauvegardes et certains événements de sécurité. Je règle des seuils warning et critical pertinents, des dépendances pour éviter les cascades d'alertes, des fenêtres de maintenance, des notifications mail ou messagerie et une escalade claire. Je crée des tableaux de bord par site et des rapports de disponibilité, et je nettoie régulièrement les alertes bruyantes afin que chaque alerte appelle une action concrète.",
    say: "Après inventaire des services critiques, je déploie Centreon ou Zabbix avec agents sur les serveurs, SNMP v3 sur le réseau et sondes applicatives, je règle des seuils, des dépendances contre les cascades d'alertes, des fenêtres de maintenance et une escalade, puis j'élimine le bruit pour que chaque alerte soit actionnable."
  }
];

globalThis.TFR[18] = [
  // 0 (m)
  {
    q: "Que signifie l'idempotence d'un script ou d'une automatisation ?",
    c: "Le relancer plusieurs fois produit exactement le même état final, sans rien casser ni créer de doublons",
    w: [
      "Le script ne peut être exécuté qu'une seule fois",
      "Le script fonctionne sans droits administrateur",
      "Le script est écrit dans un seul langage"
    ],
    ex: "Un script idempotent vérifie l'état actuel avant d'agir et n'applique que l'écart nécessaire. On peut ainsi le rejouer sans risque ou le planifier périodiquement.",
    say: "Un script idempotent vérifie l'état existant avant d'agir : on peut le relancer plusieurs fois sans risque, il aboutit au même résultat sans rien casser ni dupliquer."
  },
  // 1 (x)
  {
    q: "Quelles sont les caractéristiques d'un bon script d'administration ? (plusieurs réponses)",
    c: [
      "Paramètres au lieu de valeurs codées en dur",
      "Journalisation des actions",
      "Mode simulation (dry-run / -WhatIf)",
      "Secrets stockés hors du code"
    ],
    w: [
      "Mot de passe écrit dès la première ligne",
      "Ignorer systématiquement les erreurs"
    ],
    ex: "On ajoute à cela une gestion propre des erreurs et le versionnement dans Git afin de garder l'historique des modifications.",
    say: "Un bon script d'administration utilise des paramètres, journalise ses actions, gère les erreurs, propose un mode simulation comme WhatIf ou dry run, garde les secrets hors du code et est versionné dans Git."
  },
  // 2 (m)
  {
    q: "Que fait l'instruction `set -euo pipefail` en début de script Bash ?",
    c: "Elle arrête le script dès qu'une commande échoue, qu'une variable n'est pas définie ou qu'une commande échoue dans un pipeline",
    w: [
      "Elle active le mode de débogage pas à pas",
      "Elle rend le fichier script exécutable",
      "Elle exécute automatiquement le script en `root`"
    ],
    ex: "`-e` stoppe sur erreur, `-u` échoue sur variable non définie (évitant qu'un `rm -rf $DIR/` vide ne supprime `/`), et `-o pipefail` propage l'erreur de n'importe quel maillon d'un pipeline.",
    say: "En Bash, set tiret e u o pipefail sécurise le script en l'arrêtant immédiatement dès qu'une commande échoue, qu'une variable est vide ou non définie, ou qu'une erreur survient au milieu d'un pipeline."
  },
  // 3 (m)
  {
    q: "Pourquoi faut-il entourer les variables Bash de guillemets doubles, comme `\"$SRC\"` ?",
    c: "Pour éviter que les espaces et caractères spéciaux contenus dans la valeur ne découpent la variable en plusieurs arguments",
    w: [
      "Pour accélérer l'exécution du script",
      "Parce que les guillemets indiquent un commentaire",
      "Pour chiffrer automatiquement la valeur"
    ],
    ex: "L'oubli de guillemets dans `rm -rf $DIR` quand un nom de dossier contient un espace est un classique dangereux.",
    say: "En Bash, on place toujours les variables entre guillemets doubles pour éviter que des espaces ou caractères spéciaux ne découpent un chemin en plusieurs arguments dangereux."
  },
  // 4 (o)
  {
    q: "Assemblez dans l'ordre le pipeline pour obtenir le top des adresses IP ayant échoué en SSH.",
    items: [
      "grep \"Failed password\" /var/log/auth.log",
      "awk (extraire le champ IP)",
      "sort",
      "uniq -c",
      "sort -nr",
      "head"
    ],
    ex: "`uniq -c` ne comptabilise que les lignes identiques adjacentes : il faut donc impérativement exécuter `sort` avant `uniq -c`, puis `sort -nr` pour trier du plus fréquent au moins fréquent.",
    say: "Pour lister le top des IP en échec SSH, je filtre Failed password avec grep dans auth log, j'extrais l'adresse IP avec awk, je trie avec sort avant uniq tiret c pour compter, puis je trie en numérique décroissant et je termine par head."
  },
  // 5 (i)
  {
    q: "Quel est le planificateur de tâches classique sous Linux ?",
    ex: "`cron` exécute les tâches définies dans la `crontab` (`crontab -e`) selon 5 champs : minute, heure, jour du mois, mois, jour de la semaine. Alternative moderne : les `systemd timers` (logs dans `journald` et rattrapage des exécutions manquées).",
    say: "Le planificateur classique sous Linux est cron, configuré via crontab, et son alternative moderne repose sur les systemd timers qui offrent une journalisation intégrée dans journald."
  },
  // 6 (m)
  {
    q: "Quelle est la principale différence conceptuelle entre PowerShell et Bash ?",
    c: "Le pipeline PowerShell transmet des objets structurés avec propriétés et méthodes, et non du texte brut",
    w: [
      "PowerShell fonctionne uniquement sur Windows",
      "PowerShell ne dispose pas de variables",
      "Bash est systématiquement plus rapide"
    ],
    ex: "On filtre directement sur une propriété, par exemple `Where-Object CPU -gt 100`, sans devoir découper du texte avec `awk` ou `cut`.",
    say: "La grande force de PowerShell par rapport à Bash est que son pipeline transmet des objets structurés dotés de propriétés et de méthodes, ce qui évite de découper du texte brut."
  },
  // 7 (i)
  {
    q: "Quelle cmdlet PowerShell permet d'exécuter un bloc de code sur un ou plusieurs ordinateurs distants ?",
    ex: "`Invoke-Command -ComputerName srv1,srv2 -ScriptBlock { ... }` exécute le bloc en parallèle sur les machines distantes via WinRM. Pour ouvrir une session interactive, on utilise `Enter-PSSession`.",
    say: "J'utilise Invoke Command pour exécuter un bloc de code en parallèle sur plusieurs machines distantes via WinRM, et Enter PSSession lorsque j'ai besoin d'une session interactive."
  },
  // 8 (i)
  {
    q: "Quelle cmdlet PowerShell affiche les propriétés et les méthodes d'un objet ?",
    ex: "`Get-Member` (alias `gm`) inspecte la structure des objets qui circulent dans le pipeline PowerShell, par exemple `Get-Process | Get-Member`.",
    say: "La cmdlet Get Member, ou son alias g m, permet d'afficher toutes les propriétés et méthodes d'un objet qui passe dans le pipeline PowerShell."
  },
  // 9 (m)
  {
    q: "Que représente réellement `ExecutionPolicy` dans PowerShell ?",
    c: "Un garde-fou contre l'exécution accidentelle de scripts, et non une frontière de sécurité",
    w: [
      "Une protection robuste contre les scripts malveillants",
      "L'antivirus intégré à PowerShell",
      "Un mécanisme de chiffrement des fichiers `.ps1`"
    ],
    ex: "Un attaquant la contourne trivialement avec `-ExecutionPolicy Bypass` ou en passant le code en ligne. Les vraies protections sont AppLocker/WDAC, le Constrained Language Mode (CLM) et la journalisation.",
    say: "ExecutionPolicy dans PowerShell n'est qu'un garde-fou contre une exécution involontaire et se contourne facilement avec Bypass : la vraie sécurité repose sur AppLocker ou WDAC, le mode langage restreint et la journalisation."
  },
  // 10 (x)
  {
    q: "Quelles sont de véritables mesures de durcissement de PowerShell ? (plusieurs réponses)",
    c: [
      "Constrained Language Mode",
      "AppLocker / WDAC",
      "Script Block Logging (Event ID 4104)",
      "Signature des scripts"
    ],
    w: [
      "ExecutionPolicy RemoteSigned",
      "Renommer powershell.exe"
    ],
    ex: "Le Constrained Language Mode restreint les appels .NET avancés, AppLocker/WDAC n'autorise que les scripts approuvés, l'Event ID 4104 journalise le code exécuté et la signature authentifie l'auteur, en complément d'AMSI et de JEA.",
    say: "Pour durcir réellement PowerShell, on combine le Constrained Language Mode, AppLocker ou WDAC, la journalisation Script Block Logging en événement 4104 et la signature des scripts, en plus d'AMSI et de JEA."
  },
  // 11 (m)
  {
    q: "Qu'est-ce que JEA (Just Enough Administration) dans PowerShell ?",
    c: "Un mécanisme de rôles PowerShell distants restreints n'autorisant que les commandes strictement nécessaires",
    w: [
      "L'attribution des droits complets d'administrateur du domaine",
      "Le module PowerShell d'administration Active Directory",
      "Une stratégie de complexité des mots de passe"
    ],
    ex: "Par exemple, le support N1 peut uniquement redémarrer un service précis sur un serveur sans obtenir d'accès administrateur complet.",
    say: "JEA, pour Just Enough Administration, permet de déléguer des points de terminaison PowerShell restreints où un opérateur ne peut lancer que les commandes exactes nécessaires à sa mission, selon le moindre privilège."
  },
  // 12 (m)
  {
    q: "Quelle bibliothèque Python est couramment utilisée pour se connecter en SSH à des équipements réseau ?",
    c: "netmiko",
    w: [
      "requests",
      "pandas",
      "flask"
    ],
    ex: "`netmiko` s'appuie sur `paramiko` et gère les spécificités CLI des constructeurs (Cisco, Juniper, Fortinet) comme le mode `enable` et les invites de commande. `requests` sert aux API HTTP.",
    say: "En Python, on utilise la bibliothèque netmiko, basée sur paramiko, pour automatiser en SSH les équipements Cisco, Juniper ou Fortinet, alors que requests sert aux appels d'API HTTP."
  },
  // 13 (i)
  {
    q: "Quelle est la bibliothèque Python officielle (SDK) pour interagir avec AWS ?",
    ex: "`boto3` est le SDK officiel AWS pour Python. Les identifiants doivent provenir d'un rôle IAM ou d'un profil local, jamais être codés en dur. Pour les paquets réseau on utilise `scapy`, et `requests` pour HTTP.",
    say: "Boto3 est le SDK officiel Python pour piloter les services AWS, en s'appuyant sur un rôle IAM ou un profil configuré plutôt que sur des clés codées en dur."
  },
  // 14 (m)
  {
    q: "Où faut-il stocker un mot de passe utilisé par un script d'automatisation ?",
    c: "Dans un gestionnaire de secrets ou une variable d'environnement, jamais en dur dans le code",
    w: [
      "Dans un commentaire au début du script",
      "Dans le nom du fichier du script",
      "Dans Git, sur une branche séparée"
    ],
    ex: "Un secret écrit dans le code finit dans l'historique Git, les sauvegardes et des postes tiers. On le sépare du code via `ansible-vault`, HashiCorp Vault, les secrets CI/CD ou les variables d'environnement.",
    say: "On ne met jamais un mot de passe en dur dans un script : je le stocke dans un coffre-fort de secrets comme Ansible Vault ou HashiCorp Vault, dans les secrets de la CI ou dans une variable d'environnement."
  },
  // 15 (m)
  {
    q: "Comment Ansible se connecte-t-il aux serveurs Linux cibles ?",
    c: "En SSH, sans agent installé sur les hôtes",
    w: [
      "Via un agent propriétaire installé sur chaque serveur",
      "Uniquement en Telnet",
      "Via le protocole SNMP"
    ],
    ex: "Ansible est sans agent (agentless) : il utilise SSH sur Linux (avec une clé SSH et Python sur la cible) et WinRM sur Windows.",
    say: "Ansible fonctionne sans agent : il administre les serveurs Linux directement en SSH avec Python sur la cible, et les serveurs Windows via WinRM."
  },
  // 16 (m)
  {
    q: "Comment s'appelle le fichier Ansible qui répertorie les hôtes et les groupes de serveurs ?",
    c: "Inventory",
    w: [
      "Playbook",
      "Role",
      "Handler"
    ],
    ex: "L'inventaire (`inventory`) décrit sur quelles machines agir, le `playbook` décrit les tâches à appliquer, les `roles` structurent des ensembles réutilisables et les `handlers` réagissent aux changements.",
    say: "Dans Ansible, le fichier inventory liste les serveurs et leurs groupes, tandis que le playbook décrit les actions à exécuter et les rôles permettent de réutiliser proprement la configuration."
  },
  // 17 (m)
  {
    q: "Que fait la commande `ansible-playbook --check --diff` ?",
    c: "Elle simule l'exécution et montre les modifications qui seraient apportées sans rien changer sur les serveurs",
    w: [
      "Elle applique le playbook deux fois de suite",
      "Elle vérifie uniquement la syntaxe Python locale",
      "Elle annule les changements précédents"
    ],
    ex: "`--check` lance le mode simulation (dry-run) et `--diff` affiche exactement les lignes qui changeraient dans les fichiers de configuration avant un passage en production.",
    say: "Les options check et diff d'ansible playbook permettent de faire un passage à blanc avant la production : aucune modification n'est appliquée, mais on voit exactement quels fichiers seraient modifiés."
  },
  // 18 (m)
  {
    q: "Que doit afficher la seconde exécution consécutive d'un playbook Ansible bien conçu (idempotent) ?",
    c: "changed=0",
    w: [
      "failed=1",
      "unreachable=1",
      "changed égal au nombre total de tâches"
    ],
    ex: "Si la machine est déjà dans l'état désiré, un playbook idempotent ne modifie plus rien (`changed=0`). Si le second passage rechange encore des éléments, une tâche n'est pas écrite de manière idempotente.",
    say: "Lorsqu'un playbook Ansible est correctement idempotent, sa deuxième exécution consécutive sur un serveur déjà conforme doit indiquer changed égal zéro."
  },
  // 19 (m)
  {
    q: "Quelle est la principale différence entre Terraform et Ansible ?",
    c: "Terraform provisionne l'infrastructure et suit son état (state), tandis qu'Ansible configure les systèmes existants",
    w: [
      "Les deux outils ont exactement le même rôle",
      "Ansible ne fonctionne que dans le cloud",
      "Terraform est réservé aux serveurs Windows"
    ],
    ex: "Ils sont très souvent combinés : Terraform crée les réseaux, VM et ressources cloud, puis Ansible configure l'OS et déploie les applications à l'intérieur.",
    say: "Terraform et Ansible sont complémentaires : Terraform provisionne l'infrastructure cloud ou virtuelle en suivant son état dans un fichier state, puis Ansible configure les systèmes et les services déployés."
  },
  // 20 (i)
  {
    q: "Quelle commande Ansible permet de chiffrer des fichiers contenant des secrets ?",
    ex: "`ansible-vault encrypt secrets.yml` chiffre les variables sensibles pour pouvoir les versionner en sécurité dans Git ; à l'exécution, on fournit le mot de passe via `--ask-vault-pass` ou un fichier hors dépôt.",
    say: "J'utilise ansible vault pour chiffrer les fichiers contenant des mots de passe ou clés avant de les versionner dans Git, et je fournis la clé de déchiffrement en dehors du dépôt lors de l'exécution."
  },
  // 21 (o)
  {
    q: "Classez dans l'ordre les commandes Git pour enregistrer une modification et l'envoyer sur le serveur distant.",
    items: [
      "git status",
      "git add fichier",
      "git commit -m \"...\"",
      "git push"
    ],
    ex: "`git status` vérifie l'état du dépôt (`git diff` détaille les changements), `git add` place le fichier dans l'index (staging), `git commit` crée le point d'historique local et `git push` l'envoie vers le dépôt distant.",
    say: "Le cycle Git classique consiste à vérifier l'état avec git status, indexer les fichiers avec git add, valider localement avec un message clair via git commit, puis envoyer vers le dépôt distant avec git push."
  },
  // 22 (i)
  {
    q: "Quel fichier liste les chemins et fichiers que Git ne doit pas suivre (tracker) ?",
    ex: "`.gitignore` exclut les journaux, environnements `.venv`, fichiers temporaires et surtout les fichiers de secrets comme `.env`. Attention : si un secret a déjà été commité, l'ajouter à `.gitignore` ne suffit pas, il faut le révoquer.",
    say: "Le fichier point gitignore liste les fichiers que Git doit ignorer, comme les logs, les environnements virtuels et les fichiers de secrets point env, mais il ne protège pas un secret déjà commité."
  },
  // 23 (m)
  {
    q: "Un mot de passe a été commité par erreur dans un dépôt Git public. Quelle est votre toute première action ?",
    c: "Changer (révoquer) immédiatement ce mot de passe",
    w: [
      "Supprimer simplement le dernier commit",
      "Passer le dépôt en privé et ne plus y toucher",
      "Renommer le fichier contenant le secret"
    ],
    ex: "Des bots scannent les dépôts publics en quelques minutes : tout secret exposé doit être considéré comme compromis et révoqué immédiatement, avant de nettoyer l'historique et d'ajouter un contrôle comme `gitleaks`.",
    say: "Si un mot de passe fuite dans un dépôt public, la toute première action est de le révoquer et de le changer immédiatement, car des bots scannent GitHub en quelques minutes, puis seulement ensuite de nettoyer l'historique et mettre en place gitleaks."
  },
  // 24 (mC)
  {
    q: "Quel outil permet de détecter automatiquement des secrets exposés dans des dépôts Git ?",
    c: "gitleaks",
    w: [
      "nmap",
      "Volatility",
      "Suricata"
    ],
    ex: "On utilise aussi `trufflehog`. Ces outils s'intègrent idéalement en hook `pre-commit` et dans la chaîne CI/CD pour bloquer toute fuite avant publication.",
    say: "Pour éviter les fuites de mots de passe ou de clés dans Git, on utilise gitleaks ou trufflehog en hook pre-commit ainsi que dans la pipeline d'intégration continue."
  },
  // 25 (mE)
  {
    q: "Quel est le framework de tests unitaires et d'intégration de référence pour PowerShell ?",
    c: "Pester",
    w: [
      "Molecule",
      "Terratest",
      "pytest-ansible"
    ],
    ex: "`Pester` vérifie le comportement des fonctions et scripts PowerShell. Pour les rôles Ansible on utilise `Molecule`, et `pytest` pour Python.",
    say: "Pester est le framework de tests de référence pour valider les scripts et fonctions PowerShell, comme Molecule l'est pour les rôles Ansible et pytest pour Python."
  },
  // 26 (q)
  {
    q: "Expliquez comment vous abordez l'automatisation d'une tâche d'administration système.",
    ans: "Je réalise d'abord la procédure manuellement en documentant chaque étape. J'écris ensuite un script paramétré, sans valeurs codées en dur, idempotent en vérifiant l'état avant toute modification, avec une gestion propre des erreurs et une journalisation complète. J'ajoute un mode simulation (`-WhatIf` en PowerShell ou `--check` avec Ansible) et je teste d'abord en environnement de lab ou sur une machine pilote. Je garde tous les secrets hors du code, dans un coffre ou des variables d'environnement, et je versionne le script dans Git avec des commits clairs. Par exemple, lors de mon stage chez ENVEA, j'ai développé 19 scripts PowerShell idempotents qui ont réduit la préparation d'un PC industriel à 17 minutes par clonage. Pour administrer un parc de serveurs, je privilégie Ansible pour son approche déclarative, sans agent et idempotente.",
    say: "Je commence par valider la procédure manuellement, puis j'écris un script paramétré, idempotent, journalisé et doté d'un mode simulation, sans aucun secret dans le code et versionné sous Git. Chez ENVEA, mes dix-neuf scripts PowerShell rejouables ont ramené la préparation d'un poste à dix-sept minutes, et côté serveurs je privilégie Ansible pour son approche déclarative et sans agent."
  }
];
