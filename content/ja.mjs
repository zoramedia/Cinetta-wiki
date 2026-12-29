export default {
  code: "ja",
  label: "日本語",
  meta: {
    title: "Cinetta — あなただけの小さな映画館。",
    description:
      "手持ちの映画を、美しくプライベートな配信ライブラリに。今夜何を観るか、いつでも答えてくれる AI コンシェルジュと一緒に。",
  },
  nav: { home: "ホーム", guide: "クイックスタート", github: "GitHub", app: "Cinetta を開く", wiki: "Cinetta Wiki" },
  badges: ["セルフホスト", "テレメトリなし", "オンデバイス AI", "6 言語"],
  home: {
    eyebrow: "手持ちの映画のための、プライベートな映画館",
    heroTitle: "あなただけの小さな映画館。",
    heroSub:
      "Cinetta は、あなたがすでに持っている映画を、家族みんなが楽しめる美しいプライベート配信ライブラリに変えます。今夜の一本をいつでも知っている AI コンシェルジュも一緒です。",
    primaryCta: "Cinetta を手に入れる",
    secondaryCta: "ライブデモを開く",
    screenshotAlt: "Cinetta のホーム画面：今夜の特集、最近追加された作品、発見の棚。",
    problemTitle: "映画は、もう手元にある。観ることは、もっと簡単であっていい。",
    problemBody:
      "ファイル名を整え、ポスターを探し、サーバーをこまめに管理して、ようやく再生ボタンを押す。映画の夜を迎えるために週末を丸ごと使う必要なんてありません。",
    featuresKicker: "違っているところ",
    featuresTitle: "映画の夜に必要なものだけ、過不足なく。",
    features: [
      {
        title: "自分で整うライブラリ",
        body: "フォルダを Cinetta に向けるだけ。乱れたファイル名を読み解き、映画とシリーズを見分けて、映画らしいポスターウォールを組み上げます。名前の変更もファイルの移動も不要です。",
      },
      {
        title: "気分を口にすれば、今夜の映画が出てくる。",
        body: "気分、使える時間、観る人を伝えてください。Cinetta は吟味した三本と、それぞれの理由を返します。すでに持っている作品を優先するのもポイントです。",
      },
      {
        title: "ひとつの映画館を、家族みんなで",
        body: "ひとりずつにプロフィール。アニメーションとファミリー作品だけを表示するキッズプロフィール。個別のウォッチリストと、途中から観直せる視聴進捗も。",
      },
      {
        title: "プライバシーは、設計から",
        body: "あなたのハードウェアで動く小さなコンテナひとつ。ライブラリも、鍵も、視聴履歴もサーバーの外には出ません。アカウントもメールもテレメトリも不要です。",
      },
    ],
    flowKicker: "Cinetta に聞く",
    flowTitle: "「何を観よう」から再生まで、3つの瞬間。",
    flowSub: "AI による映画探しの流れを、本物の体験に。願いごと、3つの理由、そしてワンプレス。",
    flowScreenshotAlt: "Cinetta のコンシェルジュが、理由つきで3本の映画を返している画面。",
    flowSteps: [
      {
        title: "人間らしい言葉で伝える",
        body: "「雨の夜に、2時間以内で観られる心あたたまるコメディがいい。」入力しても、候補をタップしてもかまいません。",
      },
      {
        title: "本当に合う3本が返ってくる",
        body: "どの候補にも、短く自然な理由と、いま再生できるかどうかが添えられています。",
      },
      {
        title: "すぐ観る——それか、あとで観る",
        body: "持っている作品はその場で再生。ほかの作品もワンタップでウォッチリストへ。",
      },
    ],
    howKicker: "クイックスタート",
    howTitle: "映画の夜まで、3ステップ。",
    howSteps: [
      {
        title: "フォルダをマウント",
        body: "/media を、すでに所持している映画とシリーズのフォルダに向けます。読み取り専用で大丈夫。Cinetta はファイルの移動も編集もしません。",
      },
      {
        title: "Cinetta に任せる",
        body: "自動でスキャンして、知っている作品と照合し、ライブラリを組み立てます。新しい映画が増えたら「ライブラリをスキャン」を押すだけ。",
      },
      {
        title: "照明を落として",
        body: "Cinetta に聞いて、再生ボタンを押して、もうひとり観る人を追加。スマートフォン、タブレット、デスクトップでも使えます。",
      },
    ],
    faqTitle: "よくある質問に、率直に答えます。",
    faqs: [
      {
        q: "Cinetta は配信サービスですか？",
        a: "いいえ。Cinetta は、すでに持っている映画を観るためのソフトウェアです。映画や配信元は同梱されていません。",
      },
      {
        q: "ファイルの名前を変えたり、移動したりしますか？",
        a: "しません。Cinetta はフォルダを読み取るだけで、書き込むのは専用のデータディレクトリのみ。ライブラリは読み取り専用でマウントしてください。",
      },
      {
        q: "AI のキーは必要ですか？",
        a: "不要です。オンデバイスのコンシェルジュは、アカウントもネットもなしで動きます。より豊かで会話的な答えが欲しければ、設定で OpenAI 互換または Anthropic のモデルをつないでください。",
      },
      {
        q: "どんなファイルを再生できますか？",
        a: "MP4（H.264/AAC）がどのブラウザでも最も確実です。Cinetta は M4V、MKV、WebM、MOV などもスキャンします。一部のコーデックはデスクトッププレーヤーが必要で、トランスコードはロードマップにあります。",
      },
      {
        q: "無料ですか？データはどうなる？",
        a: "Cinetta はオープンソース（MIT）で、セルフホストは無料です。ライブラリの索引、鍵、履歴はサーバー上の小さな SQLite ファイルに保存され、テレメトリは一切送信しません。",
      },
    ],
    finalTitle: "照明を落として、始めましょう。",
    finalBody: "イメージを取得し、ライブラリをマウントするだけ。数分後には映画が観られます。",
    finalCta: "クイックスタートを読む",
  },
  guide: {
    eyebrow: "クイックスタート",
    title: "ゼロから映画の夜へ。",
    lead: "Cinetta は小さなコンテナひとつ。必要なのは Docker、映画のフォルダ、そして5分だけです。",
    steps: [
      {
        title: "Compose ファイルを保存",
        body: "この `docker-compose.yml` をライブラリのそばに置きます。メディアのパスを変え、自分のパスコードを決めてください。",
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
        title: "起動して、映画館を開く",
        body: "`docker compose up -d` を実行し、http://localhost:3000 を開きます。起動時に /media が自動でスキャンされ、以降は「ライブラリをスキャン」を押すたびに更新されます。\n\nファイル名が乱れていても大丈夫。Arrival (2016).mp4、Severance.S01E03.1080p.mkv、The Quiet Orbit (2024).webm はすべて認識できます。",
      },
      {
        title: "モデルをつなぐ——必要なら",
        body: "オンデバイスのコンシェルジュは、キーもアカウントもなしですぐ使えます。より豊かな答えが欲しければ、設定 → Cinettaの頭脳 を開き、OpenAI 互換または Anthropic のプロバイダーを選びます。ベースURL、モデル、APIキーを入力してください。\n\nモデルに接続できないときは、オンデバイスの頭脳に自動でフォールバックします。",
      },
      {
        title: "任意：S3・WebDAV・SFTP ストレージを追加",
        body: "映画をサーバーやクラウドに置いていますか？設定 → リモートライブラリ を開き、S3 互換バケット、WebDAV サーバー、または SFTP ホストを追加します。Cinetta は同じライブラリにスキャンし、レンジリクエストで動画を配信します。\n\nAWS S3、Cloudflare R2、Backblaze B2、Wasabi、DigitalOcean Spaces、MinIO、Nextcloud、ownCloud、Seafile、Alist、OpenList、そして SFTP 経由のシードボックスや NAS に対応します。Google Drive、Dropbox、OneDrive は `rclone serve webdav` で WebDAV として公開し、その URL を入力してください。認証情報はローカルデータベースに保存され、API から返されることはありません。",
      },
      {
        title: "映画を合法的に見つけ、ライブラリを育てる",
        body: "すべての作品ページに「どこで観るか」パネルがあります。設定 → どこで観るか で国／地域を選ぶと、その地域向けの JustWatch 検索が使えます。無料の TMDB API キーを追加すると、具体的な配信・レンタル・購入先も表示します。\n\n合法的にコレクションを増やすには、Apple TV、Amazon / Prime Video Store、Google TV、Fandango at Home（米国）、Microsoft Movies & TV などでレンタル・購入する。Netflix、Prime Video、Disney+、Max、Hulu、Apple TV+、Paramount+、Peacock、MUBI、The Criterion Channel を利用する。図書館カードで Kanopy や Hoopla から借りる。Tubi、Pluto TV、Plex などの無料広告付きサービスを観る。パブリックドメイン作品は Internet Archive や各国の映像アーカイブで見つけられます。また、ディスクを購入・貸借して現地の法律が許す範囲で個人コピーを作るか、すでに所有しているストレージを接続することもできます。\n\nCinetta は映画を提供・保管・ダウンロード・検索インデックス化しません。トレント、IPTV、海賊版の索引は意図的に含みません。提供サービスは国や時期によって変わるため、現地の情報を確認してください。",
      },
    ],
    envTitle: "環境変数",
    envIntro: "docker-compose.yml またはシェルで設定します。",
    env: [
      { name: "CINETTA_ADMIN_PASSWORD", desc: "初回起動時の世帯パスコードを設定します。" },
      { name: "CINETTA_MEDIA_PATH", desc: "同梱の compose ファイルが /media にマウントするホスト側フォルダ。" },
      { name: "CINETTA_PORT", desc: "アプリのホストポート（既定 3000）。" },
      { name: "CINETTA_MEDIA_DIRS", desc: "コンテナ内でスキャンするフォルダ（既定 /media）。" },
      { name: "CINETTA_DATA_DIR", desc: "Cinetta の SQLite データベースの保存先（既定 /data）。" },
      { name: "CINETTA_WIKI_URL", desc: "このガイドのベースURL。設定画面のリンクに使われます。" },
      { name: "CINETTA_LLM_PROVIDER", desc: "local、openai、anthropic のいずれか。既定は local。" },
      { name: "CINETTA_LLM_BASE_URL", desc: "リモートモデルの API ベースURL。" },
      { name: "CINETTA_LLM_MODEL", desc: "リモートモデルのモデルID。" },
      { name: "CINETTA_LLM_API_KEY", desc: "リモートモデルのキー。あなたのサーバーにだけ保存されます。" },
      { name: "CINETTA_COOKIE_SECURE", desc: "HTTPS で提供する場合は 1 に設定します。" },
    ],
    tipsTitle: "知っておくと便利なこと",
    tips: [
      "Cinetta はライブラリを書き換えません。プロフィールやウォッチリスト、進捗を残すには `cinetta-data` ボリュームをバックアップしましょう。",
      "ブラウザで最も確実なのは MP4（H.264/AAC）です。MKV、HEVC、一部の音声トラックはブラウザのコーデック次第です。",
      "自宅ネットワークの外から使うなら Cinetta を HTTPS の背後に置き、CINETTA_COOKIE_SECURE=1 を設定してください。",
      "S3 互換ストレージと WebDAV は現在利用可能です。Google Drive、Dropbox、OneDrive のネイティブ連携、トランスコード、より豊かなメタデータ、ネイティブのテレビ・モバイルアプリはロードマップです。",
    ],
    helpTitle: "お困りですか？",
    helpBody: "ソース、Issue、リリースは GitHub にあります。プルリクエストと翻訳も歓迎です。",
    ctaPrimary: "Cinetta を開く",
    ctaSecondary: "GitHub でソースを見る",
  },
  footer: {
    tagline: "あなただけの小さな映画館。",
    note: "セルフホスト、プライバシー第一。テレメトリもアカウントもサブスクリプションもありません。",
  },
};
