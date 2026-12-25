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
    datasets: 'Alle Datensätze',
  },
  dataPages: {
    nav: 'Daten',
    title: 'Verkehrsdaten - gtfs.zone',
    description:
      'Öffentliche Datensätze von gtfs.zone: Katalog der GTFS-Feeds, Fahrpläne, Linienverläufe, aufgezeichnetes GTFS Realtime und Feed-Prüfungen.',
    heading: 'Daten',
    intro:
      'Die Datensätze hinter den Werkzeugen von gtfs.zone. Sie sind öffentlich und brauchen kein Konto. Jeder liegt auf seinem eigenen Host; diese Seite verlinkt sie nur.',
    searchHeading: 'Feed suchen',
    searchLabel: 'Name, Betreiber, Ort oder Feed-ID',
    noscript: 'Die Feed-Suche benötigt JavaScript.',
    datasetsHeading: 'Datensätze',
    open: 'Dateien und Details',
    breadcrumb: 'Navigationspfad',
    whatHeading: 'Inhalt',
    howHeading: 'Entstehung',
    freshHeading: 'Aktualität',
    filesHeading: 'Dateien',
    useHeading: 'Verwendung',
    exampleHeading: 'Beispiel in JavaScript',
    creditHeading: 'Quellenangabe und Bedingungen',
    sourceHeading: 'Quellcode',
    termsHeading: 'Bedingungen',
    terms:
      'Jeder Feed gehört seinem Herausgeber und behält seine eigenen Lizenzbedingungen. Prüfen Sie diese, bevor Sie die Daten weiterverwenden. Die hier gezeigten Lizenzangaben stammen aus den Quellkatalogen und können falsch oder unvollständig sein.',
    feedCrumb: 'Feed',
    feedTitle: 'Feed - gtfs.zone',
    feedDescription:
      'Adressen, Lizenz, Fahrpläne, aufgezeichnete Echtzeitdaten und Prüfungen eines GTFS-Feeds.',
    datasets: {
      'feed-catalog': {
        title: 'Feed-Katalog',
        summary:
          'Die öffentlichen GTFS- und GTFS-Realtime-Feeds aus vier Katalogen, mit ihren Adressen, ihrem Ort und ihrer Erreichbarkeit.',
        what: 'Ein Eintrag pro Feed: Name, Betreiber und Ort, Adressen für Download und Echtzeit, der Zustand jeder Adresse, die Größe des Fahrplans und die Lizenz laut den Quellkatalogen. feeds.json enthält alles; search.json ist eine kleinere Datei für Suchfelder.',
        how: 'Vier öffentliche Kataloge werden gelesen, und Einträge zum selben Feed werden zusammengeführt. Jeder Fahrplan wird heruntergeladen, wenn er sich geändert hat, und jede Echtzeit-Adresse wird geprüft.',
        fresh:
          'Wird einmal täglich neu erstellt. Der Zustand eines Feeds ist das Ergebnis der Prüfung dieses Tages.',
        use: 'feeds.json enthält die ganze Liste. manifest.json nennt den Hash jeder Datei; so lässt sich vor einem erneuten Download erkennen, ob sich etwas geändert hat. Diese Werkzeuge lesen den Katalog:',
        credit: 'Erstellt aus diesen Quellen:',
      },
      timetables: {
        title: 'Fahrpläne',
        summary:
          'Linien, Haltestellen und Zeiten jedes Feeds als JSON, die Daten hinter den Seiten auf globe.gtfs.zone.',
        what: 'Ein Ordner pro Feed, benannt nach seinem Kurznamen (Slug); slugs.json nennt den Slug zu jeder Feed-ID. Die index.json in einem Ordner listet seine Dateien: eine pro Linie mit Haltestellen und Zeiten, eine Karte und die Tarife, falls der Feed welche hat. Das v1 in der Adresse ist die Version des Formats.',
        how: 'Jeder Fahrplan aus dem Feed-Katalog, der sich herunterladen lässt, wird gelesen und nach Linie, Richtung und Betriebstag ausgegeben.',
        fresh:
          'Wird nach jedem täglichen Lauf des Feed-Katalogs geprüft. Ein Feed wird neu erstellt, wenn sich sein Fahrplan ändert.',
        use: 'Suchen Sie den Slug eines Feeds und lesen Sie dann die index.json in seinem Ordner. Dieses Werkzeug zeigt die Fahrpläne als Seiten:',
        credit: 'Die Feeds wurden über diese Kataloge gefunden:',
      },
      'route-lines': {
        title: 'Linienverläufe',
        summary:
          'Der Verlauf jeder Linie auf der Karte, als eine Datei pro Feed und als Kartenkacheln.',
        what: 'Eine gzip-Datei pro Feed mit einem GeoJSON-Verlauf pro Zeile. Jeder nennt die Feed-ID (f), die Linienfarbe (c) und den letzten Betriebstag (z). Dieselben Verläufe stehen in einer einzigen PMTiles-Datei, um alle auf einmal zu zeichnen; globe.json nennt die aktuelle Datei, relativ zur eigenen Adresse.',
        how: 'Die Verläufe stammen aus shapes.txt. Hat ein Feed keine Verläufe, werden seine Haltestellen mit geraden Linien verbunden.',
        fresh:
          'Wird zusammen mit den Fahrplänen jedes Feeds erstellt. Die Kartenkacheln entstehen, wenn alle Feeds fertig sind.',
        use: 'Die Datei eines Feeds trägt seinen Slug; slugs.json auf demselben Host nennt den Slug zu jeder Feed-ID. Dieses Werkzeug zeichnet die Verläufe auf einen Globus:',
        credit: 'Die Feeds wurden über diese Kataloge gefunden:',
      },
      'rt-archive': {
        title: 'Aufgezeichnete Echtzeitdaten',
        summary:
          'Aufgezeichnetes GTFS Realtime einiger Feeds, als ein TIDES-Datenpaket pro Feed und Betriebstag.',
        what: 'Jedes Paket enthält die gefahrenen Fahrten, die Halte an jeder Haltestelle, die Fahrzeugpositionen und die Haltestellenprognosen des Feeds. index.json listet die Tage jedes Feeds, mit der Zahl der Fahrten und Prognosen und dem aufgezeichneten Anteil des Tages.',
        how: 'Die Feeds werden den ganzen Tag gelesen, und jede Antwort wird aufbewahrt. Einmal täglich werden die Antworten in Tabellen umgewandelt. Die tatsächlichen Haltezeiten sind aus Fahrzeugpositionen berechnet, nicht vom Betreiber gemeldet; die Spalte actual_source nennt die interpolierten.',
        fresh:
          'Wird täglich um 16:00 UTC erstellt. Der neueste Betriebstag liegt je nach Feed einen oder mehrere Tage zurück.',
        use: 'index.json nennt die Feeds und Tage, die datapackage.json eines Tages seine Tabellen. Dieses Werkzeug vergleicht die Prognosen mit den tatsächlichen Zeiten:',
        credit:
          'Die Echtzeit-Feeds gehören den Betreibern, die sie veröffentlichen. gtfs.zone hat sie aufgezeichnet.',
      },
      'feed-crimes': {
        title: 'Feed-Verbrechen',
        summary:
          'Die Feeds, die unsere Prüfungen auf häufige Fehler in GTFS-Daten nicht bestehen.',
        what: 'crimes.json listet jede Prüfung mit der Zahl der geprüften Feeds, die durchgefallenen Feeds mit den Belegen und die Feeds, die seither korrigiert wurden. Die Prüfungen sind Meinungen; crimes.gtfs.zone erklärt jede einzelne.',
        how: 'Datei, Tabellen und Download-Antwort jedes Feeds aus dem Katalog werden mit jeder Prüfung getestet.',
        fresh:
          'Wird nach jedem täglichen Lauf des Feed-Katalogs erstellt. Ein Feed wird neu geprüft, wenn sich seine Datei ändert.',
        use: 'Jede Verurteilung nennt ihre Prüfung (crime) und ihren Feed (feedId). Dieses Werkzeug zeigt die Ergebnisse:',
        credit: 'Die Feeds wurden über diese Kataloge gefunden:',
      },
    },
    client: {
      updated: 'Zuletzt aktualisiert: {time}',
      updatedLoading: 'Zuletzt aktualisiert: wird geladen',
      updatedMissing: 'Zuletzt aktualisiert: derzeit nicht verfügbar',
      descriptorFailed:
        'Dateigrößen und Aktualisierungsdatum konnten nicht von {host} gelesen werden.',
      file: 'Datei',
      type: 'Typ',
      size: 'Größe',
      license: 'Lizenz: {license}',
      searchLoading: 'Die Feed-Liste wird geladen',
      searchFailed:
        'Die Feed-Liste konnte nicht geladen werden. Tippen Sie erneut, um es noch einmal zu versuchen.',
      searchNone: 'Kein Feed gefunden.',
      searchCount: 'Treffer: {count}',
      searchCapped: 'Treffer: {count}, die ersten {shown} werden angezeigt',
      loading: 'Wird geladen',
      failed: 'Dieser Teil konnte nicht von {host} geladen werden.',
      aboutDataset: 'Über diesen Datensatz',
      noIdHeading: 'Kein Feed gewählt',
      noId: 'Suchen Sie unten einen nach Namen.',
      unknownHeading: 'Unbekannter Feed',
      unknown:
        'Der Katalog enthält keinen Feed mit der ID {id}. Suchen Sie unten einen nach Namen.',
      catalogFailed:
        'Der Feed-Katalog konnte nicht von {host} geladen werden; Name und Adressen dieses Feeds fehlen deshalb. Laden Sie die Seite neu, um es noch einmal zu versuchen.',
      moved:
        'Die ID {id} wurde beim Zusammenführen von Katalogeinträgen ersetzt. Dies ist der Feed, zu dem sie jetzt gehört.',
      states: {
        up: 'Erreichbar',
        partial: 'Teilweise',
        down: 'Ausgefallen',
        unknown: 'Nicht zugänglich',
      },
      since: 'seit {date}',
      roles: {
        scheduled: 'Fahrplan',
        vehicles: 'Fahrzeugpositionen',
        trip_updates: 'Fahrtaktualisierungen',
        alerts: 'Betriebsmeldungen',
        realtime: 'Echtzeit (Typ nicht angegeben)',
      },
      needsKey: 'benötigt einen API-Schlüssel',
      openGlobe: 'Fahrpläne',
      openEditor: 'Im Editor öffnen',
      openViewer: 'In der Visualisierung öffnen',
      openAccuracy: 'Echtzeit-Genauigkeit',
      openCrimes: 'Feed-Verbrechen',
      detailsHeading: 'Über den Feed',
      feedId: 'Feed-ID',
      operators: 'Betreiber',
      place: 'Ort',
      state: 'Zustand',
      modified: 'Fahrplan geändert',
      serviceDates: 'Betriebstage',
      range: '{from} bis {to}',
      routes: 'Linien',
      stops: 'Haltestellen',
      trips: 'Fahrten',
      licenses: 'Lizenz',
      licenseUnknown: 'Unbekannt: Die Kataloge nennen keine',
      noRedistribution:
        'Laut den Katalogen darf dieser Feed nicht weiterverbreitet werden.',
      creditText: 'Vorgeschriebene Quellenangabe',
      listedIn: 'Verzeichnet in',
      addressesHeading: 'Adressen',
      noAddresses: 'Der Katalog enthält keine Adresse für diesen Feed.',
      realtimeFeeds: 'Echtzeit-Feeds zu diesem Fahrplan',
      scheduleFeeds: 'Fahrpläne zu diesem Echtzeit-Feed',
      timetablePage: 'Fahrpläne auf globe.gtfs.zone',
      timetableFiles: 'Fahrplandateien (index.json)',
      lineFile: 'Linienverläufe (GeoJSON, gzip)',
      archiveDays: 'Aufgezeichnete Tage: {count} ({from} bis {to})',
      archiveLatest: 'Die letzten {shown}, jeweils mit Link zum Datenpaket:',
      recordedTable: 'Aufgezeichnete Tage',
      day: 'Betriebstag',
      predictions: 'Prognosen',
      coverage: 'Aufgezeichnet',
      crimesCount: 'Nicht bestandene Prüfungen: {count}',
      crimesPage: 'Akte auf crimes.gtfs.zone',
      crimesFailed:
        'Die Prüfungen konnten nicht von {host} gelesen werden. Die Akte dort enthält diesen Feed vielleicht.',
      absent: 'Für diesen Feed nicht vorhanden: {datasets}.',
    },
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
