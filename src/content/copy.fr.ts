// The French catalog (France). Typed against copy.ts, so a missing or extra
// key fails the build. French typography: a non-breaking space (U+00A0)
// before `:`, `;`, `?` and `!`; copy.fr-ca.ts drops it where Quebec does.

import type { Copy } from './copy';

export const copy: Copy = {
  meta: {
    title: 'Modifier, voir et gérer GTFS et GTFS Realtime gratuitement',
    description:
      'Modifiez arrêts, lignes, horaires, tarifs et cheminements en station GTFS, et suivez véhicules, trajets et alertes GTFS Realtime sur une carte. Libre et gratuit.',
    requiresJs: 'Nécessite JavaScript et WebGL',
  },
  controls: {
    theme: 'Basculer entre clair et sombre',
    language: 'Langue',
    github: 'Code source sur GitHub',
  },
  nav: {
    tools: 'Outils',
    data: 'Parcourir les données',
    gtfs: 'GTFS',
    openSource: 'Logiciel libre',
    contact: 'Contact',
  },
  hero: {
    heading: 'Modifier, voir et gérer GTFS et GTFS Realtime gratuitement',
    body: 'Sur une carte, dans votre navigateur. Logiciel libre.',
    editor: 'Ouvrir l’éditeur',
    viewer: 'Ouvrir le visualiseur temps réel',
  },
  tools: {
    heading: 'Outils',
    open: 'Ouvrir {host}',
    shotAlt: 'Capture d’écran : {name}',
    shots: {
      route:
        'Éditeur GTFS : une ligne sur la carte et les arrêts qu’elle dessert',
      layers:
        'Éditeur GTFS : les niveaux d’une station, avec les cheminements sur chacun et entre eux',
      vehicle:
        'Visualiseur GTFS Realtime : un bus en retard sur la carte, avec l’heure prévue et l’heure attendue à ses prochains arrêts',
      station:
        'Stations : les niveaux d’une station, avec les cheminements sur chacun et entre eux',
    },
    feedsLabel: 'Essayez avec un vrai flux :',
    // Tooltip on a Beta badge.
    betaHint: 'Publics, mais pas terminés. Attendez-vous à quelques aspérités.',
    beta: 'Bêta',
    edit: {
      name: 'Éditeur GTFS',
      body: 'Modifiez arrêts, lignes, horaires, tarifs et cheminements en station sur une carte, puis validez et exportez le flux. Tout se passe dans le navigateur : rien n’est envoyé.',
    },
    'viz-rt': {
      name: 'Visualiseur GTFS Realtime',
      body: 'Positions des véhicules, mises à jour de trajets et alertes de service de n’importe quel flux GTFS Realtime sur une carte en direct, confrontées à l’horaire qu’elles suivent.',
    },
    diff: {
      name: 'Comparateur GTFS',
      body: 'Comparez deux versions d’un flux GTFS et voyez les différences sur la carte.',
    },
    sites: {
      name: 'Sites d’horaires',
      body: 'Tous les flux GTFS publics, catalogués en un seul endroit, avec un site d’horaires simple pour chacun, pour offrir aux voyageurs une vue cohérente de ce que chaque flux contient exactement.',
    },
    'accuracy-rt': {
      name: 'Précision du temps réel',
      body: 'Comparez les prévisions d’arrêt GTFS Realtime enregistrées aux heures réelles.',
    },
    'manage-rt': {
      name: 'Gestionnaire temps réel',
      body: 'Gérez votre propre flux GTFS Realtime : traceurs, positions des véhicules, mises à jour de trajets et alertes de service. Compte requis.',
    },
    stations: {
      name: 'Stations',
      body: 'Explorez l’intérieur des stations du monde entier : entrées, quais, niveaux et cheminements, à partir de flux GTFS et d’OpenStreetMap.',
    },
  },
  data: {
    heading: 'Parcourir les données',
    download: 'Télécharger feeds.json',
    // After the download button; {size} is the file size, e.g. 10 MB.
    downloadSize: '({size})',
    catalogs: 'Construit à partir de ces catalogues de flux publics :',
    // The NTD's GTFS weblinks dataset.
    ntd: 'National Transit Database (FTA, États-Unis)',
    open: 'Ouvrir globe.gtfs.zone',
    sources: 'Comment les catalogues sont combinés',
    datasets: 'Tous les jeux de données',
  },
  dataPages: {
    nav: 'Données',
    title: 'Données de transport - gtfs.zone',
    description:
      'Les jeux de données publics de gtfs.zone : catalogue de flux GTFS, horaires, tracés des lignes, GTFS Realtime enregistré et contrôles des flux.',
    heading: 'Données',
    intro:
      'Les jeux de données sur lesquels reposent les outils gtfs.zone. Ils sont publics et accessibles sans compte. Chacun est publié sur son propre hôte ; cette page se contente d’y renvoyer.',
    searchHeading: 'Trouver un flux',
    searchLabel: 'Nom du flux, exploitant, lieu ou identifiant',
    noscript: 'La recherche d’un flux nécessite JavaScript.',
    datasetsHeading: 'Jeux de données',
    listAsJson: 'Cette liste en JSON :',
    selfDescribed:
      'Chaque jeu de données est décrit par un fichier datapackage.json, au format standard Data Package.',
    formatLink: 'Comment les jeux de données sont décrits',
    open: 'Fichiers et détails',
    breadcrumb: 'Fil d’Ariane',
    whatHeading: 'Contenu',
    browse: {
      'rt-archive': {
        heading: 'Jours enregistrés',
        body: 'Tous les flux et tous les jours de service, du plus récent au plus ancien. Ouvrez un jour pour télécharger ses fichiers.',
      },
      'feed-catalog': {
        heading: 'Instantanés quotidiens',
        body: 'Chaque instantané est le fichier status.json d’un jour : la réponse de chaque URL du catalogue. Il ne contient pas le reste de feeds.json, dont seule la version actuelle est publiée. Un jour où les réponses sont identiques à celles de l’instantané précédent n’en a pas. Au bout de 30 jours, un seul instantané par semaine est conservé, puis un seul par mois au bout d’un an.',
      },
    },
    browseSource: 'Cette liste en JSON :',
    olderHeading: 'Versions antérieures',
    olderNone:
      'Il n’y en a aucune à télécharger. Seule la version actuelle est publiée, et chaque mise à jour la remplace.',
    howHeading: 'Méthode',
    freshHeading: 'Actualisation',
    filesHeading: 'Fichiers',
    descriptorHeading: 'Description au format Data Package',
    descriptorBody:
      'La date de mise à jour, la liste des fichiers et les versions du code proviennent de ce fichier :',
    useHeading: 'Utilisation',
    exampleHeading: 'Exemple en JavaScript',
    creditHeading: 'Attribution et conditions',
    sourceHeading: 'Code source',
    termsHeading: 'Conditions de réutilisation',
    terms:
      'Chaque flux appartient à son éditeur et reste soumis à ses propres conditions de licence. Vérifiez-les avant de réutiliser les données. Les informations de licence affichées ici proviennent des catalogues sources et peuvent être erronées ou incomplètes.',
    feedCrumb: 'Flux',
    feedTitle: 'Flux - gtfs.zone',
    feedDescription:
      'URL, licence, horaires, temps réel enregistré et contrôles d’un flux GTFS.',
    datasets: {
      'feed-catalog': {
        title: 'Catalogue de flux',
        summary:
          'Les flux GTFS et GTFS Realtime publics répertoriés par quatre catalogues, avec leurs URL, leur lieu et leur disponibilité.',
        what: 'Une entrée par flux : nom, exploitants et lieu, URL de téléchargement et de temps réel, état de chaque URL, taille du fichier d’horaires et licence indiquée par les catalogues sources. feeds.json contient tout ; search.json est une version réduite, destinée aux champs de recherche.',
        how: 'Quatre catalogues publics sont lus, et les entrées qui désignent le même flux sont fusionnées. Chaque fichier d’horaires est téléchargé s’il a changé, et chaque URL de temps réel est vérifiée.',
        fresh:
          'Régénéré une fois par jour. L’état d’un flux est le résultat de la vérification du jour.',
        use: 'Lisez feeds.json pour obtenir la liste complète. manifest.json donne l’empreinte de chaque fichier : vous savez ainsi si un fichier a changé avant de le télécharger à nouveau. Ces outils lisent le catalogue :',
        credit: 'Établi à partir de ces sources :',
      },
      timetables: {
        title: 'Horaires',
        summary:
          'Les lignes, les arrêts et les horaires de chaque flux en JSON : les données des pages de globe.gtfs.zone.',
        what: 'Un dossier par flux, désigné par son nom court (slug) ; slugs.json associe chaque identifiant de flux à son slug. Dans chaque dossier, index.json énumère les fichiers : un par ligne, avec ses arrêts et ses horaires, une carte et, si le flux en contient, les tarifs. Le v1 de l’URL est la version du format.',
        how: 'Chaque fichier d’horaires du catalogue qui peut être téléchargé est lu, puis réparti par ligne, par direction et par jour de service.',
        fresh:
          'Vérifié après chaque mise à jour quotidienne du catalogue de flux. Un flux est régénéré quand ses horaires changent.',
        use: 'Cherchez le slug d’un flux, puis lisez le fichier index.json de son dossier. Cet outil présente les horaires sous forme de pages :',
        credit: 'Les flux proviennent de ces catalogues :',
      },
      'route-lines': {
        title: 'Tracés des lignes',
        summary:
          'Le tracé de chaque ligne sur la carte, avec un fichier par flux et des tuiles cartographiques.',
        what: 'Un fichier gzip par flux, avec un objet GeoJSON par ligne de texte. Chacun indique l’identifiant du flux (f), la couleur de la ligne (c) et la dernière date de service (z). Les mêmes tracés sont réunis dans un seul fichier PMTiles, pour les afficher tous à la fois ; globe.json donne le chemin du fichier actuel, relatif à sa propre URL.',
        how: 'Les tracés proviennent de shapes.txt. Quand un flux n’en contient pas, ses arrêts sont reliés par des segments droits.',
        fresh:
          'Générés en même temps que les horaires de chaque flux. Les tuiles sont produites une fois tous les flux traités.',
        use: 'Le fichier d’un flux porte son slug ; slugs.json, sur le même hôte, associe chaque identifiant de flux à son slug. Cet outil affiche les tracés sur un globe :',
        credit: 'Les flux proviennent de ces catalogues :',
      },
      'rt-archive': {
        title: 'Temps réel enregistré',
        summary:
          'Le GTFS Realtime enregistré de quelques flux, avec un paquet de données TIDES par flux et par jour de service.',
        what: 'Chaque paquet contient les courses effectuées, les passages aux arrêts, les positions des véhicules et les prévisions de passage publiées par le flux. index.json énumère les jours de chaque flux, avec le nombre de courses et de prévisions et la part de la journée enregistrée.',
        how: 'Les flux sont interrogés toute la journée et chaque réponse est conservée. Une fois par jour, ces réponses sont converties en tables. Les heures de passage réelles sont calculées à partir des positions des véhicules, et non communiquées par l’exploitant ; la colonne actual_source indique celles qui sont interpolées.',
        fresh:
          'Généré chaque jour à 16 h UTC. Le jour de service le plus récent remonte à un ou plusieurs jours, selon le flux.',
        use: 'Lisez index.json pour connaître les flux et les jours, puis le fichier datapackage.json d’un jour pour trouver ses tables. Cet outil compare les prévisions aux heures réelles :',
        credit:
          'Les flux en temps réel appartiennent aux exploitants qui les publient. gtfs.zone les a enregistrés.',
      },
      'feed-crimes': {
        title: 'Crimes contre le GTFS',
        summary:
          'Les flux qui échouent à nos contrôles des erreurs et des mauvaises pratiques courantes.',
        what: 'crimes.json énumère les contrôles avec le nombre de flux examinés, les flux en échec avec les preuves, et ceux qui ont été corrigés depuis. Ces contrôles reflètent notre opinion ; crimes.gtfs.zone explique chacun d’eux, en anglais.',
        how: 'Pour chaque flux du catalogue, tous les contrôles sont appliqués au fichier, à ses tables et à la réponse du serveur au téléchargement.',
        fresh:
          'Généré après chaque mise à jour quotidienne du catalogue de flux. Un flux est réexaminé quand son fichier change.',
        use: 'Chaque entrée de convictions indique le contrôle (crime) et le flux (feedId). Cet outil présente les résultats :',
        credit: 'Les flux proviennent de ces catalogues :',
      },
    },
    format: {
      title: 'Comment les jeux de données sont décrits',
      intro:
        'Chaque jeu de données de gtfs.zone est décrit par un fichier nommé datapackage.json. Ces fichiers suivent le standard Data Package, version 2 : tout outil qui lit les Data Packages peut donc les lire.',
      exampleHeading: 'Exemple',
      exampleBody: 'La description du temps réel enregistré :',
      standardHeading: 'Le standard',
      standardBody:
        'Data Package est un standard ouvert, et non un format qui nous est propre. Son site explique tous les champs, en anglais :',
      profile: 'Le profil, un JSON Schema',
      usageBody:
        'Sur gtfs.zone, created est la date de la dernière publication des données, en UTC. bytes et hash décrivent le fichier non compressé. Un champ est omis quand sa valeur est inconnue.',
      extrasHeading: 'Champs supplémentaires',
      extrasBody:
        'Le standard ne prévoit pas de champ pour certaines informations. Elles sont toutes regroupées dans gtfs_zone, que les autres outils ignorent. Dans l’archive du temps réel, le paquet de chaque jour contient aussi un gtfs_zone, avec ses propres champs.',
      field: 'Champ',
      required: 'Obligatoire',
      yes: 'oui',
      no: 'non',
      meaning: 'Signification',
      fields: {
        index:
          'L’URL du fichier qui énumère tout le contenu du jeu de données.',
        feed_url:
          'L’URL d’un flux du jeu de données, avec {feedId} à la place de son identifiant.',
        documentation:
          'L’URL de la page ou du schéma qui explique le contenu des fichiers.',
        generators:
          'Le code qui a produit les données : name, url du dépôt et, si elle a pu être lue, version. Le premier publie le jeu de données ; les autres sont les bibliothèques et les outils dont la version influe sur les données.',
      },
      findHeading: 'Trouver tous les jeux de données par programme',
      findBody:
        'Ce site énumère tous les jeux de données dans son propre datapackage.json, sous forme de Data Catalog : chaque ressource est un jeu de données, et son path est l’URL du datapackage.json correspondant.',
      addHeading: 'Ajouter un jeu de données',
      steps: [
        'Publiez les données dans leur propre bucket, lisibles depuis n’importe quelle origine (Access-Control-Allow-Origin: *).',
        'Placez datapackage.json à côté, écrit en dernier à chaque publication : il ne mentionne ainsi jamais un fichier absent. Validez-le avec le profil officiel, dont le lien figure plus haut.',
        'Proposez une pull request sur le dépôt de ce site : une entrée dans src/content/datasets.ts et un texte en anglais, en français et en allemand. L’id est définitif.',
      ],
      repo: 'Le dépôt de ce site',
    },
    client: {
      updated: 'Dernière mise à jour : {time}',
      updatedLoading: 'Dernière mise à jour : chargement',
      updatedMissing: 'Dernière mise à jour : non disponible pour le moment',
      descriptorMissing:
        'La description de ce jeu de données n’est pas encore disponible : il n’y a pas de fichier à cette adresse (404). La taille des fichiers, la date de mise à jour et les versions du code manqueront jusqu’à sa publication.',
      descriptorUnread:
        'Cette page n’a pas pu lire ce fichier : la taille des fichiers, la date de mise à jour et les versions du code manquent donc.',
      documentation: 'Format de ces fichiers',
      generators: 'Produit avec : {list}',
      packagePending: 'pas encore disponible (404)',
      packageUnread: 'non lisible depuis cette page',
      showJson: 'Afficher le contenu du fichier',
      file: 'Fichier',
      type: 'Type',
      size: 'Taille',
      license: 'Licence : {license}',
      searchLoading: 'Chargement de la liste des flux',
      searchFailed:
        'La liste des flux n’a pas pu être chargée. Modifiez votre recherche pour réessayer.',
      searchNone: 'Aucun flux ne correspond.',
      searchCount: 'Résultats : {count}',
      searchCapped: 'Résultats : {count}, dont les {shown} premiers affichés',
      loading: 'Chargement',
      failed: 'Cette partie n’a pas pu être chargée depuis {host}.',
      aboutDataset: 'À propos de ce jeu de données',
      noIdHeading: 'Aucun flux choisi',
      noId: 'Cherchez un flux par son nom ci-dessous.',
      unknownHeading: 'Flux inconnu',
      unknown:
        'Le catalogue ne contient aucun flux avec l’identifiant {id}. Cherchez-le par son nom ci-dessous.',
      catalogFailed:
        'Le catalogue de flux n’a pas pu être chargé depuis {host} : le nom et les URL de ce flux manquent donc. Rechargez la page pour réessayer.',
      moved:
        'L’identifiant {id} a été remplacé lors d’une fusion d’entrées du catalogue. Voici le flux auquel il correspond désormais.',
      states: {
        up: 'En ligne',
        partial: 'Partiel',
        down: 'Hors ligne',
        unknown: 'Inaccessible',
      },
      since: 'depuis le {date}',
      roles: {
        scheduled: 'Horaires',
        vehicles: 'Positions des véhicules',
        trip_updates: 'Mises à jour des courses',
        alerts: 'Alertes de service',
        realtime: 'Temps réel (type non déclaré)',
      },
      needsKey: 'clé d’API requise',
      openGlobe: 'Horaires',
      openEditor: 'Ouvrir dans l’éditeur',
      openViewer: 'Ouvrir dans le visualiseur',
      openAccuracy: 'Précision du temps réel',
      openCrimes: 'Crimes contre le GTFS',
      detailsHeading: 'À propos du flux',
      feedId: 'Identifiant',
      operators: 'Exploitants',
      place: 'Lieu',
      state: 'État',
      modified: 'Horaires modifiés le',
      serviceDates: 'Période de service',
      range: 'du {from} au {to}',
      routes: 'Lignes',
      stops: 'Arrêts',
      trips: 'Courses',
      licenses: 'Licence',
      licenseUnknown: 'Inconnue : les catalogues n’en indiquent aucune',
      noRedistribution:
        'Selon les catalogues, ce flux ne peut pas être redistribué.',
      creditText: 'Mention obligatoire',
      listedIn: 'Répertorié dans',
      addressesHeading: 'URL du flux',
      noAddresses: 'Le catalogue n’indique aucune URL pour ce flux.',
      realtimeFeeds: 'Flux en temps réel associés à ces horaires',
      scheduleFeeds: 'Horaires associés à ce flux en temps réel',
      timetablePage: 'Horaires sur globe.gtfs.zone',
      timetableFiles: 'Fichiers d’horaires (index.json)',
      lineFile: 'Tracés des lignes (GeoJSON, gzip)',
      archiveDays: 'Jours enregistrés : {count} (du {from} au {to})',
      archiveLatest:
        'Les {shown} derniers, avec un lien vers leur paquet de données :',
      browse: {
        listFailed:
          'La liste n’a pas pu être chargée depuis {url}. Rechargez la page pour réessayer.',
        date: 'Date',
        feed: 'Flux',
        allFeeds: 'Tous les flux',
        noFeed:
          'Aucun flux enregistré ne s’appelle {feed} ; ils sont donc tous affichés.',
        daysShown: 'Jours : {count}',
        snapshotsShown: 'Instantanés : {count}',
        files: 'Fichiers',
        rows: 'Lignes : {count}',
        gtfs: 'Horaires GTFS de ce jour',
        packageFailed:
          'Pas de lien vers les horaires GTFS : {url} n’a pas pu être lu. Fermez puis rouvrez ce jour pour réessayer.',
        noGtfs:
          'datapackage.json n’indique aucun fichier d’horaires GTFS pour ce jour.',
        variantsHeading: 'Prévisions recalculées',
        variantsBody:
          'Ce que d’autres méthodes de prévision auraient annoncé ce jour-là, calculé après coup à partir de l’enregistrement. Les colonnes sont celles de stop_time_predictions.csv ; les tailles sont celles des fichiers compressés.',
        saving: 'Téléchargement en cours',
        saved: 'Téléchargé',
        saveFailed:
          'Échec du téléchargement : {host} n’a pas envoyé le fichier. Réessayez ou ouvrez le lien dans un nouvel onglet.',
      },
      archiveAll: 'Tous les jours enregistrés, à télécharger',
      recordedTable: 'Jours enregistrés',
      day: 'Jour de service',
      predictions: 'Prévisions',
      coverage: 'Enregistré',
      crimesCount: 'Contrôles non réussis : {count}',
      crimesPage: 'Dossier du flux sur crimes.gtfs.zone',
      crimesFailed:
        'Les contrôles n’ont pas pu être lus sur {host}. Ce site contient peut-être un dossier sur ce flux.',
      absent: 'Non disponible pour ce flux : {datasets}.',
      sourcesHeading: 'Sources de cette page',
      sourcesBody:
        'Votre navigateur a composé cette page à partir de ces fichiers :',
      sources: {
        catalog: 'nom, licence, URL',
        slugs: 'page des horaires',
        archive: 'jours enregistrés',
        crimes: 'contrôles non réussis',
      },
      sourceStates: {
        loading: 'chargement',
        ok: 'lu',
        missing: 'absent (404)',
        failed: 'non lisible depuis cette page',
      },
      sourcesFormat:
        'Chacun fait partie d’un jeu de données décrit par un fichier datapackage.json.',
      formatLink: 'Comment les jeux de données sont décrits',
    },
  },
  feeds: {
    editorDestination: 'ouvrir dans l’éditeur',
    visualizerDestination: 'ouvrir dans le visualiseur',
  },
  gtfs: {
    heading: 'Qu’est-ce que GTFS ?',
    body: 'La General Transit Feed Specification est un standard ouvert, porté par sa communauté, pour l’information voyageurs. Plus de 10 000 réseaux dans plus de 100 pays publient du GTFS, et toutes les grandes applications de calcul d’itinéraire le lisent.',
    schedule:
      'GTFS Schedule décrit le service prévu : lignes, arrêts, horaires, tarifs et cheminements en gare.',
    realtime:
      'GTFS Realtime couvre ce qui change dans la journée : positions des véhicules, mises à jour de trajets et alertes de service.',
    scheduleReference: 'Référence Schedule',
    realtimeReference: 'Référence Realtime',
    tides:
      'TIDES, la Transit ITS Data Exchange Specification, est un standard ouvert pour les données d’exploitation historiques : ce qui a réellement circulé, dont les positions des véhicules, les passages aux arrêts, les comptages de voyageurs et les transactions billettiques. TIDES ne fait pas partie de GTFS, mais le complète bien.',
    tidesReference: 'Spécification TIDES',
    learnMore: 'En savoir plus sur gtfs.org',
  },
  openSource: {
    heading: 'Logiciel libre',
    body: 'Chaque outil est sous licence AGPL-3.0-or-later et développé ouvertement sur GitHub. Hébergez-les vous-même, signalez un bug ou proposez une pull request.',
    source: 'Parcourir le code',
    newIssue: 'Signaler un bug',
  },
  contact: {
    heading: 'Contact',
    body: 'Vous exploitez un réseau et voulez que vos voyageurs voient vos données ? Écrivez-nous.',
  },
  footer: {
    source: 'Code source',
  },
};
