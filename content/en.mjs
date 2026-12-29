export default {
  code: "en",
  label: "English",
  meta: {
    title: "Cinetta — Your own little cinema.",
    description:
      "Cinetta turns the films you already own into a private, beautiful streaming library — with an AI concierge that always knows what to watch.",
  },
  nav: { home: "Home", guide: "Quick start", github: "GitHub", app: "Open Cinetta", wiki: "Cinetta Wiki" },
  badges: ["Self-hosted", "No telemetry", "On-device AI", "6 languages"],
  home: {
    eyebrow: "A private cinema for the films you already own",
    heroTitle: "Your own little cinema.",
    heroSub:
      "Cinetta turns the films you already own into a beautiful private streaming library your whole household will love — with an AI concierge who always knows what to watch.",
    primaryCta: "Get Cinetta",
    secondaryCta: "Open the live demo",
    screenshotAlt:
      "The Cinetta home screen with a featured film, recently added titles and a discovery shelf.",
    problemTitle: "You already own the films. Watching them should be the easy part.",
    problemBody:
      "Renaming files. Hunting for posters. Babysitting a stack of servers just to press play. A film night shouldn't take a weekend.",
    featuresKicker: "What makes it different",
    featuresTitle: "Everything a film night needs. Nothing it doesn't.",
    features: [
      {
        title: "A library that tidies itself",
        body: "Point Cinetta at a folder. It reads messy filenames, recognises films and series, and hangs a cinematic poster wall — without renaming or moving a single file.",
      },
      {
        title: "Ask for a feeling. Get tonight's film.",
        body: "Describe the mood, the time you have and who's watching. Cinetta answers with three considered picks and a real reason for each — preferring what you already own.",
      },
      {
        title: "One cinema, the whole household",
        body: "A profile for everyone, a kids profile that shows only animation and family titles, personal watchlists and resume-where-you-left-off progress.",
      },
      {
        title: "Private by design",
        body: "One tiny container on your own hardware. Library, keys and viewing history never leave your server. No account, no email, no telemetry.",
      },
    ],
    flowKicker: "Ask Cinetta",
    flowTitle: "From “I don't know” to play, in three moments.",
    flowSub: "The AI film-finding flow, done for real: a wish, three reasons, one press.",
    flowScreenshotAlt: "Cinetta's concierge returning three films, each with a reason.",
    flowSteps: [
      {
        title: "Say it like a human",
        body: "“Something warm and funny for a rainy night, under two hours.” Type it, or tap a suggestion.",
      },
      {
        title: "Get three real contenders",
        body: "Each pick comes with a short, human reason and tells you whether you can press play right now.",
      },
      {
        title: "Play it — or keep it",
        body: "Owned titles start playing on the spot. Anything else is one tap to the watchlist.",
      },
    ],
    howKicker: "Quick start",
    howTitle: "Film night in three steps.",
    howSteps: [
      {
        title: "Mount your folder",
        body: "Point /media at the films and series you already keep. Read-only is fine — Cinetta never moves or edits your files.",
      },
      {
        title: "Let Cinetta look",
        body: "It scans automatically, matches what it knows and builds the library you see. Press Scan library whenever new films arrive.",
      },
      {
        title: "Lights down",
        body: "Ask Cinetta, press play, add another viewer. Everything works on your phone, tablet and desktop too.",
      },
    ],
    faqTitle: "Good questions, straight answers.",
    faqs: [
      {
        q: "Is Cinetta a streaming service?",
        a: "No. Cinetta is software you run to watch films you already own. It ships with no films and no sources.",
      },
      {
        q: "Will it rename or move my files?",
        a: "Never. Cinetta reads your folders and writes only to its own data directory. Mount your library read-only.",
      },
      {
        q: "Do I need an AI key?",
        a: "No. The on-device concierge works offline with no account. If you want richer, more conversational answers, connect an OpenAI-compatible or Anthropic model in Settings.",
      },
      {
        q: "Which files can I play?",
        a: "MP4 with H.264/AAC is the safest choice in any browser. Cinetta also scans M4V, MKV, WebM, MOV and more. Some codecs need a desktop player; transcoding is on the roadmap.",
      },
      {
        q: "Is it free? What about my data?",
        a: "Cinetta is open source (MIT) and free to self-host. Your library index, keys and history live in a small SQLite file on your server. Cinetta sends no telemetry.",
      },
    ],
    finalTitle: "Lights down. Let's begin.",
    finalBody: "Pull the image, mount your library, and you'll be watching in minutes.",
    finalCta: "Read the full quick start",
  },
  guide: {
    eyebrow: "Quick start",
    title: "From nothing to film night.",
    lead: "Cinetta is one small container. All you need is Docker, a folder of films and five minutes.",
    steps: [
      {
        title: "Save your compose file",
        body: "Put this `docker-compose.yml` next to your library. Change the media path and pick your own passcode.",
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
        title: "Start it, then open your cinema",
        body: "Run `docker compose up -d`, then visit http://localhost:3000. Cinetta scans /media on startup and whenever you press Scan library.\n\nMessy filenames are fine: Arrival (2016).mp4, Severance.S01E03.1080p.mkv and The Quiet Orbit (2024).webm all work.",
      },
      {
        title: "Connect a model — only if you want to",
        body: "The on-device concierge works immediately: no key, no account. For richer answers, open Settings → Cinetta's mind and choose an OpenAI-compatible or Anthropic provider. Add the base URL, model and API key.\n\nIf the model is unreachable, Cinetta falls back to its on-device mind automatically.",
      },
      {
        title: "Optional: add S3, WebDAV or SFTP storage",
        body: "Already keep films on a server or in cloud storage? Open Settings → Remote libraries and add an S3-compatible bucket, a WebDAV server or an SFTP host. Cinetta scans it into the same library and streams video with range requests.\n\nWorks with AWS S3, Cloudflare R2, Backblaze B2, Wasabi, DigitalOcean Spaces, MinIO, Nextcloud, ownCloud, Seafile, Alist, OpenList, seedboxes and NAS over SFTP. For Google Drive, Dropbox or OneDrive, expose it with `rclone serve webdav` and use that URL. Storage credentials stay in your local database and are never returned by the API.",
      },
      {
        title: "Find films legally — and fill your library",
        body: "Every title page has a Where to watch panel. Choose your country in Settings → Where to watch to get a regional JustWatch search; add a free TMDB API key there to show exact streaming, rent and buy providers.\n\nTo build your own collection legally, rent or buy from stores such as Apple TV, Amazon / Prime Video Store, Google TV, Fandango at Home (US) and Microsoft Movies & TV; subscribe to Netflix, Prime Video, Disney+, Max, Hulu, Apple TV+, Paramount+, Peacock, MUBI or The Criterion Channel; borrow films with Kanopy or Hoopla using a library card; or watch free ad-supported services such as Tubi, Pluto TV and Plex. Public-domain films are on the Internet Archive and national archives. You can also buy or borrow discs and make a personal copy where local law allows, or connect storage you already own.\n\nCinetta does not supply, host, download or index films — and deliberately has no torrent, IPTV or piracy indexers. Availability varies by country and changes over time.",
      },
    ],
    envTitle: "Environment variables",
    envIntro: "Set these in docker-compose.yml or your shell.",
    env: [
      { name: "CINETTA_ADMIN_PASSWORD", desc: "Seeds your household passcode on first boot." },
      { name: "CINETTA_MEDIA_PATH", desc: "Host folder the bundled compose file mounts at /media." },
      { name: "CINETTA_PORT", desc: "Host port for the app (default 3000)." },
      { name: "CINETTA_MEDIA_DIRS", desc: "Folders inside the container to scan (default /media)." },
      { name: "CINETTA_DATA_DIR", desc: "Where Cinetta's SQLite database lives (default /data)." },
      { name: "CINETTA_WIKI_URL", desc: "Base URL of this guide, used for the Settings link." },
      { name: "CINETTA_LLM_PROVIDER", desc: "local, openai or anthropic — defaults to local." },
      { name: "CINETTA_LLM_BASE_URL", desc: "API base URL for a remote model." },
      { name: "CINETTA_LLM_MODEL", desc: "Model id for a remote model." },
      { name: "CINETTA_LLM_API_KEY", desc: "Key for the remote model. Stored on your server only." },
      { name: "CINETTA_COOKIE_SECURE", desc: "Set to 1 when Cinetta is served over HTTPS." },
    ],
    tipsTitle: "Good to know",
    tips: [
      "Cinetta never modifies your library. Back up the `cinetta-data` volume to keep profiles, watchlists and progress.",
      "MP4 with H.264/AAC is the most reliable format in browsers. MKV, HEVC and some audio tracks depend on your browser's codecs.",
      "Put Cinetta behind HTTPS if you open it beyond your home network, and set CINETTA_COOKIE_SECURE=1.",
      "S3-compatible and WebDAV storage work today; native Google Drive, Dropbox and OneDrive connectors are still on the roadmap along with transcoding, richer metadata and native TV/mobile shells.",
    ],
    helpTitle: "Need a hand?",
    helpBody: "The source, issues and releases live on GitHub. Pull requests and translations are welcome.",
    ctaPrimary: "Open Cinetta",
    ctaSecondary: "View source on GitHub",
  },
  footer: {
    tagline: "Your own little cinema.",
    note: "Self-hosted, private by design. No telemetry, no account, no subscription.",
  },
};
