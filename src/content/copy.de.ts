// The German catalog (Germany). Typed against copy.ts, so a missing or extra
// key fails the build. copy.de-ch.ts derives the Swiss page from it.

import type { Copy } from './copy';

export const copy: Copy = {
  meta: {
    title: 'gtfs.zone: freie, kostenlose Werkzeuge für GTFS und GTFS Realtime',
    description:
      'Freie und kostenlose Werkzeuge zum Bearbeiten, Prüfen, Vergleichen und Veröffentlichen von GTFS-Schedule- und GTFS-Realtime-Feeds.',
    requiresJs: 'Benötigt JavaScript und WebGL',
  },
  controls: {
    theme: 'Zwischen hell und dunkel wechseln',
    language: 'Sprache',
    github: 'Quellcode auf GitHub',
  },
  nav: {
    tools: 'Werkzeuge',
    data: 'Daten ansehen',
    gtfs: 'GTFS',
    openSource: 'Open Source',
    contact: 'Kontakt',
  },
  hero: {
    heading: 'Open-Source-Werkzeuge für Verkehrsdaten.',
    body: 'GTFS-Schedule- und GTFS-Realtime-Feeds bearbeiten, prüfen, vergleichen und veröffentlichen. Kostenlos, im Browser, ohne Konto.',
    editor: 'Editor öffnen',
    source: 'Auf GitHub ansehen',
  },
  tools: {
    heading: 'Werkzeuge',
    open: '{host} öffnen',
    shotAlt: 'Bildschirmfoto: {name}',
    feedsLabel: 'Mit einem echten Feed ausprobieren:',
    // Tooltip on a Beta badge.
    betaHint: 'Öffentlich, aber noch nicht fertig. Mit Ecken und Kanten.',
    beta: 'Beta',
    edit: {
      name: 'GTFS-Editor',
      body: 'Einen GTFS-Schedule-Feed auf einer Karte laden, prüfen, bearbeiten, validieren und exportieren. Läuft im Browser: Nichts wird hochgeladen, und Feeds jeder Größe laufen flüssig.',
    },
    'viz-rt': {
      name: 'GTFS-Realtime-Visualisierung',
      body: 'Fahrzeugpositionen, Fahrtaktualisierungen und Störungsmeldungen aus jedem GTFS-Realtime-Feed auf einer Live-Karte, abgeglichen mit dem Fahrplan, dem sie folgen.',
    },
    diff: {
      name: 'GTFS-Vergleich',
      body: 'Zwei Versionen eines GTFS-Feeds vergleichen und die Unterschiede auf der Karte sehen.',
    },
    sites: {
      name: 'Fahrplan-Websites',
      body: 'Alle öffentlichen GTFS-Feeds in einem Katalog, mit einer einfachen Fahrplan-Website für jeden, damit Fahrgäste einheitlich sehen, welche Daten jeder Feed genau enthält.',
    },
    'accuracy-rt': {
      name: 'Echtzeit-Genauigkeit',
      body: 'Messen, wie genau die Haltestellenprognosen eines GTFS-Realtime-Feeds sind, anhand eines TIDES-Datenpakets.',
    },
    'manage-rt': {
      name: 'Echtzeit-Verwaltung',
      body: 'Einen eigenen GTFS-Realtime-Feed betreiben: Tracker, Fahrzeugpositionen, Fahrtaktualisierungen und Störungsmeldungen. Konto nötig.',
    },
    stations: {
      name: 'Stationen',
      body: 'Ein Blick in Stationen weltweit: Eingänge, Bahnsteige, Ebenen und die Wege dazwischen, aus GTFS-Feeds und OpenStreetMap.',
    },
  },
  data: {
    heading: 'Daten ansehen',
    download: 'feeds.json herunterladen',
    // After the download button; {size} is the file size, e.g. 10 MB.
    downloadSize: '({size})',
    catalogs: 'Erstellt aus diesen öffentlichen Feed-Katalogen:',
    // The NTD's GTFS weblinks dataset.
    ntd: 'National Transit Database (FTA, USA)',
    open: 'globe.gtfs.zone öffnen',
    sources: 'Wie die Kataloge zusammengeführt werden',
  },
  feeds: {
    editorDestination: 'im Editor öffnen',
    visualizerDestination: 'in der Visualisierung öffnen',
  },
  gtfs: {
    heading: 'Was ist GTFS?',
    body: 'Die General Transit Feed Specification ist ein offener, von der Community getragener Standard für Fahrgastinformationen. Über 10.000 Verkehrsunternehmen in mehr als 100 Ländern veröffentlichen GTFS, und jede große Routenplaner-App liest es.',
    schedule:
      'GTFS Schedule beschreibt das geplante Angebot: Linien, Haltestellen, Fahrpläne, Tarife und Wege in Bahnhöfen.',
    realtime:
      'GTFS Realtime deckt ab, was sich im Lauf des Tages ändert: Fahrzeugpositionen, Fahrtaktualisierungen und Störungsmeldungen.',
    scheduleReference: 'Schedule-Referenz',
    realtimeReference: 'Realtime-Referenz',
    tides:
      'TIDES, die Transit ITS Data Exchange Specification, ist ein offener Standard für historische Betriebsdaten: was tatsächlich gefahren ist, darunter Fahrzeugpositionen, Haltestellenhalte, Fahrgastzählungen und Ticketverkäufe. TIDES ist kein Teil von GTFS, ergänzt es aber gut.',
    tidesReference: 'TIDES-Spezifikation',
    learnMore: 'Mehr auf gtfs.org',
  },
  openSource: {
    heading: 'Open Source',
    body: 'Jedes Werkzeug steht unter der AGPL-3.0-or-later und wird offen auf GitHub entwickelt. Selbst betreiben, einen Fehler melden oder einen Pull Request schicken.',
    source: 'Code ansehen',
    newIssue: 'Fehler melden',
  },
  contact: {
    heading: 'Kontakt',
    body: 'Sie betreiben öffentlichen Verkehr und möchten, dass Ihre Fahrgäste Ihre Daten sehen? Schreiben Sie uns.',
  },
  footer: {
    source: 'Quellcode',
  },
};
