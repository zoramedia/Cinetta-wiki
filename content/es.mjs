export default {
  code: "es",
  label: "Español",
  meta: {
    title: "Cinetta — Tu propio pequeño cine.",
    description:
      "Cinetta convierte las películas que ya tienes en una biblioteca privada y preciosa, con un conserje de IA que siempre sabe qué ponerte.",
  },
  nav: { home: "Inicio", guide: "Primeros pasos", github: "GitHub", app: "Abrir Cinetta", wiki: "Cinetta Wiki" },
  badges: ["Autoalojado", "Sin telemetría", "IA local", "6 idiomas"],
  home: {
    eyebrow: "Un cine privado para las películas que ya tienes",
    heroTitle: "Tu propio pequeño cine.",
    heroSub:
      "Cinetta convierte las películas que ya tienes en una biblioteca privada y preciosa que encantará a toda tu casa, con un conserje de IA que siempre sabe qué ponerte.",
    primaryCta: "Consigue Cinetta",
    secondaryCta: "Abrir la demo",
    screenshotAlt:
      "La pantalla de inicio de Cinetta: una película destacada, añadidos recientes y un estante de descubrimiento.",
    problemTitle: "Las películas ya son tuyas. Verlas debería ser lo fácil.",
    problemBody:
      "Renombrar archivos. Buscar carátulas. Mantener un montón de servidores solo para darle a reproducir. Una noche de cine no debería costarte un fin de semana.",
    featuresKicker: "Lo que la hace distinta",
    featuresTitle: "Todo lo que necesita una noche de cine. Y nada más.",
    features: [
      {
        title: "Una biblioteca que se ordena sola",
        body: "Señala una carpeta. Cinetta lee nombres de archivo desordenados, reconoce películas y series y monta un mural de carteles de cine, sin renombrar ni mover un solo archivo.",
      },
      {
        title: "Pide un sentimiento. Recibe la película de esta noche.",
        body: "Cuenta el ánimo, el tiempo que tienes y quién mira. Cinetta responde con tres propuestas pensadas y una razón sincera para cada una, prefiriendo lo que ya tienes.",
      },
      {
        title: "Un cine para toda la casa",
        body: "Un perfil para cada persona, un perfil infantil que solo muestra animación y títulos familiares, listas propias y el progreso exacto de cada película.",
      },
      {
        title: "Privada por diseño",
        body: "Un contenedor diminuto en tu propio equipo. Tu biblioteca, tus claves y tu historial nunca salen de tu servidor. Sin cuentas, sin correo, sin telemetría.",
      },
    ],
    flowKicker: "Pregunta a Cinetta",
    flowTitle: "De «no sé qué ver» a reproducir, en tres momentos.",
    flowSub: "El flujo de IA para encontrar cine, de verdad: un deseo, tres razones y un toque.",
    flowScreenshotAlt: "El conserje de Cinetta devuelve tres películas, cada una con su razón.",
    flowSteps: [
      {
        title: "Dilo como lo dirías a un amigo",
        body: "«Algo cálido y divertido para una noche de lluvia, menos de dos horas.» Escríbelo o toca una sugerencia.",
      },
      {
        title: "Recibe tres candidatas de verdad",
        body: "Cada elección trae una razón breve y humana, y te dice si puedes darle a reproducir ahora mismo.",
      },
      {
        title: "Ponla, o guárdala",
        body: "Lo que ya tienes empieza a reproducirse al instante. Lo demás va a tu lista con un solo toque.",
      },
    ],
    howKicker: "Primeros pasos",
    howTitle: "Una noche de cine en tres pasos.",
    howSteps: [
      {
        title: "Monta tu carpeta",
        body: "Apunta /media a las películas y series que ya guardas. Con solo lectura basta: Cinetta nunca mueve ni edita tus archivos.",
      },
      {
        title: "Deja que Cinetta mire",
        body: "Escanea automáticamente, empareja lo que conoce y construye la biblioteca que ves. Pulsa Escanear biblioteca cuando lleguen películas nuevas.",
      },
      {
        title: "Baja las luces",
        body: "Pregúntale a Cinetta, dale a reproducir, añade a otra persona. Todo funciona también en móvil, tableta y ordenador.",
      },
    ],
    faqTitle: "Preguntas honestas, respuestas claras.",
    faqs: [
      {
        q: "¿Cinetta es un servicio de streaming?",
        a: "No. Cinetta es software que ejecutas para ver películas que ya posees. No incluye películas ni fuentes.",
      },
      {
        q: "¿Renombrará o moverá mis archivos?",
        a: "Nunca. Cinetta lee tus carpetas y solo escribe en su propio directorio de datos. Monta tu biblioteca en modo de solo lectura.",
      },
      {
        q: "¿Necesito una clave de IA?",
        a: "No. El conserje local funciona sin conexión y sin cuenta. Si quieres respuestas más ricas y conversacionales, conecta un modelo compatible con OpenAI o Anthropic en Ajustes.",
      },
      {
        q: "¿Qué archivos puedo reproducir?",
        a: "MP4 con H.264/AAC es la opción más segura en cualquier navegador. Cinetta también escanea M4V, MKV, WebM, MOV y más. Algunos códecs necesitan un reproductor de escritorio; la transcodificación está en la hoja de ruta.",
      },
      {
        q: "¿Es gratis? ¿Y mis datos?",
        a: "Cinetta es código abierto (MIT) y gratis para autoalojar. El índice de tu biblioteca, las claves y el historial viven en un pequeño archivo SQLite en tu servidor. Cinetta no envía telemetría.",
      },
    ],
    finalTitle: "Baja las luces. Empecemos.",
    finalBody: "Descarga la imagen, monta tu biblioteca y en unos minutos estarás viendo algo.",
    finalCta: "Leer la guía completa",
  },
  guide: {
    eyebrow: "Primeros pasos",
    title: "De cero a una noche de cine.",
    lead: "Cinetta es un solo contenedor pequeño. Solo necesitas Docker, una carpeta de películas y cinco minutos.",
    steps: [
      {
        title: "Guarda tu archivo compose",
        body: "Coloca este `docker-compose.yml` junto a tu biblioteca. Cambia la ruta de medios y elige tu propia contraseña.",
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
        title: "Arranca y abre tu cine",
        body: "Ejecuta `docker compose up -d` y visita http://localhost:3000. Cinetta escanea /media al iniciar y cada vez que pulsas Escanear biblioteca.\n\nLos nombres desordenados no son problema: Arrival (2016).mp4, Severance.S01E03.1080p.mkv y The Quiet Orbit (2024).webm funcionan igual.",
      },
      {
        title: "Conecta un modelo, solo si quieres",
        body: "El conserje local funciona al instante: sin clave ni cuenta. Para respuestas más ricas, abre Ajustes → La mente de Cinetta y elige un proveedor compatible con OpenAI o Anthropic. Añade la URL base, el modelo y la clave API.\n\nSi el modelo no responde, Cinetta vuelve automáticamente a su mente local.",
      },
      {
        title: "Opcional: añade almacenamiento S3, WebDAV o SFTP",
        body: "¿Ya guardas películas en un servidor o en la nube? Abre Ajustes → Bibliotecas remotas y añade un bucket compatible con S3, un servidor WebDAV o un host SFTP. Cinetta lo escanea en la misma biblioteca y transmite el vídeo con peticiones por rangos.\n\nFunciona con AWS S3, Cloudflare R2, Backblaze B2, Wasabi, DigitalOcean Spaces, MinIO, Nextcloud, ownCloud, Seafile, Alist, OpenList, y seedboxes y NAS por SFTP. Para Google Drive, Dropbox o OneDrive, expónlo con `rclone serve webdav` y usa esa URL. Las credenciales se guardan en la base de datos local y la API nunca las devuelve.",
      },
      {
        title: "Encuentra películas legales y llena tu biblioteca",
        body: "Cada ficha tiene un panel Dónde verlo. Elige tu país en Ajustes → Dónde verlo para buscar en JustWatch de tu región; añade una clave gratuita de TMDB para ver los proveedores exactos de streaming, alquiler y compra.\n\nPara ampliar tu colección legalmente, alquila o compra en Apple TV, Amazon / Prime Video Store, Google TV, Fandango at Home (EE. UU.) o Microsoft Movies & TV; suscríbete a Netflix, Prime Video, Disney+, Max, Hulu, Apple TV+, Paramount+, Peacock, MUBI o The Criterion Channel; toma prestadas películas con Kanopy u Hoopla usando tu tarjeta de biblioteca; o mira servicios gratuitos con anuncios como Tubi, Pluto TV y Plex. Las películas de dominio público están en Internet Archive y archivos nacionales. También puedes comprar o prestar discos y hacer una copia personal donde la ley local lo permita, o conectar el almacenamiento que ya tienes.\n\nCinetta no ofrece, aloja, descarga ni indexa películas, y no incluye índices de torrents, IPTV ni piratería. La disponibilidad varía por país y cambia con el tiempo.",
      },
    ],
    envTitle: "Variables de entorno",
    envIntro: "Configúralas en docker-compose.yml o en tu terminal.",
    env: [
      { name: "CINETTA_ADMIN_PASSWORD", desc: "Define la contraseña de la casa en el primer arranque." },
      { name: "CINETTA_MEDIA_PATH", desc: "Carpeta del host que el archivo compose monta en /media." },
      { name: "CINETTA_PORT", desc: "Puerto del host para la app (por defecto 3000)." },
      { name: "CINETTA_MEDIA_DIRS", desc: "Carpetas dentro del contenedor que se escanean (por defecto /media)." },
      { name: "CINETTA_DATA_DIR", desc: "Dónde vive la base de datos SQLite de Cinetta (por defecto /data)." },
      { name: "CINETTA_WIKI_URL", desc: "URL base de esta guía, usada en el enlace de Ajustes." },
      { name: "CINETTA_LLM_PROVIDER", desc: "local, openai o anthropic; por defecto, local." },
      { name: "CINETTA_LLM_BASE_URL", desc: "URL base de la API para un modelo remoto." },
      { name: "CINETTA_LLM_MODEL", desc: "ID del modelo remoto." },
      { name: "CINETTA_LLM_API_KEY", desc: "Clave del modelo remoto. Solo se guarda en tu servidor." },
      { name: "CINETTA_COOKIE_SECURE", desc: "Ponlo en 1 cuando sirvas Cinetta por HTTPS." },
    ],
    tipsTitle: "Conviene saber",
    tips: [
      "Cinetta nunca modifica tu biblioteca. Haz copia de seguridad del volumen `cinetta-data` para conservar perfiles, listas y progreso.",
      "MP4 con H.264/AAC es el formato más fiable en navegadores. MKV, HEVC y algunas pistas de audio dependen de los códecs de tu navegador.",
      "Si abres Cinetta fuera de tu red doméstica, ponla detrás de HTTPS y configura CINETTA_COOKIE_SECURE=1.",
      "El almacenamiento compatible con S3 y WebDAV ya está disponible; los conectores nativos para Google Drive, Dropbox y OneDrive, junto con la transcodificación, metadatos más ricos y apps nativas para TV y móvil, siguen en la hoja de ruta.",
    ],
    helpTitle: "¿Necesitas ayuda?",
    helpBody: "El código, las incidencias y las versiones están en GitHub. Se agradecen pull requests y traducciones.",
    ctaPrimary: "Abrir Cinetta",
    ctaSecondary: "Ver código en GitHub",
  },
  footer: {
    tagline: "Tu propio pequeño cine.",
    note: "Autoalojado y privado por diseño. Sin telemetría, sin cuenta, sin suscripción.",
  },
};
