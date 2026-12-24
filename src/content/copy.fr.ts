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
