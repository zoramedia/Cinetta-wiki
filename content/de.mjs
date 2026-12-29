export default {
  code: "de",
  label: "Deutsch",
  meta: {
    title: "Cinetta — Dein eigenes kleines Kino.",
    description:
      "Cinetta verwandelt deine eigenen Filme in eine schöne, private Streaming-Bibliothek — mit einem KI-Concierge, der immer weiß, was du schauen solltest.",
  },
  nav: { home: "Start", guide: "Schnellstart", github: "GitHub", app: "Cinetta öffnen", wiki: "Cinetta Wiki" },
  badges: ["Selbst gehostet", "Keine Telemetrie", "KI auf dem Gerät", "6 Sprachen"],
  home: {
    eyebrow: "Ein privates Kino für die Filme, die du schon besitzt",
    heroTitle: "Dein eigenes kleines Kino.",
    heroSub:
      "Cinetta macht aus den Filmen, die du schon besitzt, eine wunderschöne private Streaming-Bibliothek, die deine ganze Familie lieben wird — mit einem KI-Concierge, der immer weiß, was du schauen solltest.",
    primaryCta: "Cinetta holen",
    secondaryCta: "Live-Demo öffnen",
    screenshotAlt:
      "Cinetta-Startseite: ein hervorgehobener Film, zuletzt hinzugefügte Titel und ein Entdecken-Regal.",
    problemTitle: "Die Filme hast du längst. Das Anschauen sollte der einfache Teil sein.",
    problemBody:
      "Dateien umbenennen. Cover suchen. Einen Serverstapel betreuen, nur um auf Play zu drücken. Ein Filmabend sollte kein ganzes Wochenende kosten.",
    featuresKicker: "Was anders ist",
    featuresTitle: "Alles, was ein Filmabend braucht. Und nichts darüber hinaus.",
    features: [
      {
        title: "Eine Bibliothek, die sich selbst aufräumt",
        body: "Zeig Cinetta einfach einen Ordner. Es liest chaotische Dateinamen, erkennt Filme und Serien und hängt eine Kino-Posterwand auf — ohne eine einzige Datei umzubenennen oder zu verschieben.",
      },
      {
        title: "Wünsch dir ein Gefühl. Bekomm den Film für heute.",
        body: "Beschreib die Stimmung, die Zeit, die du hast, und wer zuschaut. Cinetta antwortet mit drei überlegten Vorschlägen und einem echten Grund für jeden — und bevorzugt, was du schon besitzt.",
      },
      {
        title: "Ein Kino für die ganze Familie",
        body: "Für alle ein eigenes Profil, ein Kinderprofil, das nur Animation und Familientitel zeigt, persönliche Merklisten und Fortschritt, der genau da weitermacht, wo du aufgehört hast.",
      },
      {
        title: "Privat von Grund auf",
        body: "Ein winziger Container auf deiner eigenen Hardware. Bibliothek, Schlüssel und Verlauf verlassen nie deinen Server. Kein Konto, keine E-Mail, keine Telemetrie.",
      },
    ],
    flowKicker: "Frag Cinetta",
    flowTitle: "Von „Ich weiß nicht“ bis zum Abspielen in drei Momenten.",
    flowSub: "Der KI-Filmlauf, wirklich gemacht: ein Wunsch, drei Gründe, ein Klick.",
    flowScreenshotAlt: "Cinetta-Concierge liefert drei Filme, jeder mit einem Grund.",
    flowSteps: [
      {
        title: "Sag es wie einem Menschen",
        body: "„Etwas Warmes und Lustiges für eine verregnete Nacht, unter zwei Stunden.“ Tippe es ein oder tippe auf einen Vorschlag.",
      },
      {
        title: "Bekomme drei echte Kandidaten",
        body: "Zu jedem Vorschlag gibt es einen kurzen, menschlichen Grund und die Antwort, ob du ihn sofort abspielen kannst.",
      },
      {
        title: "Schau ihn — oder heb ihn auf",
        body: "Was du besitzt, startet sofort. Alles andere landet mit einem Tipp auf der Merkliste.",
      },
    ],
    howKicker: "Schnellstart",
    howTitle: "Filmabend in drei Schritten.",
    howSteps: [
      {
        title: "Ordner einbinden",
        body: "Richte /media auf die Filme und Serien, die du bereits hast. Schreibgeschützt reicht — Cinetta verschiebt oder ändert deine Dateien nie.",
      },
      {
        title: "Cinetta schauen lassen",
        body: "Es scannt automatisch, gleicht ab, was es kennt, und baut die Bibliothek auf, die du siehst. Drück auf Bibliothek scannen, wenn neue Filme dazukommen.",
      },
      {
        title: "Licht aus",
        body: "Frag Cinetta, drück auf Play, füg noch jemanden hinzu. Alles funktioniert auch auf Handy, Tablet und Desktop.",
      },
    ],
    faqTitle: "Gute Fragen, ehrliche Antworten.",
    faqs: [
      {
        q: "Ist Cinetta ein Streamingdienst?",
        a: "Nein. Cinetta ist Software, die du selbst betreibst, um Filme anzuschauen, die du besitzt. Filme oder Quellen sind nicht enthalten.",
      },
      {
        q: "Werden meine Dateien umbenannt oder verschoben?",
        a: "Nie. Cinetta liest deine Ordner und schreibt nur in sein eigenes Datenverzeichnis. Binde deine Bibliothek schreibgeschützt ein.",
      },
      {
        q: "Brauche ich einen KI-Schlüssel?",
        a: "Nein. Der Concierge auf dem Gerät funktioniert offline und ohne Konto. Für reichere, gesprächigere Antworten verbinde in den Einstellungen ein OpenAI-kompatibles oder Anthropic-Modell.",
      },
      {
        q: "Welche Dateien kann ich abspielen?",
        a: "MP4 mit H.264/AAC ist in jedem Browser die sicherste Wahl. Cinetta scannt auch M4V, MKV, WebM, MOV und mehr. Manche Codecs brauchen einen Desktop-Player; Transkodierung steht auf der Roadmap.",
      },
      {
        q: "Ist es kostenlos? Und meine Daten?",
        a: "Cinetta ist Open Source (MIT) und kostenlos selbst zu hosten. Bibliotheksindex, Schlüssel und Verlauf liegen in einer kleinen SQLite-Datei auf deinem Server. Cinetta sendet keine Telemetrie.",
      },
    ],
    finalTitle: "Licht aus. Los geht's.",
    finalBody: "Image ziehen, Bibliothek einbinden — und in ein paar Minuten schaust du schon.",
    finalCta: "Vollständigen Schnellstart lesen",
  },
  guide: {
    eyebrow: "Schnellstart",
    title: "Von null zum Filmabend.",
    lead: "Cinetta ist ein einziger kleiner Container. Du brauchst Docker, einen Ordner voller Filme und fünf Minuten.",
    steps: [
      {
        title: "Compose-Datei speichern",
        body: "Lege diese `docker-compose.yml` neben deine Bibliothek. Ändere den Medienpfad und wähle deinen eigenen Zugangscode.",
        code: [
          "services:",
          "  cinetta:",
          "    image: pengnanke/cinetta:latest",
          "    ports:",
          '      - "3000:3000"',
          "    environment:",
          '      CINETTA_ADMIN_PASSWORD: "choose-a-strong-passcode"',
          "    volumes:",
          "      - cinetta-data:/data",
          "      - /path/to/your/movies:/media:ro",
          "    restart: unless-stopped",
          "",
          "volumes:",
          "  cinetta-data:",
        ].join("\n"),
      },
      {
        title: "Starten und dein Kino öffnen",
        body: "Führe `docker compose up -d` aus und öffne http://localhost:3000. Cinetta scannt /media beim Start und jedes Mal, wenn du auf Bibliothek scannen drückst.\n\nUnordentliche Namen sind kein Problem: Arrival (2016).mp4, Severance.S01E03.1080p.mkv und The Quiet Orbit (2024).webm funktionieren alle.",
      },
      {
        title: "Ein Modell verbinden — nur wenn du willst",
        body: "Der Concierge auf dem Gerät funktioniert sofort: kein Schlüssel, kein Konto. Für reichere Antworten öffne Einstellungen → Cinetta denkt und wähle einen OpenAI-kompatiblen oder Anthropic-Anbieter. Trage Basis-URL, Modell und API-Schlüssel ein.\n\nIst das Modell nicht erreichbar, fällt Cinetta automatisch auf sein lokales Gehirn zurück.",
      },
      {
        title: "Optional: S3-, WebDAV- oder SFTP-Speicher hinzufügen",
        body: "Deine Filme liegen schon auf einem Server oder in der Cloud? Öffne Einstellungen → Remote-Bibliotheken und füge einen S3-kompatiblen Bucket, einen WebDAV-Server oder einen SFTP-Host hinzu. Cinetta scannt ihn in dieselbe Bibliothek und streamt Videos per Range-Request.\n\nFunktioniert mit AWS S3, Cloudflare R2, Backblaze B2, Wasabi, DigitalOcean Spaces, MinIO, Nextcloud, ownCloud, Seafile, Alist, OpenList sowie Seedboxen und NAS per SFTP. Google Drive, Dropbox oder OneDrive kannst du mit `rclone serve webdav` als WebDAV bereitstellen und diese URL eintragen. Zugangsdaten bleiben in der lokalen Datenbank und werden nie von der API zurückgegeben.",
      },
      {
        title: "Filme legal finden und die Bibliothek füllen",
        body: "Jede Titelseite hat einen Wo anschauen-Bereich. Wähle unter Einstellungen → Wo anschauen dein Land für eine regionale JustWatch-Suche; mit einem kostenlosen TMDB-Schlüssel erscheinen die genauen Streaming-, Leih- und Kaufanbieter.\n\nUm deine Sammlung legal zu erweitern, leihe oder kaufe bei Apple TV, Amazon / Prime Video Store, Google TV, Fandango at Home (USA) oder Microsoft Movies & TV; abonniere Netflix, Prime Video, Disney+, Max, Hulu, Apple TV+, Paramount+, Peacock, MUBI oder The Criterion Channel; leih dir Filme mit deinem Bibliotheksausweis über Kanopy oder Hoopla; oder schau kostenlose werbefinanzierte Dienste wie Tubi, Pluto TV und Plex. Gemeinfreie Filme findest du im Internet Archive und in nationalen Archiven. Du kannst auch Discs kaufen oder ausleihen und, wo das lokale Gesetz es erlaubt, eine persönliche Kopie anfertigen, oder bereits eigenen Speicher verbinden.\n\nCinetta stellt keine Filme bereit, hostet, lädt oder indexiert sie nicht und enthält bewusst keine Torrent-, IPTV- oder Piraterie-Indexer. Die Verfügbarkeit variiert je nach Land und ändert sich im Laufe der Zeit.",
      },
    ],
    envTitle: "Umgebungsvariablen",
    envIntro: "Setze sie in der docker-compose.yml oder in deiner Shell.",
    env: [
      { name: "CINETTA_ADMIN_PASSWORD", desc: "Legt den Haushalts-Zugangscode beim ersten Start fest." },
      { name: "CINETTA_MEDIA_PATH", desc: "Host-Ordner, den die mitgelieferte Compose-Datei auf /media einbindet." },
      { name: "CINETTA_PORT", desc: "Host-Port für die App (Standard 3000)." },
      { name: "CINETTA_MEDIA_DIRS", desc: "Ordner im Container, die gescannt werden (Standard /media)." },
      { name: "CINETTA_DATA_DIR", desc: "Speicherort der SQLite-Datenbank von Cinetta (Standard /data)." },
      { name: "CINETTA_WIKI_URL", desc: "Basis-URL dieses Leitfadens, für den Link in den Einstellungen." },
      { name: "CINETTA_LLM_PROVIDER", desc: "local, openai oder anthropic — Standard ist local." },
      { name: "CINETTA_LLM_BASE_URL", desc: "API-Basis-URL für ein Remote-Modell." },
      { name: "CINETTA_LLM_MODEL", desc: "Modell-ID für ein Remote-Modell." },
      { name: "CINETTA_LLM_API_KEY", desc: "Schlüssel für das Remote-Modell. Wird nur auf deinem Server gespeichert." },
      { name: "CINETTA_COOKIE_SECURE", desc: "Auf 1 setzen, wenn Cinetta über HTTPS läuft." },
    ],
    tipsTitle: "Gut zu wissen",
    tips: [
      "Cinetta verändert nie deine Bibliothek. Sichere das Volume `cinetta-data`, um Profile, Merklisten und Fortschritt zu behalten.",
      "MP4 mit H.264/AAC ist in Browsern am zuverlässigsten. MKV, HEVC und manche Tonspuren hängen von den Codecs deines Browsers ab.",
      "Wenn du Cinetta außerhalb deines Heimnetzes öffnest, stell es hinter HTTPS und setze CINETTA_COOKIE_SECURE=1.",
      "S3-kompatibler und WebDAV-Speicher funktionieren bereits; native Connectors für Google Drive, Dropbox und OneDrive sowie Transkodierung, reichere Metadaten und native TV-/Handy-Apps stehen noch auf der Roadmap.",
    ],
    helpTitle: "Brauchst du Hilfe?",
    helpBody: "Quellcode, Issues und Releases findest du auf GitHub. Pull Requests und Übersetzungen sind willkommen.",
    ctaPrimary: "Cinetta öffnen",
    ctaSecondary: "Quellcode auf GitHub ansehen",
  },
  footer: {
    tagline: "Dein eigenes kleines Kino.",
    note: "Selbst gehostet, privat von Grund auf. Keine Telemetrie, kein Konto, kein Abo.",
  },
};
