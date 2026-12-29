export default {
  code: "zh-CN",
  label: "简体中文",
  meta: {
    title: "Cinetta — 属于你的小影院。",
    description:
      "Cinetta 把你已经拥有的电影变成一座私密、漂亮的流媒体影院——还有一位永远知道今晚该看什么的 AI 选片师。",
  },
  nav: { home: "首页", guide: "快速开始", github: "GitHub", app: "打开 Cinetta", wiki: "Cinetta Wiki" },
  badges: ["自托管", "零遥测", "端侧 AI", "6 种语言"],
  home: {
    eyebrow: "为已拥有的电影，建一座私人影院",
    heroTitle: "属于你的小影院。",
    heroSub:
      "Cinetta 把你已经拥有的电影变成一座漂亮、私密的家庭流媒体影院，全家都会喜欢——还有一位永远知道今晚该看什么的 AI 选片师。",
    primaryCta: "获取 Cinetta",
    secondaryCta: "打开在线演示",
    screenshotAlt: "Cinetta 首页：今晚推荐、最近加入和发现片单。",
    problemTitle: "电影你已经有了。看它，本该是最简单的事。",
    problemBody:
      "改文件名、找海报、维护一堆服务器，最后只是为了按下播放键。电影之夜不该花掉一整个周末。",
    featuresKicker: "为什么不同",
    featuresTitle: "电影之夜需要的一切，一样不多。",
    features: [
      {
        title: "会自动整理的电影库",
        body: "把 Cinetta 指向你的文件夹。它能读懂杂乱的命名、识别电影和剧集，铺出一面电影感十足的海报墙——不改名、不移动任何文件。",
      },
      {
        title: "说出心情，就得到今晚的电影。",
        body: "描述你的心情、可用的时间和观影的人。Cinetta 给出三部经过考量的作品，每部都附上真实理由——并优先推荐你已经拥有的。",
      },
      {
        title: "一座影院，全家共享",
        body: "每个人都有自己的档案；儿童模式只显示动画与家庭题材；独立的想看清单，以及看到哪就停在哪的进度记录。",
      },
      {
        title: "隐私，写在设计里",
        body: "一只小容器，运行在你自己的硬件上。片库、密钥和观看记录从不离开你的服务器。无需账号、无需邮箱、零遥测。",
      },
    ],
    flowKicker: "问问 Cinetta",
    flowTitle: "从「不知道看什么」到播放，只要三步。",
    flowSub: "AI 找片流程，真实落地：说一个愿望，三个理由，一次点击。",
    flowScreenshotAlt: "Cinetta 选片师返回三部电影，每部都附有推荐理由。",
    flowSteps: [
      {
        title: "像跟朋友聊天一样说",
        body: "「雨夜想看温暖好笑的，两小时以内。」直接打字，或者点一下建议。",
      },
      {
        title: "得到三个真正合适的选择",
        body: "每个推荐都有一句像人话的理由，并告诉你现在能不能直接播放。",
      },
      {
        title: "现在就播——或先收藏",
        body: "已拥有的作品立刻播放，其他的点一下就能加入想看清单。",
      },
    ],
    howKicker: "快速开始",
    howTitle: "三步，进入电影之夜。",
    howSteps: [
      {
        title: "挂载文件夹",
        body: "把 /media 指向你存放电影和剧集的位置。只读挂载就可以——Cinetta 从不移动或修改你的文件。",
      },
      {
        title: "让 Cinetta 看看",
        body: "它会自动扫描、匹配已知作品，生成你看到的片库。有新片时，随时点击「扫描片库」。",
      },
      {
        title: "关灯，开始",
        body: "问问 Cinetta、按下播放、再添一位观众。手机、平板和电脑都能用。",
      },
    ],
    faqTitle: "直截了当的回答。",
    faqs: [
      {
        q: "Cinetta 是一个流媒体服务吗？",
        a: "不是。Cinetta 是一款让你观看自己已拥有电影的软件。它不附带任何电影，也不提供片源。",
      },
      {
        q: "它会改名或移动我的文件吗？",
        a: "绝不会。Cinetta 只读取你的文件夹，只写入自己的数据目录。建议以只读方式挂载片库。",
      },
      {
        q: "我需要准备 AI 密钥吗？",
        a: "不需要。端侧选片师离线即可使用，也无需账号。如果你想要更丰富、更口语化的回答，可以在设置里连接 OpenAI 兼容或 Anthropic 模型。",
      },
      {
        q: "支持播放哪些文件？",
        a: "MP4（H.264/AAC）是所有浏览器里最稳妥的选择。Cinetta 还会扫描 M4V、MKV、WebM、MOV 等格式。部分编码需要桌面播放器；转码功能已在路线图中。",
      },
      {
        q: "免费吗？我的数据怎么办？",
        a: "Cinetta 是开源软件（MIT），自托管免费。你的片库索引、密钥和观看记录保存在服务器上的一个小型 SQLite 文件里，Cinetta 不会发送任何遥测数据。",
      },
    ],
    finalTitle: "关灯吧，好戏开场。",
    finalBody: "拉取镜像，挂载片库，几分钟后就能开看。",
    finalCta: "阅读完整快速开始",
  },
  guide: {
    eyebrow: "快速开始",
    title: "从零到电影之夜。",
    lead: "Cinetta 只有一只小容器。你只需要 Docker、一个装满电影的文件夹，以及五分钟。",
    steps: [
      {
        title: "保存编排文件",
        body: "把这份 `docker-compose.yml` 放在片库旁边。修改媒体路径，并设置你自己的访问密码。",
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
        title: "启动，然后打开你的影院",
        body: "运行 `docker compose up -d`，然后访问 http://localhost:3000。Cinetta 启动时会自动扫描 /media，之后随时按「扫描片库」即可。\n\n文件名乱一点没关系：Arrival (2016).mp4、Severance.S01E03.1080p.mkv 和 The Quiet Orbit (2024).webm 都能识别。",
      },
      {
        title: "连接模型——仅在你需要时",
        body: "端侧选片师开箱即用，无需密钥和账号。想要更丰富的回答，打开 设置 → Cinetta 的大脑，选择 OpenAI 兼容或 Anthropic 服务商，填入 Base URL、模型和 API 密钥。\n\n如果模型不可达，Cinetta 会自动回退到端侧大脑。",
      },
      {
        title: "可选：接入 S3、WebDAV 或 SFTP 存储",
        body: "影片已经放在服务器或云存储里？打开 设置 → 远程片库，添加 S3 兼容存储桶、WebDAV 服务器或 SFTP 主机。Cinetta 会把它扫描进同一个片库，并用分段请求播放视频。\n\n支持 AWS S3、Cloudflare R2、Backblaze B2、Wasabi、DigitalOcean Spaces、MinIO、Nextcloud、ownCloud、Seafile、Alist、OpenList，以及通过 SFTP 接入的 Seedbox 和 NAS。Google Drive、Dropbox 或 OneDrive 可以先用 `rclone serve webdav` 暴露成 WebDAV，再填入地址。存储凭据只保存在本地数据库，接口不会返回。",
      },
      {
        title: "合法找片，也把片库填满",
        body: "每部作品页都有「哪里能看」面板。打开 设置 → 哪里能看 选择国家/地区，即可获得对应地区的 JustWatch 搜索；填入免费的 TMDB API 密钥后，还会显示具体的流媒体、租借和购买平台。\n\n要合法扩充收藏，可以在 Apple TV、Amazon / Prime Video Store、Google TV、Fandango at Home（美国）、Microsoft Movies & TV 等商店租买；订阅 Netflix、Prime Video、Disney+、Max、Hulu、Apple TV+、Paramount+、Peacock、MUBI、The Criterion Channel；用图书馆卡在 Kanopy 或 Hoopla 借片；或看 Tubi、Pluto TV、Plex 等免费广告支持的影片。公共领域电影可在 Internet Archive 和国家档案馆找到。也可以买或借实体碟，在本地法律允许的范围内制作个人副本，或者接入你自己已有的存储。\n\nCinetta 不提供、不托管、不下载也不索引影片，刻意不包含种子、IPTV 或盗版资源索引。各地区可用的平台会变化，请以当地服务为准。",
      },
    ],
    envTitle: "环境变量",
    envIntro: "在 docker-compose.yml 或终端环境里设置这些变量。",
    env: [
      { name: "CINETTA_ADMIN_PASSWORD", desc: "首次启动时设置家庭访问密码。" },
      { name: "CINETTA_MEDIA_PATH", desc: "随附编排文件挂载到 /media 的主机文件夹。" },
      { name: "CINETTA_PORT", desc: "应用在主机上的端口（默认 3000）。" },
      { name: "CINETTA_MEDIA_DIRS", desc: "容器内要扫描的文件夹（默认 /media）。" },
      { name: "CINETTA_DATA_DIR", desc: "Cinetta 的 SQLite 数据库存放位置（默认 /data）。" },
      { name: "CINETTA_WIKI_URL", desc: "本指南的网址，用于设置页里的链接。" },
      { name: "CINETTA_LLM_PROVIDER", desc: "local、openai 或 anthropic——默认 local。" },
      { name: "CINETTA_LLM_BASE_URL", desc: "远程模型的 API 基础地址。" },
      { name: "CINETTA_LLM_MODEL", desc: "远程模型的模型 ID。" },
      { name: "CINETTA_LLM_API_KEY", desc: "远程模型的密钥，只保存在你的服务器上。" },
      { name: "CINETTA_COOKIE_SECURE", desc: "通过 HTTPS 提供服务时设为 1。" },
    ],
    tipsTitle: "值得知道的事",
    tips: [
      "Cinetta 从不修改你的片库。记得备份 `cinetta-data` 卷，以保留成员档案、想看清单和观看进度。",
      "浏览器里最稳妥的格式是 MP4（H.264/AAC）。MKV、HEVC 以及部分音轨能否播放，取决于浏览器的解码能力。",
      "如果要在家庭网络之外访问，请把 Cinetta 放在 HTTPS 后面，并设置 CINETTA_COOKIE_SECURE=1。",
      "S3 兼容存储与 WebDAV 存储现已可用；原生 Google Drive、Dropbox、OneDrive 连接器，以及转码、更丰富的元数据、原生电视与手机外壳仍在路线图上。",
    ],
    helpTitle: "需要帮助？",
    helpBody: "源码、问题反馈和版本发布都在 GitHub。欢迎提交 PR 和翻译。",
    ctaPrimary: "打开 Cinetta",
    ctaSecondary: "在 GitHub 查看源码",
  },
  footer: {
    tagline: "属于你的小影院。",
    note: "自托管，隐私优先。无遥测、无账号、无订阅。",
  },
};
