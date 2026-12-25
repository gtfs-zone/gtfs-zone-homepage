// The French catalog (France). Typed against copy.ts, so a missing or extra
// key fails the build. French typography: a non-breaking space (U+00A0)
// before `:`, `;`, `?` and `!`; copy.fr-ca.ts drops it where Quebec does.

import type { Copy } from './copy';

export const copy: Copy = {
  meta: {
    title: 'gtfs.zone : outils GTFS et GTFS Realtime libres et gratuits',
    description:
      'Des outils libres et gratuits pour modifier, inspecter, comparer et publier des flux GTFS Schedule et GTFS Realtime.',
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
    heading: 'Des outils libres pour les données de transport.',
    body: 'Modifiez, inspectez, comparez et publiez des flux GTFS Schedule et GTFS Realtime. Gratuit, dans le navigateur, sans compte.',
    editor: 'Ouvrir l’éditeur',
    source: 'Voir sur GitHub',
  },
  tools: {
    heading: 'Outils',
    open: 'Ouvrir {host}',
    shotAlt: 'Capture d’écran : {name}',
    feedsLabel: 'Essayez avec un vrai flux :',
    // Tooltip on a Beta badge.
    betaHint: 'Publics, mais pas terminés. Attendez-vous à quelques aspérités.',
    beta: 'Bêta',
    edit: {
      name: 'Éditeur GTFS',
      body: 'Chargez, inspectez, modifiez, validez et exportez un flux GTFS Schedule sur une carte. Tout se passe dans le navigateur : rien n’est envoyé, et il gère sans peine des flux de toute taille.',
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
      body: 'Mesurez la précision des prévisions d’arrêt GTFS Realtime à partir d’un paquet de données TIDES.',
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
      'Les jeux de données derrière les outils gtfs.zone. Ils sont publics et ne demandent pas de compte. Chacun est publié sur son propre hôte ; cette page ne fait que les relier.',
    searchHeading: 'Trouver un flux',
    searchLabel: 'Nom du flux, exploitant, lieu ou identifiant',
    noscript: 'La recherche d’un flux nécessite JavaScript.',
    datasetsHeading: 'Jeux de données',
    open: 'Fichiers et détails',
    breadcrumb: 'Fil d’Ariane',
    whatHeading: 'Contenu',
    howHeading: 'Fabrication',
    freshHeading: 'Fraîcheur',
    filesHeading: 'Fichiers',
    useHeading: 'Utilisation',
    exampleHeading: 'Exemple en JavaScript',
    creditHeading: 'Attribution et conditions',
    sourceHeading: 'Code source',
    termsHeading: 'Conditions',
    terms:
      'Chaque flux appartient à son éditeur et garde ses propres conditions de licence. Vérifiez-les avant de réutiliser les données. Les informations de licence affichées ici viennent des catalogues sources et peuvent être fausses ou incomplètes.',
    feedCrumb: 'Flux',
    feedTitle: 'Flux - gtfs.zone',
    feedDescription:
      'Adresses, licence, horaires, temps réel enregistré et contrôles d’un flux GTFS.',
    datasets: {
      'feed-catalog': {
        title: 'Catalogue des flux',
        summary:
          'Les flux GTFS et GTFS Realtime publics recensés par quatre catalogues, avec leurs adresses, leur lieu et leur disponibilité.',
        what: 'Une entrée par flux : son nom, ses exploitants et son lieu, ses adresses de téléchargement et de temps réel, l’état de chaque adresse, la taille de ses horaires et la licence notée par les catalogues sources. feeds.json contient tout ; search.json est un fichier plus petit pour les champs de recherche.',
        how: 'Quatre catalogues publics sont lus et les entrées d’un même flux sont fusionnées. Chaque fichier d’horaires est téléchargé s’il a changé, et chaque adresse de temps réel est vérifiée.',
        fresh:
          'Refait une fois par jour. L’état d’un flux est le résultat de la vérification du jour.',
        use: 'Lisez feeds.json pour la liste complète. manifest.json donne l’empreinte de chaque fichier, pour savoir si quelque chose a changé avant de télécharger à nouveau. Ces outils lisent le catalogue :',
        credit: 'Construit à partir de ces sources :',
      },
      timetables: {
        title: 'Horaires',
        summary:
          'Les lignes, arrêts et horaires de chaque flux en JSON, les données derrière les pages de globe.gtfs.zone.',
        what: 'Un dossier par flux, nommé d’après son nom court (slug) ; slugs.json donne le slug de chaque identifiant de flux. Le fichier index.json d’un dossier liste ses fichiers : un par ligne avec ses arrêts et ses horaires, une carte, et les tarifs si le flux en a. Le v1 de l’adresse est la version du format.',
        how: 'Chaque fichier d’horaires du catalogue qui peut être téléchargé est lu et écrit par ligne, direction et jour de service.',
        fresh:
          'Vérifié après chaque passage quotidien du catalogue des flux. Un flux est refait quand ses horaires changent.',
        use: 'Cherchez le slug d’un flux, puis lisez le fichier index.json de son dossier. Cet outil montre les horaires sous forme de pages :',
        credit: 'Les flux ont été trouvés grâce à ces catalogues :',
      },
      'route-lines': {
        title: 'Tracés des lignes',
        summary:
          'Le tracé de chaque ligne sur une carte, en un fichier par flux et en tuiles de carte.',
        what: 'Un fichier gzip par flux, avec un tracé GeoJSON par rangée. Chacun porte l’identifiant du flux (f), la couleur de la ligne (c) et la dernière date de service (z). Les mêmes tracés sont dans un seul fichier PMTiles pour les dessiner tous à la fois ; globe.json nomme le fichier actuel, relativement à sa propre adresse.',
        how: 'Les tracés viennent de shapes.txt. Quand un flux n’a pas de tracés, ses arrêts sont reliés par des lignes droites.',
        fresh:
          'Fait avec les horaires de chaque flux. Les tuiles de carte sont faites une fois tous les flux terminés.',
        use: 'Le fichier d’un flux porte son slug ; slugs.json, sur le même hôte, donne le slug de chaque identifiant de flux. Cet outil dessine les tracés sur un globe :',
        credit: 'Les flux ont été trouvés grâce à ces catalogues :',
      },
      'rt-archive': {
        title: 'Temps réel enregistré',
        summary:
          'Le GTFS Realtime enregistré de quelques flux, en un paquet de données TIDES par flux et par jour de service.',
        what: 'Chaque paquet contient les courses effectuées, les passages à chaque arrêt, les positions des véhicules et les prévisions de passage données par le flux. index.json liste les jours de chaque flux, avec le nombre de courses et de prévisions et la part de la journée enregistrée.',
        how: 'Les flux sont lus toute la journée et chaque réponse est conservée. Une fois par jour, les réponses sont transformées en tables. Les heures de passage réelles sont calculées à partir des positions des véhicules, et non communiquées par l’exploitant ; la colonne actual_source indique lesquelles sont interpolées.',
        fresh:
          'Fait chaque jour à 16 h 00 UTC. Le jour de service le plus récent date d’un jour ou plus, selon le flux.',
        use: 'Lisez index.json pour les flux et les jours, puis le fichier datapackage.json d’un jour pour ses tables. Cet outil compare les prévisions aux heures réelles :',
        credit:
          'Les flux temps réel appartiennent aux exploitants qui les publient. gtfs.zone les a enregistrés.',
      },
      'feed-crimes': {
        title: 'Crimes des flux',
        summary:
          'Les flux qui échouent à nos contrôles des erreurs courantes dans les données GTFS.',
        what: 'crimes.json liste chaque contrôle avec le nombre de flux jugés, les flux qui y échouent avec les preuves, et les flux corrigés depuis. Les contrôles sont des opinions, et crimes.gtfs.zone explique chacun d’eux.',
        how: 'Le fichier, les tables et la réponse au téléchargement de chaque flux du catalogue sont soumis à chaque contrôle.',
        fresh:
          'Fait après chaque passage quotidien du catalogue des flux. Un flux est jugé à nouveau quand son fichier change.',
        use: 'Chaque condamnation nomme son contrôle (crime) et son flux (feedId). Cet outil montre les résultats :',
        credit: 'Les flux ont été trouvés grâce à ces catalogues :',
      },
    },
    client: {
      updated: 'Dernière mise à jour : {time}',
      updatedLoading: 'Dernière mise à jour : chargement',
      updatedMissing: 'Dernière mise à jour : non disponible pour le moment',
      descriptorFailed:
        'La taille des fichiers et la date de mise à jour n’ont pas pu être lues sur {host}.',
      file: 'Fichier',
      type: 'Type',
      size: 'Taille',
      license: 'Licence : {license}',
      searchLoading: 'Chargement de la liste des flux',
      searchFailed:
        'La liste des flux n’a pas pu être chargée. Tapez à nouveau pour réessayer.',
      searchNone: 'Aucun flux ne correspond.',
      searchCount: 'Résultats : {count}',
      searchCapped: 'Résultats : {count}, dont les {shown} premiers affichés',
      loading: 'Chargement',
      failed: 'Cette partie n’a pas pu être chargée depuis {host}.',
      aboutDataset: 'À propos de ce jeu de données',
      noIdHeading: 'Aucun flux choisi',
      noId: 'Trouvez-en un par son nom ci-dessous.',
      unknownHeading: 'Flux inconnu',
      unknown:
        'Le catalogue n’a pas de flux avec l’identifiant {id}. Trouvez-en un par son nom ci-dessous.',
      catalogFailed:
        'Le catalogue des flux n’a pas pu être chargé depuis {host} : le nom et les adresses de ce flux manquent. Rechargez la page pour réessayer.',
      moved:
        'L’identifiant {id} a été remplacé lors de la fusion d’entrées du catalogue. Voici le flux auquel il correspond maintenant.',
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
      needsKey: 'nécessite une clé d’API',
      openGlobe: 'Horaires',
      openEditor: 'Ouvrir dans l’éditeur',
      openViewer: 'Ouvrir dans le visualiseur',
      openAccuracy: 'Précision du temps réel',
      openCrimes: 'Crimes du flux',
      detailsHeading: 'À propos du flux',
      feedId: 'Identifiant',
      operators: 'Exploitants',
      place: 'Lieu',
      state: 'État',
      modified: 'Horaires modifiés',
      serviceDates: 'Dates de service',
      range: 'du {from} au {to}',
      routes: 'Lignes',
      stops: 'Arrêts',
      trips: 'Courses',
      licenses: 'Licence',
      licenseUnknown: 'Inconnue : les catalogues n’en notent aucune',
      noRedistribution:
        'Selon les catalogues, ce flux ne peut pas être redistribué.',
      creditText: 'Attribution requise',
      listedIn: 'Recensé dans',
      addressesHeading: 'Adresses',
      noAddresses: 'Le catalogue n’a pas d’adresse pour ce flux.',
      realtimeFeeds: 'Flux temps réel pour ces horaires',
      scheduleFeeds: 'Horaires de ce flux temps réel',
      timetablePage: 'Horaires sur globe.gtfs.zone',
      timetableFiles: 'Fichiers d’horaires (index.json)',
      lineFile: 'Tracés des lignes (GeoJSON gzip)',
      archiveDays: 'Jours enregistrés : {count} (du {from} au {to})',
      archiveLatest:
        'Les {shown} derniers, avec un lien vers leur paquet de données :',
      recordedTable: 'Jours enregistrés',
      day: 'Jour de service',
      predictions: 'Prévisions',
      coverage: 'Enregistré',
      crimesCount: 'Contrôles échoués : {count}',
      crimesPage: 'Dossier sur crimes.gtfs.zone',
      crimesFailed:
        'Les contrôles n’ont pas pu être lus sur {host}. Le dossier de ce flux y figure peut-être.',
      absent: 'Non disponible pour ce flux : {datasets}.',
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
