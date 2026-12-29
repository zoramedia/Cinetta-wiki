export default {
  code: "fr",
  label: "Français",
  meta: {
    title: "Cinetta — Votre propre petit cinéma.",
    description:
      "Cinetta transforme les films que vous possédez déjà en une bibliothèque privée et élégante — avec un concierge IA qui sait toujours quoi regarder.",
  },
  nav: { home: "Accueil", guide: "Démarrage", github: "GitHub", app: "Ouvrir Cinetta", wiki: "Cinetta Wiki" },
  badges: ["Auto-hébergé", "Aucune télémétrie", "IA locale", "6 langues"],
  home: {
    eyebrow: "Un cinéma privé pour les films que vous possédez déjà",
    heroTitle: "Votre propre petit cinéma.",
    heroSub:
      "Cinetta transforme les films que vous possédez déjà en une bibliothèque privée et élégante que toute la maison va adorer — avec un concierge IA qui sait toujours quoi regarder.",
    primaryCta: "Obtenir Cinetta",
    secondaryCta: "Ouvrir la démo",
    screenshotAlt:
      "L'accueil de Cinetta : un film à la une, les ajouts récents et une étagère de découvertes.",
    problemTitle: "Vous possédez déjà les films. Les regarder devrait être le plus simple.",
    problemBody:
      "Renommer des fichiers. Chercher des affiches. Bichonner une pile de serveurs juste pour appuyer sur lecture. Une soirée cinéma ne devrait pas prendre tout un week-end.",
    featuresKicker: "Ce qui fait la différence",
    featuresTitle: "Tout ce qu'il faut pour une soirée cinéma. Rien de plus.",
    features: [
      {
        title: "Une bibliothèque qui se range toute seule",
        body: "Pointez Cinetta vers un dossier. Il lit des noms de fichiers en désordre, reconnaît films et séries et déploie un mur d'affiches de cinéma — sans renommer ni déplacer un seul fichier.",
      },
      {
        title: "Demandez une émotion. Obtenez le film du soir.",
        body: "Décrivez l'humeur, le temps disponible et qui regarde. Cinetta répond avec trois choix réfléchis et une vraie raison pour chacun — en préférant ce que vous possédez.",
      },
      {
        title: "Un seul cinéma pour toute la maison",
        body: "Un profil pour chacun, un profil enfant qui n'affiche que l'animation et les titres familiaux, des listes personnelles et la lecture reprise exactement là où vous l'aviez laissée.",
      },
      {
        title: "Privé par conception",
        body: "Un petit conteneur sur votre propre matériel. Bibliothèque, clés et historique ne quittent jamais votre serveur. Pas de compte, pas d'e-mail, pas de télémétrie.",
      },
    ],
    flowKicker: "Demandez à Cinetta",
    flowTitle: "De « je ne sais pas quoi regarder » à la lecture, en trois instants.",
    flowSub: "Le parcours IA pour trouver un film, pour de vrai : une envie, trois raisons, un geste.",
    flowScreenshotAlt: "Le concierge de Cinetta renvoie trois films, chacun accompagné d'une raison.",
    flowSteps: [
      {
        title: "Dites-le comme à un ami",
        body: "« Quelque chose de chaleureux et drôle pour une soirée pluvieuse, moins de deux heures. » Tapez-le ou touchez une suggestion.",
      },
      {
        title: "Recevez trois vraies pistes",
        body: "Chaque choix s'accompagne d'une raison courte et humaine, et vous dit si vous pouvez lancer la lecture tout de suite.",
      },
      {
        title: "Regardez-le — ou gardez-le",
        body: "Ce que vous possédez démarre aussitôt. Le reste rejoint votre liste d'envies d'un geste.",
      },
    ],
    howKicker: "Démarrage",
    howTitle: "Une soirée cinéma en trois étapes.",
    howSteps: [
      {
        title: "Montez votre dossier",
        body: "Pointez /media vers les films et séries que vous conservez déjà. Le mode lecture seule suffit — Cinetta ne déplace ni ne modifie jamais vos fichiers.",
      },
      {
        title: "Laissez Cinetta regarder",
        body: "Il analyse automatiquement, reconnaît ce qu'il connaît et construit la bibliothèque que vous voyez. Appuyez sur Analyser la bibliothèque quand de nouveaux films arrivent.",
      },
      {
        title: "Baissez les lumières",
        body: "Demandez à Cinetta, appuyez sur lecture, ajoutez un autre spectateur. Tout marche aussi sur téléphone, tablette et ordinateur.",
      },
    ],
    faqTitle: "Des questions sincères, des réponses claires.",
    faqs: [
      {
        q: "Cinetta est-il un service de streaming ?",
        a: "Non. Cinetta est un logiciel que vous hébergez pour regarder les films que vous possédez. Il ne fournit ni films ni sources.",
      },
      {
        q: "Va-t-il renommer ou déplacer mes fichiers ?",
        a: "Jamais. Cinetta lit vos dossiers et n'écrit que dans son propre répertoire de données. Montez votre bibliothèque en lecture seule.",
      },
      {
        q: "Ai-je besoin d'une clé IA ?",
        a: "Non. Le concierge local fonctionne hors ligne et sans compte. Pour des réponses plus riches et plus conversationnelles, connectez un modèle compatible OpenAI ou Anthropic dans les Réglages.",
      },
      {
        q: "Quels fichiers puis-je lire ?",
        a: "Le MP4 H.264/AAC est le choix le plus sûr dans tous les navigateurs. Cinetta analyse aussi M4V, MKV, WebM, MOV et d'autres. Certains codecs exigent un lecteur de bureau ; le transcodage est sur la feuille de route.",
      },
      {
        q: "Est-ce gratuit ? Et mes données ?",
        a: "Cinetta est open source (MIT), gratuit à auto-héberger. L'index, les clés et l'historique vivent dans un petit fichier SQLite sur votre serveur. Cinetta n'envoie aucune télémétrie.",
      },
    ],
    finalTitle: "Baissez les lumières. Commençons.",
    finalBody: "Récupérez l'image, montez votre bibliothèque, et vous regardez quelque chose dans quelques minutes.",
    finalCta: "Lire le guide de démarrage",
  },
  guide: {
    eyebrow: "Démarrage",
    title: "De rien à une soirée cinéma.",
    lead: "Cinetta tient dans un petit conteneur. Il vous faut Docker, un dossier de films et cinq minutes.",
    steps: [
      {
        title: "Enregistrez votre fichier compose",
        body: "Placez ce `docker-compose.yml` à côté de votre bibliothèque. Modifiez le chemin des médias et choisissez votre code d'accès.",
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
        title: "Lancez-le, puis ouvrez votre cinéma",
        body: "Exécutez `docker compose up -d`, puis rendez-vous sur http://localhost:3000. Cinetta analyse /media au démarrage et chaque fois que vous appuyez sur Analyser la bibliothèque.\n\nLes noms en désordre ne posent aucun problème : Arrival (2016).mp4, Severance.S01E03.1080p.mkv et The Quiet Orbit (2024).webm fonctionnent tous.",
      },
      {
        title: "Branchez un modèle — seulement si vous voulez",
        body: "Le concierge local fonctionne immédiatement : ni clé, ni compte. Pour des réponses plus riches, ouvrez Réglages → Le cerveau de Cinetta et choisissez un fournisseur compatible OpenAI ou Anthropic. Ajoutez l'URL de base, le modèle et la clé API.\n\nSi le modèle est injoignable, Cinetta revient automatiquement sur son cerveau local.",
      },
      {
        title: "Facultatif : ajouter du stockage S3, WebDAV ou SFTP",
        body: "Vous gardez déjà vos films sur un serveur ou dans le cloud ? Ouvrez Réglages → Bibliothèques distantes et ajoutez un bucket compatible S3, un serveur WebDAV ou un hôte SFTP. Cinetta l'analyse dans la même bibliothèque et diffuse la vidéo par requêtes de plage.\n\nCompatible avec AWS S3, Cloudflare R2, Backblaze B2, Wasabi, DigitalOcean Spaces, MinIO, Nextcloud, ownCloud, Seafile, Alist, OpenList, ainsi que les seedboxes et NAS via SFTP. Pour Google Drive, Dropbox ou OneDrive, exposez-le avec `rclone serve webdav` et saisissez cette URL. Les identifiants restent dans la base locale et ne sont jamais renvoyés par l'API.",
      },
      {
        title: "Trouvez des films légalement et remplissez votre bibliothèque",
        body: "Chaque fiche possède un panneau Où regarder. Choisissez votre pays dans Réglages → Où regarder pour une recherche JustWatch locale ; ajoutez une clé TMDB gratuite pour voir précisément où regarder en streaming, en location ou à l'achat.\n\nPour enrichir légalement votre collection, louez ou achetez sur Apple TV, Amazon / Prime Video Store, Google TV, Fandango at Home (É.-U.) ou Microsoft Movies & TV ; abonnez-vous à Netflix, Prime Video, Disney+, Max, Hulu, Apple TV+, Paramount+, Peacock, MUBI ou The Criterion Channel ; empruntez des films via Kanopy ou Hoopla avec votre carte de bibliothèque ; ou regardez des services gratuits avec publicité comme Tubi, Pluto TV et Plex. Les films du domaine public sont sur Internet Archive et dans les archives nationales. Vous pouvez aussi acheter ou emprunter des disques et faire une copie personnelle si la loi locale le permet, ou connecter le stockage que vous possédez déjà.\n\nCinetta ne fournit, n'héberge, ne télécharge ni n'indexe de films, et n'inclut volontairement aucun index de torrents, d'IPTV ou de piratage. La disponibilité varie selon les pays et dans le temps.",
      },
    ],
    envTitle: "Variables d'environnement",
    envIntro: "À définir dans docker-compose.yml ou dans votre shell.",
    env: [
      { name: "CINETTA_ADMIN_PASSWORD", desc: "Définit le code d'accès de la maison au premier démarrage." },
      { name: "CINETTA_MEDIA_PATH", desc: "Dossier de l'hôte monté sur /media par le fichier compose fourni." },
      { name: "CINETTA_PORT", desc: "Port de l'hôte pour l'application (3000 par défaut)." },
      { name: "CINETTA_MEDIA_DIRS", desc: "Dossiers à analyser dans le conteneur (/media par défaut)." },
      { name: "CINETTA_DATA_DIR", desc: "Emplacement de la base SQLite de Cinetta (/data par défaut)." },
      { name: "CINETTA_WIKI_URL", desc: "URL de base de ce guide, utilisée pour le lien dans les Réglages." },
      { name: "CINETTA_LLM_PROVIDER", desc: "local, openai ou anthropic — local par défaut." },
      { name: "CINETTA_LLM_BASE_URL", desc: "URL de base de l'API pour un modèle distant." },
      { name: "CINETTA_LLM_MODEL", desc: "Identifiant du modèle distant." },
      { name: "CINETTA_LLM_API_KEY", desc: "Clé du modèle distant. Stockée uniquement sur votre serveur." },
      { name: "CINETTA_COOKIE_SECURE", desc: "À mettre sur 1 quand Cinetta est servi en HTTPS." },
    ],
    tipsTitle: "Bon à savoir",
    tips: [
      "Cinetta ne modifie jamais votre bibliothèque. Sauvegardez le volume `cinetta-data` pour conserver profils, listes et progression.",
      "Le MP4 H.264/AAC est le format le plus fiable dans les navigateurs. MKV, HEVC et certaines pistes audio dépendent des codecs du navigateur.",
      "Si vous ouvrez Cinetta hors de votre réseau domestique, placez-le derrière HTTPS et définissez CINETTA_COOKIE_SECURE=1.",
      "Le stockage compatible S3 et WebDAV est disponible dès aujourd'hui ; les connecteurs natifs pour Google Drive, Dropbox et OneDrive, ainsi que le transcodage, des métadonnées plus riches et des applications natives TV/mobile, sont encore sur la feuille de route.",
    ],
    helpTitle: "Besoin d'aide ?",
    helpBody: "Le code, les tickets et les versions sont sur GitHub. Les pull requests et les traductions sont bienvenues.",
    ctaPrimary: "Ouvrir Cinetta",
    ctaSecondary: "Voir le code sur GitHub",
  },
  footer: {
    tagline: "Votre propre petit cinéma.",
    note: "Auto-hébergé, privé par conception. Sans télémétrie, sans compte, sans abonnement.",
  },
};
