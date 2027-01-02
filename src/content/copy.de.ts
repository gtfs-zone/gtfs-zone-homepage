// The German catalog (Germany). Typed against copy.ts, so a missing or extra
// key fails the build. copy.de-ch.ts derives the Swiss page from it.

import type { Copy } from './copy';

export const copy: Copy = {
  meta: {
    title: 'GTFS und GTFS Realtime gratis bearbeiten, ansehen, verwalten',
    description:
      'Haltestellen, Linien, Fahrpläne, Tarife und Stationswege in GTFS bearbeiten, Fahrzeuge und Störungen aus GTFS Realtime live auf der Karte sehen. Open Source.',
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
    heading: 'GTFS und GTFS Realtime gratis bearbeiten, ansehen, verwalten',
    body: 'Auf einer Karte, im Browser. Open Source.',
    editor: 'Editor öffnen',
    viewer: 'Echtzeit-Visualisierung öffnen',
  },
  tools: {
    heading: 'Werkzeuge',
    open: '{host} öffnen',
    shotAlt: 'Bildschirmfoto: {name}',
    shots: {
      route: 'GTFS-Editor: eine Linie auf der Karte und ihre Haltestellen',
      layers:
        'GTFS-Editor: die Ebenen einer Station mit den Wegen auf und zwischen ihnen',
      vehicle:
        'GTFS-Realtime-Visualisierung: ein verspäteter Bus auf der Karte, mit geplanten und erwarteten Zeiten an den nächsten Haltestellen',
      station:
        'Stationen: die Ebenen einer Station mit den Wegen auf und zwischen ihnen',
    },
    feedsLabel: 'Mit einem echten Feed ausprobieren:',
    // Tooltip on a Beta badge.
    betaHint: 'Öffentlich, aber noch nicht fertig. Mit Ecken und Kanten.',
    beta: 'Beta',
    edit: {
      name: 'GTFS-Editor',
      body: 'Haltestellen, Linien, Fahrpläne, Tarife und Stationswege auf einer Karte bearbeiten, dann den Feed validieren und exportieren. Läuft im Browser: Nichts wird hochgeladen.',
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
      body: 'Aufgezeichnete GTFS-Realtime-Haltestellenprognosen mit den Ist-Zeiten vergleichen.',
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
      'Die Datensätze, auf denen die Werkzeuge von gtfs.zone aufbauen. Sie sind öffentlich und ohne Konto zugänglich. Jeder liegt auf einem eigenen Host; diese Seite verweist nur darauf.',
    searchHeading: 'Feed suchen',
    searchLabel: 'Name, Betreiber, Ort oder Feed-ID',
    noscript: 'Die Feed-Suche benötigt JavaScript.',
    datasetsHeading: 'Datensätze',
    listAsJson: 'Diese Liste als JSON:',
    selfDescribed:
      'Jeder Datensatz wird in einer Datei namens datapackage.json beschrieben, nach dem Standard Data Package.',
    formatLink: 'Wie die Datensätze beschrieben sind',
    open: 'Dateien und Details',
    breadcrumb: 'Navigationspfad',
    whatHeading: 'Inhalt',
    browse: {
      'rt-archive': {
        heading: 'Aufgezeichnete Tage',
        body: 'Alle Feeds und Betriebstage, die neuesten zuerst. Öffnen Sie einen Tag, um seine Dateien herunterzuladen.',
      },
      'feed-catalog': {
        heading: 'Tägliche Momentaufnahmen',
        body: 'Jede Momentaufnahme ist die status.json eines Tages: wie jede URL im Katalog geantwortet hat. Der übrige Inhalt von feeds.json ist nicht enthalten; davon wird nur die aktuelle Version veröffentlicht. Sind die Antworten eines Tages dieselben wie in der vorherigen Momentaufnahme, gibt es für ihn keine. Nach 30 Tagen bleibt eine pro Woche erhalten, nach einem Jahr eine pro Monat.',
      },
    },
    browseSource: 'Diese Liste als JSON:',
    olderHeading: 'Ältere Versionen',
    olderNone:
      'Es gibt keine zum Herunterladen. Nur die aktuelle Version wird veröffentlicht, und jede Aktualisierung ersetzt sie.',
    howHeading: 'Entstehung',
    freshHeading: 'Aktualität',
    filesHeading: 'Dateien',
    descriptorHeading: 'Beschreibung als Data Package',
    descriptorBody:
      'Aktualisierungsdatum, Dateiliste und Versionen des Codes stammen aus dieser Datei:',
    useHeading: 'Verwendung',
    exampleHeading: 'Beispiel in JavaScript',
    creditHeading: 'Quellenangaben und Nutzungsbedingungen',
    sourceHeading: 'Quellcode',
    termsHeading: 'Nutzungsbedingungen',
    terms:
      'Jeder Feed gehört seinem Herausgeber und unterliegt dessen Lizenzbedingungen. Prüfen Sie diese, bevor Sie die Daten weiterverwenden. Die hier gezeigten Lizenzangaben stammen aus den Quellkatalogen und können falsch oder unvollständig sein.',
    feedCrumb: 'Feed',
    feedTitle: 'Feed - gtfs.zone',
    feedDescription:
      'URLs, Lizenz, Fahrpläne, aufgezeichnete Echtzeitdaten und Prüfungen eines GTFS-Feeds.',
    datasets: {
      'feed-catalog': {
        title: 'Feed-Katalog',
        summary:
          'Die öffentlichen GTFS- und GTFS-Realtime-Feeds aus vier Katalogen, mit URLs, Ort und Erreichbarkeit.',
        what: 'Ein Eintrag pro Feed: Name, Betreiber und Ort, URLs für Download und Echtzeit, der Zustand jeder URL, die Größe der Fahrplandatei und die Lizenz laut den Quellkatalogen. feeds.json enthält alles; search.json ist eine kleinere Fassung für Suchfelder.',
        how: 'Vier öffentliche Kataloge werden eingelesen und Einträge zum selben Feed zusammengeführt. Jede Fahrplandatei wird heruntergeladen, wenn sie sich geändert hat, und jede Echtzeit-URL wird geprüft.',
        fresh:
          'Wird einmal täglich neu erstellt. Der Zustand eines Feeds ist das Ergebnis der Prüfung vom selben Tag.',
        use: 'feeds.json enthält die vollständige Liste. manifest.json nennt den Hash jeder Datei; so erkennen Sie vor einem erneuten Download, ob sich etwas geändert hat. Diese Werkzeuge lesen den Katalog:',
        credit: 'Erstellt aus diesen Quellen:',
      },
      timetables: {
        title: 'Fahrpläne',
        summary:
          'Linien, Haltestellen und Zeiten jedes Feeds als JSON: die Daten hinter den Seiten auf globe.gtfs.zone.',
        what: 'Ein Ordner pro Feed, benannt nach dessen Kurznamen (Slug); slugs.json ordnet jeder Feed-ID ihren Slug zu. Die index.json im Ordner listet die Dateien auf: eine pro Linie mit Haltestellen und Zeiten, eine Karte und, falls im Feed vorhanden, die Tarife. Das v1 in der URL ist die Version des Formats.',
        how: 'Jede Fahrplandatei aus dem Feed-Katalog, die sich herunterladen lässt, wird eingelesen und nach Linie, Richtung und Betriebstag aufgeteilt.',
        fresh:
          'Wird nach jeder täglichen Aktualisierung des Feed-Katalogs geprüft. Ein Feed wird neu erstellt, wenn sich sein Fahrplan ändert.',
        use: 'Schlagen Sie den Slug eines Feeds nach und lesen Sie dann die index.json in seinem Ordner. Dieses Werkzeug zeigt die Fahrpläne als Webseiten:',
        credit: 'Die Feeds stammen aus diesen Katalogen:',
      },
      'route-lines': {
        title: 'Linienverläufe',
        summary:
          'Der Verlauf jeder Linie auf der Karte, als eine Datei pro Feed und als Kartenkacheln.',
        what: 'Eine gzip-Datei pro Feed mit einem GeoJSON-Objekt pro Zeile. Jedes nennt die Feed-ID (f), die Linienfarbe (c) und den letzten Betriebstag (z). Dieselben Verläufe stehen auch gesammelt in einer PMTiles-Datei, um alle auf einmal darzustellen; globe.json nennt den Pfad der aktuellen Datei, relativ zur eigenen URL.',
        how: 'Die Verläufe stammen aus shapes.txt. Fehlen sie in einem Feed, werden seine Haltestellen durch gerade Linien verbunden.',
        fresh:
          'Werden zusammen mit den Fahrplänen jedes Feeds erstellt. Die Kartenkacheln folgen, sobald alle Feeds verarbeitet sind.',
        use: 'Die Datei eines Feeds trägt dessen Slug; slugs.json auf demselben Host ordnet jeder Feed-ID ihren Slug zu. Dieses Werkzeug zeigt die Verläufe auf einem Globus:',
        credit: 'Die Feeds stammen aus diesen Katalogen:',
      },
      'rt-archive': {
        title: 'Aufgezeichnete Echtzeitdaten',
        summary:
          'Aufgezeichnetes GTFS Realtime einiger Feeds, mit einem TIDES-Datenpaket pro Feed und Betriebstag.',
        what: 'Jedes Paket enthält die durchgeführten Fahrten, die Halte an den Haltestellen, die Fahrzeugpositionen und die vom Feed gemeldeten Haltestellenprognosen. index.json listet die Tage jedes Feeds auf, mit der Zahl der Fahrten und Prognosen und dem aufgezeichneten Anteil des Tages.',
        how: 'Die Feeds werden rund um die Uhr abgefragt, und jede Antwort wird aufbewahrt. Einmal täglich werden die Antworten in Tabellen umgewandelt. Die Ist-Zeiten an den Haltestellen sind aus den Fahrzeugpositionen berechnet, nicht vom Betreiber gemeldet; die Spalte actual_source zeigt, welche davon interpoliert sind.',
        fresh:
          'Wird täglich um 16:00 Uhr UTC erstellt. Der neueste Betriebstag liegt je nach Feed einen oder mehrere Tage zurück.',
        use: 'index.json nennt die Feeds und Tage, die datapackage.json eines Tages seine Tabellen. Dieses Werkzeug vergleicht die Prognosen mit den Ist-Zeiten:',
        credit:
          'Die Echtzeit-Feeds gehören den Betreibern, die sie veröffentlichen. gtfs.zone hat sie aufgezeichnet.',
      },
      'feed-crimes': {
        title: 'Feed-Sünden',
        summary:
          'Die Feeds, die bei unseren Prüfungen auf verbreitete Fehler und schlechte Praxis durchfallen.',
        what: 'crimes.json listet die Prüfungen mit der Zahl der geprüften Feeds auf, dazu die durchgefallenen Feeds mit Belegen und die Feeds, die seither korrigiert wurden. Die Prüfungen geben unsere Meinung wieder; crimes.gtfs.zone erklärt jede davon auf Englisch.',
        how: 'Bei jedem Feed aus dem Katalog werden die Datei, ihre Tabellen und die Antwort des Servers beim Download allen Prüfungen unterzogen.',
        fresh:
          'Wird nach jeder täglichen Aktualisierung des Feed-Katalogs erstellt. Ein Feed wird erneut geprüft, wenn sich seine Datei ändert.',
        use: 'Jeder Eintrag in convictions nennt die Prüfung (crime) und den Feed (feedId). Dieses Werkzeug zeigt die Ergebnisse:',
        credit: 'Die Feeds stammen aus diesen Katalogen:',
      },
    },
    format: {
      title: 'Wie die Datensätze beschrieben sind',
      intro:
        'Jeder Datensatz von gtfs.zone wird in einer Datei namens datapackage.json beschrieben. Die Dateien folgen dem Standard Data Package, Version 2; jedes Werkzeug, das Data Packages liest, kann sie also lesen.',
      exampleHeading: 'Beispiel',
      exampleBody: 'Die Beschreibung der aufgezeichneten Echtzeitdaten:',
      standardHeading: 'Der Standard',
      standardBody:
        'Data Package ist ein offener Standard und kein eigenes Format von uns. Seine Website erklärt alle Felder auf Englisch:',
      profile: 'Das Profil, ein JSON Schema',
      usageBody:
        'Bei gtfs.zone gibt created an, wann die Daten zuletzt veröffentlicht wurden, in UTC. bytes und hash beziehen sich auf die unkomprimierte Datei. Ein Feld fehlt, wenn sein Wert unbekannt ist.',
      extrasHeading: 'Zusätzliche Felder',
      extrasBody:
        'Für einige Angaben sieht der Standard kein Feld vor. Sie stehen alle in gtfs_zone; andere Werkzeuge ignorieren sie. Im Echtzeitarchiv hat auch das Paket jedes Tages ein gtfs_zone, mit eigenen Feldern.',
      field: 'Feld',
      required: 'Pflicht',
      yes: 'ja',
      no: 'nein',
      meaning: 'Bedeutung',
      fields: {
        index:
          'Die URL der Datei, die den gesamten Inhalt des Datensatzes auflistet.',
        feed_url:
          'Die URL eines Feeds im Datensatz, mit {feedId} anstelle seiner ID.',
        documentation:
          'Die URL der Seite oder des Schemas, das den Inhalt der Dateien erklärt.',
        generators:
          'Der Code, der die Daten erzeugt hat: name, url des Repositorys und, sofern sie lesbar war, version. Der erste veröffentlicht den Datensatz; die übrigen sind Bibliotheken und Werkzeuge, deren Version die Daten beeinflusst.',
      },
      findHeading: 'Alle Datensätze per Code finden',
      findBody:
        'Diese Website listet alle Datensätze in einer eigenen datapackage.json auf, als Data Catalog: Jede Ressource ist ein Datensatz, und ihr path ist die URL der zugehörigen datapackage.json.',
      addHeading: 'Einen Datensatz hinzufügen',
      steps: [
        'Veröffentlichen Sie die Daten in einem eigenen Bucket, lesbar von jedem Ursprung (Access-Control-Allow-Origin: *).',
        'Legen Sie datapackage.json daneben und schreiben Sie sie bei jeder Veröffentlichung zuletzt; so nennt sie nie eine Datei, die noch fehlt. Prüfen Sie sie mit dem offiziellen Profil, das oben verlinkt ist.',
        'Öffnen Sie einen Pull Request im Repository dieser Website: ein Eintrag in src/content/datasets.ts und Texte auf Englisch, Französisch und Deutsch. Die id ist endgültig.',
      ],
      repo: 'Das Repository dieser Website',
    },
    client: {
      updated: 'Zuletzt aktualisiert: {time}',
      updatedLoading: 'Zuletzt aktualisiert: wird geladen',
      updatedMissing: 'Zuletzt aktualisiert: derzeit nicht verfügbar',
      descriptorMissing:
        'Die Beschreibung dieses Datensatzes ist noch nicht verfügbar: Unter dieser Adresse gibt es keine Datei (404). Dateigrößen, Aktualisierungsdatum und Versionen des Codes fehlen, bis sie veröffentlicht ist.',
      descriptorUnread:
        'Diese Seite konnte die Datei nicht lesen; Dateigrößen, Aktualisierungsdatum und Versionen des Codes fehlen deshalb.',
      documentation: 'Format dieser Dateien',
      generators: 'Erstellt mit: {list}',
      packagePending: 'noch nicht verfügbar (404)',
      packageUnread: 'von dieser Seite aus nicht lesbar',
      showJson: 'Inhalt der Datei anzeigen',
      file: 'Datei',
      type: 'Typ',
      size: 'Größe',
      license: 'Lizenz: {license}',
      searchLoading: 'Die Feed-Liste wird geladen',
      searchFailed:
        'Die Feed-Liste konnte nicht geladen werden. Ändern Sie die Eingabe, um es erneut zu versuchen.',
      searchNone: 'Kein Feed gefunden.',
      searchCount: 'Treffer: {count}',
      searchCapped: 'Treffer: {count}, davon die ersten {shown} angezeigt',
      loading: 'Wird geladen',
      failed: 'Dieser Teil konnte nicht von {host} geladen werden.',
      aboutDataset: 'Über diesen Datensatz',
      noIdHeading: 'Kein Feed gewählt',
      noId: 'Suchen Sie unten nach dem Namen eines Feeds.',
      unknownHeading: 'Unbekannter Feed',
      unknown:
        'Der Katalog enthält keinen Feed mit der ID {id}. Suchen Sie unten nach seinem Namen.',
      catalogFailed:
        'Der Feed-Katalog konnte nicht von {host} geladen werden; Name und URLs dieses Feeds fehlen deshalb. Laden Sie die Seite neu, um es erneut zu versuchen.',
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
      needsKey: 'API-Schlüssel nötig',
      openGlobe: 'Fahrpläne',
      openEditor: 'Im Editor öffnen',
      openViewer: 'In der Visualisierung öffnen',
      openAccuracy: 'Echtzeit-Genauigkeit',
      openCrimes: 'Feed-Sünden',
      detailsHeading: 'Über den Feed',
      feedId: 'Feed-ID',
      operators: 'Betreiber',
      place: 'Ort',
      state: 'Zustand',
      modified: 'Fahrplan geändert am',
      serviceDates: 'Gültigkeit',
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
      addressesHeading: 'URLs des Feeds',
      noAddresses: 'Der Katalog enthält keine URL für diesen Feed.',
      realtimeFeeds: 'Echtzeit-Feeds zu diesem Fahrplan',
      scheduleFeeds: 'Fahrpläne zu diesem Echtzeit-Feed',
      timetablePage: 'Fahrpläne auf globe.gtfs.zone',
      timetableFiles: 'Fahrplandateien (index.json)',
      lineFile: 'Linienverläufe (GeoJSON, gzip)',
      archiveDays: 'Aufgezeichnete Tage: {count} ({from} bis {to})',
      archiveLatest: 'Die letzten {shown}, jeweils mit Link zum Datenpaket:',
      browse: {
        listFailed:
          'Die Liste konnte nicht von {url} geladen werden. Laden Sie die Seite neu, um es erneut zu versuchen.',
        date: 'Datum',
        feed: 'Feed',
        allFeeds: 'Alle Feeds',
        noFeed:
          'Es gibt keinen aufgezeichneten Feed namens {feed}; deshalb werden alle gezeigt.',
        daysShown: 'Tage: {count}',
        snapshotsShown: 'Momentaufnahmen: {count}',
        files: 'Dateien',
        rows: 'Zeilen: {count}',
        gtfs: 'GTFS-Fahrplan dieses Tages',
        packageFailed:
          'Der GTFS-Fahrplan kann nicht verlinkt werden, weil {url} nicht gelesen werden konnte. Schließen und öffnen Sie diesen Tag, um es erneut zu versuchen.',
        noGtfs: 'datapackage.json nennt keinen GTFS-Fahrplan für diesen Tag.',
        variantsHeading: 'Nachberechnete Prognosen',
        variantsBody:
          'Was andere Prognosemethoden an diesem Tag gemeldet hätten, nachträglich aus der Aufzeichnung berechnet. Die Spalten sind die von stop_time_predictions.csv; die Größen gelten für die komprimierten Dateien.',
        saving: 'Wird heruntergeladen',
        saved: 'Heruntergeladen',
        saveFailed:
          'Nicht heruntergeladen: {host} hat die Datei nicht gesendet. Versuchen Sie es erneut oder öffnen Sie den Link in einem neuen Tab.',
      },
      archiveAll: 'Alle aufgezeichneten Tage zum Herunterladen',
      recordedTable: 'Aufgezeichnete Tage',
      day: 'Betriebstag',
      predictions: 'Prognosen',
      coverage: 'Aufgezeichnet',
      crimesCount: 'Nicht bestandene Prüfungen: {count}',
      crimesPage: 'Akte des Feeds auf crimes.gtfs.zone',
      crimesFailed:
        'Die Prüfungen konnten nicht von {host} gelesen werden. Möglicherweise gibt es dort eine Akte zu diesem Feed.',
      absent: 'Für diesen Feed nicht vorhanden: {datasets}.',
      sourcesHeading: 'Quellen dieser Seite',
      sourcesBody:
        'Ihr Browser hat diese Seite aus diesen Dateien zusammengesetzt:',
      sources: {
        catalog: 'Name, Lizenz, URLs',
        slugs: 'Fahrplanseite',
        archive: 'aufgezeichnete Tage',
        crimes: 'nicht bestandene Prüfungen',
      },
      sourceStates: {
        loading: 'wird geladen',
        ok: 'gelesen',
        missing: 'nicht vorhanden (404)',
        failed: 'von dieser Seite aus nicht lesbar',
      },
      sourcesFormat:
        'Jede gehört zu einem Datensatz, der in einer datapackage.json beschrieben ist.',
      formatLink: 'Wie die Datensätze beschrieben sind',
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
