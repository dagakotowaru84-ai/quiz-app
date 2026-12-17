(() => {
  "use strict";

  // ==========================================
  // 1. Character Datasets
  // ==========================================
  const DATASETS = {
    hiragana: [
      { char: "あ", speak: "あ", hint: "🐜 あり の さいしょの もじ" },
      { char: "い", speak: "い", hint: "🐶 いぬ の さいしょの もじ" },
      { char: "う", speak: "う", hint: "🐰 うさぎ の さいしょの もじ" },
      { char: "え", speak: "え", hint: "✏️ えんぴつ の さいしょの もじ" },
      { char: "お", speak: "お", hint: "🍙 おにぎり の さいしょの もじ", exclude: ["を"] },
      { char: "か", speak: "か", hint: "🐢 かめ の さいしょの もじ" },
      { char: "き", speak: "き", hint: "🦒 きりん の さいしょの もじ" },
      { char: "く", speak: "く", hint: "🐻 くま の さいしょの もじ" },
      { char: "け", speak: "け", hint: "🍰 けーき の さいしょの もじ" },
      { char: "こ", speak: "こ", hint: "🐨 こあら の さいしょの もじ" },
      { char: "さ", speak: "さ", hint: "🐵 さる の さいしょの もじ" },
      { char: "し", speak: "し", hint: "🦓 しまうま の さいしょの もじ" },
      { char: "す", speak: "す", hint: "🍉 すいか の さいしょの もじ" },
      { char: "せ", speak: "せ", hint: "🪲 せみ の さいしょの もじ" },
      { char: "そ", speak: "そ", hint: "🌤️ そら の さいしょの もじ" },
      { char: "た", speak: "た", hint: "🐙 たこ の さいしょの もじ" },
      { char: "ち", speak: "ち", hint: "🧀 ちーず の さいしょの もじ" },
      { char: "つ", speak: "つ", hint: "🌙 つき の さいしょの もじ" },
      { char: "て", speak: "て", hint: "✋ て の もじ" },
      { char: "と", speak: "と", hint: "🐯 とら の さいしょの もじ" },
      { char: "な", speak: "な", hint: "🍆 なす の さいしょの もじ" },
      { char: "に", speak: "に", hint: "🌈 にじ の さいしょの もじ" },
      { char: "ぬ", speak: "ぬ", hint: "🧸 ぬいぐるみ の さいしょの もじ" },
      { char: "ね", speak: "ね", hint: "🐱 ねこ の さいしょの もじ" },
      { char: "の", speak: "の", hint: "🍙 のり の さいしょの もじ" },
      { char: "は", speak: "ハ", hint: "🌸 はな の さいしょの もじ" },
      { char: "ひ", speak: "ひ", hint: "✈️ ひこうき の さいしょの もじ" },
      { char: "ふ", speak: "ふ", hint: "🎈 ふうせん の さいしょの もじ" },
      { char: "へ", speak: "ヘ", hint: "🐍 へび の さいしょの もじ" },
      { char: "ほ", speak: "ほ", hint: "⭐ ほし の さいしょの もじ" },
      { char: "ま", speak: "ま", hint: "🛏️ まくら の さいしょの もじ" },
      { char: "み", speak: "み", hint: "🍊 みかん の さいしょの もじ" },
      { char: "む", speak: "む", hint: "🐞 むし の さいしょの もじ" },
      { char: "め", speak: "め", hint: "🍈 めろん の さいしょの もじ" },
      { char: "も", speak: "も", hint: "🍑 もも の さいしょの もじ" },
      { char: "や", speak: "や", hint: "⛰️ やま の さいしょの もじ" },
      { char: "ゆ", speak: "ゆ", hint: "⛄ ゆきだるま の さいしょの もじ" },
      { char: "よ", speak: "よ", hint: "⛵ よっと の さいしょの もじ" },
      { char: "ら", speak: "ら", hint: "🍜 らーめん の さいしょの もじ" },
      { char: "り", speak: "り", hint: "🍎 りんご の さいしょの もじ" },
      { char: "る", speak: "る", hint: "💎 るびー の さいしょの もじ" },
      { char: "れ", speak: "れ", hint: "🍋 れもん の さいしょの もじ" },
      { char: "ろ", speak: "ろ", hint: "🚀 ろけっと の さいしょの もじ" },
      { char: "わ", speak: "わ", hint: "🐊 わに の さいしょの もじ" },
      { char: "を", speak: "を", hint: "📖 ほん「？」よむ の もじ", exclude: ["お"] },
      { char: "ん", speak: "ん", hint: "🍊 みか「？」 の さいごの もじ" }
    ],

    katakana: [
      { char: "ア", speak: "ア", hint: "🍦 アイスクリーム の さいしょの もじ" },
      { char: "イ", speak: "イ", hint: "🍓 イチゴ の さいしょの もじ" },
      { char: "ウ", speak: "ウ", hint: "🐮 ウシ の さいしょの もじ" },
      { char: "エ", speak: "エ", hint: "🍤 エビ の さいしょの もじ" },
      { char: "オ", speak: "オ", hint: "🍊 オレンジ の さいしょの もじ", exclude: ["ヲ"] },
      { char: "カ", speak: "カ", hint: "📷 カメラ の さいしょの もじ" },
      { char: "キ", speak: "キ", hint: "🥝 キウイ の さいしょの もじ" },
      { char: "ク", speak: "ク", hint: "🍪 クッキー の さいしょの もじ" },
      { char: "ケ", speak: "ケ", hint: "🎂 ケーキ の さいしょの もじ" },
      { char: "コ", speak: "コ", hint: "☕ コップ の さいしょの もじ" },
      { char: "サ", speak: "サ", hint: "⚽ サッカー の さいしょの もじ" },
      { char: "シ", speak: "シ", hint: "🦌 シカ の さいしょの もじ" },
      { char: "ス", speak: "ス", hint: "🥄 スプーン の さいしょの もじ" },
      { char: "セ", speak: "セ", hint: "🧶 セーター の さいしょの もじ" },
      { char: "ソ", speak: "ソ", hint: "🛋️ ソファ の さいしょの もじ" },
      { char: "タ", speak: "タ", hint: "🚕 タクシー の さいしょの もじ" },
      { char: "チ", speak: "チ", hint: "🍫 チョコ の さいしょの もじ" },
      { char: "ツ", speak: "ツ", hint: "🎄 ツリー の さいしょの もじ" },
      { char: "テ", speak: "テ", hint: "📺 テレビ の さいしょの もじ" },
      { char: "ト", speak: "ト", hint: "🍅 トマト の さいしょの もじ" },
      { char: "ナ", speak: "ナ", hint: "🔪 ナイフ の さいしょの もじ" },
      { char: "ニ", speak: "ニ", hint: "🥕 ニンジン の さいしょの もじ" },
      { char: "ヌ", speak: "ヌ", hint: "🍜 ヌードル の さいしょの もじ" },
      { char: "ネ", speak: "ネ", hint: "👔 ネクタイ の さいしょの もじ" },
      { char: "ノ", speak: "ノ", hint: "📓 ノート の さいしょの もじ" },
      { char: "ハ", speak: "ハ", hint: "🍔 ハンバーガー の さいしょの もじ" },
      { char: "ヒ", speak: "ヒ", hint: "🐣 ヒヨコ の さいしょの もじ" },
      { char: "フ", speak: "フ", hint: "🍴 フォーク の さいしょの もじ" },
      { char: "ヘ", speak: "ヘ", hint: "🚁 ヘリコプター の さいしょの もじ" },
      { char: "ホ", speak: "ホ", hint: "🏨 ホテル の さいしょの もじ" },
      { char: "マ", speak: "マ", hint: "🧣 マフラー の さいしょの もじ" },
      { char: "ミ", speak: "ミ", hint: "🥛 ミルク の さいしょの もじ" },
      { char: "ム", speak: "ム", hint: "🌕 ムーン の さいしょの もじ" },
      { char: "メ", speak: "メ", hint: "🍈 メロン の さいしょの もじ" },
      { char: "モ", speak: "モ", hint: "🐒 モンキー の さいしょの もじ" },
      { char: "ヤ", speak: "ヤ", hint: "🌴 ヤシのき の さいしょの もじ" },
      { char: "ユ", speak: "ユ", hint: "🦄 ユニコーン の さいしょの もじ" },
      { char: "ヨ", speak: "ヨ", hint: "⛵ ヨット の さいしょの もじ" },
      { char: "ラ", speak: "ラ", hint: "🦁 ライオン の さいしょの もじ" },
      { char: "リ", speak: "リ", hint: "🎀 リボン の さいしょの もじ" },
      { char: "ル", speak: "ル", hint: "💎 ルビー の さいしょの もじ" },
      { char: "レ", speak: "レ", hint: "🍋 レモン の さいしょの もじ" },
      { char: "ロ", speak: "ロ", hint: "🚀 ロケット の さいしょの もじ" },
      { char: "ワ", speak: "ワ", hint: "🐊 ワニ の さいしょの もじ" },
      { char: "ヲ", speak: "ヲ", hint: "📖 カタカナ の「を」", exclude: ["オ"] },
      { char: "ン", speak: "ン", hint: "🐼 パンダ の 2ばんめの もじ" }
    ],

    alphabet: [
      { char: "A", speak: "A", hint: "🍎 Apple（アップル）の さいしょ" },
      { char: "B", speak: "B", hint: "🍌 Banana（バナナ）の さいしょ" },
      { char: "C", speak: "C", hint: "🐱 Cat（キャット）の さいしょ" },
      { char: "D", speak: "D", hint: "🐶 Dog（ドッグ）の さいしょ" },
      { char: "E", speak: "E", hint: "🐘 Elephant（エレファント）の さいしょ" },
      { char: "F", speak: "F", hint: "🐟 Fish（フィッシュ）の さいしょ" },
      { char: "G", speak: "G", hint: "🍇 Grape（グレープ）の さいしょ" },
      { char: "H", speak: "H", hint: "🎩 Hat（ハット）の さいしょ" },
      { char: "I", speak: "I", hint: "🍦 Ice cream（アイスクリーム）の さいしょ" },
      { char: "J", speak: "J", hint: "🧃 Juice（ジュース）の さいしょ" },
      { char: "K", speak: "K", hint: "👑 King（キング）の さいしょ" },
      { char: "L", speak: "L", hint: "🦁 Lion（ライオン）の さいしょ" },
      { char: "M", speak: "M", hint: "🌙 Moon（ムーン）の さいしょ" },
      { char: "N", speak: "N", hint: "📓 Notebook（ノートブック）の さいしょ" },
      { char: "O", speak: "O", hint: "🍊 Orange（オレンジ）の さいしょ" },
      { char: "P", speak: "P", hint: "🐼 Panda（パンダ）の さいしょ" },
      { char: "Q", speak: "Q", hint: "👸 Queen（クイーン）の さいしょ" },
      { char: "R", speak: "R", hint: "🐰 Rabbit（ラビット）の さいしょ" },
      { char: "S", speak: "S", hint: "☀️ Sun（サン）の さいしょ" },
      { char: "T", speak: "T", hint: "🐯 Tiger（タイガー）の さいしょ" },
      { char: "U", speak: "U", hint: "☂️ Umbrella（アンブレラ）の さいしょ" },
      { char: "V", speak: "V", hint: "🎻 Violin（バイオリン）の さいしょ" },
      { char: "W", speak: "W", hint: "🐳 Whale（ホエール）の さいしょ" },
      { char: "X", speak: "X", hint: "🎵 Xylophone（もっきん）の さいしょ" },
      { char: "Y", speak: "Y", hint: "⛵ Yacht（ヨット）の さいしょ" },
      { char: "Z", speak: "Z", hint: "🦓 Zebra（ゼブラ）の さいしょ" }
    ],

    kanji3: Array.isArray(window.KANJI3_DATA) ? window.KANJI3_DATA : []
  };

  const ALL_MODES = ["hiragana", "katakana", "alphabet", "kanji3"];

  const MODE_META = {
    hiragana: { label: "ひらがな", lang: "ja-JP", rate: 0.85, pitch: 1.08, isKanji: false },
    katakana: { label: "カタカナ", lang: "ja-JP", rate: 0.85, pitch: 1.08, isKanji: false },
    alphabet: { label: "アルファベット", lang: "en-US", rate: 0.82, pitch: 1.05, isKanji: false },
    kanji3: { label: "かんじ（3ねんせい）", lang: "ja-JP", rate: 0.9, pitch: 1.05, isKanji: true }
  };

  const PRAISE_MESSAGES = [
    "せいかい！ すごいね！",
    "やったね！ ピンポーン！",
    "バッチリ！ かっこいい！",
    "てんさい！ そのちょうし！",
    "はなまる！ よくできたね！",
    "すごいぞー！ だいせいかい！"
  ];

  const WRONG_MESSAGES = [
    "おしい！ もういちど きいてみよう！",
    "ちがうよ〜！ もういっかい チャレンジ！",
    "ドンマイ！ つぎは あたるよ！"
  ];

  const KANJI_WRONG_MESSAGES = [
    "おしい！ もういちど よく みてみよう！",
    "ちがうよ〜！ ヒントも みてみてね！",
    "ドンマイ！ つぎは あたるよ！"
  ];

  const STORAGE_KEY = "moji_quiz_best_streaks_v1";
  const CHAR_STORAGE_KEY = "moji_quiz_character_data_v1";
  const STAMP_STORAGE_KEY = "moji_quiz_stamp_book_v1";
  const RANGE_STORAGE_KEY = "moji_quiz_ranges_v1";
  const STAMP_INTERVAL = 10;
  const STAMPS_PER_PAGE = 10;
  const HIRAGANA_EASY_CHARS = new Set([..."あいうえおかきくけこさしすせそたちつてとなにぬねの"]);

  const CHARACTERS = [
    {
      id: "char1",
      src: "picture/IMG_3011.JPG",
      theme: "theme-coral",
      label: "なかま 1",
      statusText: "✨ なかま 1 が ずっと おうえんするよ！"
    },
    {
      id: "char2",
      src: "picture/IMG_3013.JPG",
      theme: "theme-magenta",
      label: "なかま 2",
      statusText: "⚡ なかま 2 が ずっと おうえんするよ！"
    },
    {
      id: "char3",
      src: "picture/IMG_3014.JPG",
      theme: "theme-green",
      label: "なかま 3",
      statusText: "🍀 なかま 3 が ずっと おうえんするよ！"
    },
    {
      id: "char4",
      src: "picture/IMG_3015.JPG",
      theme: "theme-violet",
      label: "なかま 4",
      statusText: "💜 なかま 4 が ずっと おうえんするよ！"
    },
    {
      id: "char5",
      src: "picture/IMG_3092.JPG",
      theme: "theme-sky",
      label: "なかま 5",
      statusText: "🩵 なかま 5 が ずっと おうえんするよ！"
    },
    {
      id: "char6",
      src: "picture/IMG_3094.JPG",
      theme: "theme-indigo",
      label: "なかま 6",
      statusText: "🏠 なかま 6 が ずっと おうえんするよ！"
    },
    {
      id: "char7",
      src: "picture/IMG_3095.JPG",
      theme: "theme-teal",
      label: "なかま 7",
      statusText: "💚 なかま 7 が ずっと おうえんするよ！"
    },
    {
      id: "char8",
      src: "picture/IMG_3096.JPG",
      theme: "theme-lime",
      label: "なかま 8",
      statusText: "🌟 なかま 8 が ずっと おうえんするよ！"
    },
    {
      id: "char9",
      src: "picture/IMG_2789.JPG",
      theme: "theme-amber",
      label: "なかま 9",
      statusText: "🐤 なかま 9 が ずっと おうえんするよ！"
    },
    {
      id: "char10",
      src: "picture/IMG_2789_1.JPG",
      theme: "theme-emerald",
      label: "なかま 10",
      statusText: "🐢 なかま 10 が ずっと おうえんするよ！"
    }
  ];

  const ALL_THEME_CLASSES = CHARACTERS.map((c) => c.theme);

  // ==========================================
  // 2. App State
  // ==========================================
  const state = {
    mode: null,
    deck: [],
    currentItem: null,
    choices: [],
    streak: 0,
    hadMistake: false,
    isSolved: false,
    sfxEnabled: true,
    bestStreaks: { hiragana: 0, katakana: 0, alphabet: 0, kanji3: 0 },
    voices: [],
    speakTimeoutId: null,
    selectedPartner: "all",
    charQueue: [],
    currentChar: CHARACTERS[0],
    charStars: CHARACTERS.reduce((acc, c) => {
      acc[c.id] = 0;
      return acc;
    }, {}),
    galleryCharId: "char1",
    kanjiStyle: "mix",
    currentKanjiType: null,
    kanjiTypeStreak: 0,
    totalCorrect: 0,
    stamps: [],
    lastEarnedStamp: null,
    stampBookPage: 0,
    selectedStampId: null,
    hiraganaRange: "all",
    alphabetCase: "upper"
  };

  // ==========================================
  // 3. DOM References
  // ==========================================
  const startScreen = document.getElementById("start-screen");
  const quizScreen = document.getElementById("quiz-screen");
  const speechWarning = document.getElementById("speech-warning");

  const partnerAllBtn = document.getElementById("partner-all-btn");
  const partnerGrid = document.getElementById("partner-grid");
  let partnerCards = [];
  const partnerStatus = document.getElementById("partner-status");
  const galleryBtn = document.getElementById("gallery-btn");

  const modeButtons = document.querySelectorAll(".mode-btn");
  const modeRangeBtns = document.querySelectorAll(".mode-range-btn");
  const descHiragana = document.getElementById("desc-hiragana");
  const descAlphabet = document.getElementById("desc-alphabet");
  const iconAlphabet = document.getElementById("icon-alphabet");
  const backBtn = document.getElementById("back-btn");
  const sfxBtn = document.getElementById("sfx-btn");
  const sfxIcon = document.getElementById("sfx-icon");
  const modeBadge = document.getElementById("mode-badge");

  const streakCountEl = document.getElementById("streak-count");
  const bestCountEl = document.getElementById("best-count");
  const streakCardCurrent = document.querySelector(".streak-card.current");

  const mascotBtn = document.getElementById("mascot-btn");
  const mascotImg = document.getElementById("mascot-img");
  const questionPrompt = document.getElementById("question-prompt");
  const speakBtn = document.getElementById("speak-btn");
  const speakLabel = document.getElementById("speak-label");
  const hintBtn = document.getElementById("hint-btn");
  const hintBox = document.getElementById("hint-box");
  const feedbackMsg = document.getElementById("feedback-msg");
  const choicesGrid = document.getElementById("choices-grid");

  const kanjiStyleBar = document.getElementById("kanji-style-bar");
  const kanjiStyleBtns = document.querySelectorAll(".kanji-style-btn");
  const kanjiStage = document.getElementById("kanji-stage");
  const kanjiTypeTag = document.getElementById("kanji-type-tag");
  const kanjiHeroWrap = document.getElementById("kanji-hero-wrap");
  const kanjiHeroChar = document.getElementById("kanji-hero-char");
  const kanjiHeroOkuri = document.getElementById("kanji-hero-okuri");
  const kanjiSentence = document.getElementById("kanji-sentence");

  const celebrationOverlay = document.getElementById("celebration-overlay");
  const celebrationCard = document.getElementById("celebration-card");
  const celebrationCharWrap = document.getElementById("celebration-char-wrap");
  const celebrationCharImg = document.getElementById("celebration-char-img");
  const celebrationStarBadge = document.getElementById("celebration-star-badge");
  const confettiContainer = document.getElementById("confetti-container");
  const answerReveal = document.getElementById("answer-reveal");
  const praiseTitle = document.getElementById("praise-title");
  const praiseSub = document.getElementById("praise-sub");
  const kanjiAnswerInfo = document.getElementById("kanji-answer-info");
  const kanjiAnswerSentence = document.getElementById("kanji-answer-sentence");
  const kanjiAnswerReadings = document.getElementById("kanji-answer-readings");
  const nextBtn = document.getElementById("next-btn");

  const galleryOverlay = document.getElementById("gallery-overlay");
  const galleryCloseBtn = document.getElementById("gallery-close-btn");
  const galleryStage = document.getElementById("gallery-stage");
  const galleryMainImg = document.getElementById("gallery-main-img");
  const galleryMainStars = document.getElementById("gallery-main-stars");
  const galleryThumbs = document.getElementById("gallery-thumbs");
  let galleryThumbBtns = [];
  const gallerySelectBtn = document.getElementById("gallery-select-btn");

  const openStampBookBtn = document.getElementById("open-stamp-book-btn");
  const startStampSummary = document.getElementById("start-stamp-summary");
  const startStampBarFill = document.getElementById("start-stamp-bar-fill");

  const quizStampBar = document.getElementById("quiz-stamp-bar");
  const quizStampCount = document.getElementById("quiz-stamp-count");
  const quizStampDots = document.getElementById("quiz-stamp-dots");
  const quizStampRemain = document.getElementById("quiz-stamp-remain");

  const stampRewardBox = document.getElementById("stamp-reward-box");
  const stampRewardSeal = document.getElementById("stamp-reward-seal");
  const stampRewardImg = document.getElementById("stamp-reward-img");
  const stampRewardMsg = document.getElementById("stamp-reward-msg");
  const celebrationStampBtn = document.getElementById("celebration-stamp-btn");
  const celebrationStampHint = document.getElementById("celebration-stamp-hint");

  const stampBookOverlay = document.getElementById("stamp-book-overlay");
  const stampBookCloseBtn = document.getElementById("stamp-book-close-btn");
  const stampTotalCorrect = document.getElementById("stamp-total-correct");
  const stampTotalCount = document.getElementById("stamp-total-count");
  const stampNextLabel = document.getElementById("stamp-next-label");
  const stampNextFraction = document.getElementById("stamp-next-fraction");
  const stampProgressFill = document.getElementById("stamp-progress-fill");
  const stampPageLabel = document.getElementById("stamp-page-label");
  const stampPageBadge = document.getElementById("stamp-page-badge");
  const stampGrid = document.getElementById("stamp-grid");
  const stampDetailMsg = document.getElementById("stamp-detail-msg");
  const stampPrevPageBtn = document.getElementById("stamp-prev-page");
  const stampNextPageBtn = document.getElementById("stamp-next-page");
  const stampPagerNum = document.getElementById("stamp-pager-num");

  // ==========================================
  // 4. LocalStorage Helper
  // ==========================================
  function loadBestStreaks() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        state.bestStreaks = {
          hiragana: Number(parsed.hiragana) || 0,
          katakana: Number(parsed.katakana) || 0,
          alphabet: Number(parsed.alphabet) || 0,
          kanji3: Number(parsed.kanji3) || 0
        };
      }
    } catch (_) {
      // Ignore storage errors in restricted environments
    }
    updateStartBestBadges();
  }

  function saveBestStreaks() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.bestStreaks));
    } catch (_) {
      // Ignore storage errors
    }
    updateStartBestBadges();
  }

  function updateStartBestBadges() {
    for (const mode of ALL_MODES) {
      const el = document.getElementById(`best-${mode}`);
      if (el) {
        el.textContent = `さいこう ${state.bestStreaks[mode] || 0}かい`;
      }
    }
  }

  function loadCharacterData() {
    try {
      const saved = localStorage.getItem(CHAR_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.stars && typeof parsed.stars === "object") {
          for (const char of CHARACTERS) {
            state.charStars[char.id] = Number(parsed.stars[char.id]) || 0;
          }
        }
        if (
          parsed.selectedPartner === "all" ||
          CHARACTERS.some((c) => c.id === parsed.selectedPartner)
        ) {
          state.selectedPartner = parsed.selectedPartner;
        }
      }
    } catch (_) {
      // Ignore storage errors
    }
    updatePartnerUI();
  }

  function saveCharacterData() {
    try {
      localStorage.setItem(
        CHAR_STORAGE_KEY,
        JSON.stringify({
          selectedPartner: state.selectedPartner,
          stars: state.charStars
        })
      );
    } catch (_) {
      // Ignore storage errors
    }
    updatePartnerUI();
  }

  function loadStampData() {
    try {
      const saved = localStorage.getItem(STAMP_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const total = Math.max(0, Math.floor(Number(parsed.totalCorrect) || 0));
        const validStamps = Array.isArray(parsed.stamps)
          ? parsed.stamps
              .filter((s) => s && typeof s === "object" && CHARACTERS.some((c) => c.id === s.charId))
              .map((s, idx) => ({
                id: typeof s.id === "string" ? s.id : `stamp-${idx + 1}`,
                charId: s.charId,
                earnedAt: typeof s.earnedAt === "string" ? s.earnedAt : "",
                milestone: Number(s.milestone) || (idx + 1) * STAMP_INTERVAL,
                mode: typeof s.mode === "string" ? s.mode : "hiragana"
              }))
          : [];
        state.totalCorrect = Math.max(total, validStamps.length * STAMP_INTERVAL);
        state.stamps = validStamps;
      }
    } catch (_) {
      // Ignore storage errors
    }
    updateStampProgressUI(false);
  }

  function saveStampData() {
    try {
      localStorage.setItem(
        STAMP_STORAGE_KEY,
        JSON.stringify({
          totalCorrect: state.totalCorrect,
          stamps: state.stamps
        })
      );
    } catch (_) {
      // Ignore storage errors
    }
  }

  function loadRangeSettings() {
    try {
      const saved = localStorage.getItem(RANGE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.hiraganaRange === "easy" || parsed.hiraganaRange === "all") {
          state.hiraganaRange = parsed.hiraganaRange;
        }
        if (parsed.alphabetCase === "upper" || parsed.alphabetCase === "lower") {
          state.alphabetCase = parsed.alphabetCase;
        }
      }
    } catch (_) {
      // Ignore storage errors
    }
    updateRangeUI();
  }

  function saveRangeSettings() {
    try {
      localStorage.setItem(
        RANGE_STORAGE_KEY,
        JSON.stringify({
          hiraganaRange: state.hiraganaRange,
          alphabetCase: state.alphabetCase
        })
      );
    } catch (_) {
      // Ignore storage errors
    }
    updateRangeUI();
  }

  function updateRangeUI() {
    modeRangeBtns.forEach((btn) => {
      const group = btn.dataset.rangeGroup;
      const value = btn.dataset.rangeValue;
      const isActive =
        (group === "hiragana" && value === state.hiraganaRange) ||
        (group === "alphabet" && value === state.alphabetCase);
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    if (descHiragana) {
      descHiragana.textContent =
        state.hiraganaRange === "easy"
          ? "あ〜の（かんたん 25もじ）"
          : "あ〜ん（ぜんぶ 46もじ）";
    }
    if (descAlphabet) {
      descAlphabet.textContent =
        state.alphabetCase === "lower"
          ? "a・b・c・d・e（こもじ）"
          : "A・B・C・D・E（おおもじ）";
    }
    if (iconAlphabet) {
      iconAlphabet.textContent = state.alphabetCase === "lower" ? "a" : "A";
    }
  }

  function getActiveDataset(mode) {
    const base = DATASETS[mode] || [];
    if (mode === "hiragana" && state.hiraganaRange === "easy") {
      return base.filter((item) => HIRAGANA_EASY_CHARS.has(item.char));
    }
    if (mode === "alphabet" && state.alphabetCase === "lower") {
      return base.map((item) => ({
        ...item,
        char: item.char.toLowerCase(),
        hint: item.hint.replace(/[A-Z]/g, (ch) => ch.toLowerCase())
      }));
    }
    return base;
  }

  function getModeBadgeLabel(mode) {
    if (mode === "hiragana") {
      return state.hiraganaRange === "easy" ? "ひらがな（あ〜な行）" : "ひらがな";
    }
    if (mode === "alphabet") {
      return state.alphabetCase === "lower" ? "abc（こもじ）" : "ABC（おおもじ）";
    }
    return MODE_META[mode] ? MODE_META[mode].label : "";
  }

  function pickRewardStampCharacter() {
    const counts = {};
    CHARACTERS.forEach((c) => {
      counts[c.id] = 0;
    });
    state.stamps.forEach((s) => {
      if (typeof counts[s.charId] === "number") {
        counts[s.charId] += 1;
      }
    });
    const minCount = Math.min(...Object.values(counts));
    const pool = CHARACTERS.filter((c) => counts[c.id] === minCount);
    return pool[Math.floor(Math.random() * pool.length)] || CHARACTERS[0];
  }

  function recordCorrectForStamp() {
    state.totalCorrect += 1;
    let earnedStamp = null;
    if (state.totalCorrect % STAMP_INTERVAL === 0) {
      const char = pickRewardStampCharacter();
      earnedStamp = {
        id: `stamp-${state.stamps.length + 1}`,
        charId: char.id,
        earnedAt: new Date().toISOString(),
        milestone: state.totalCorrect,
        mode: state.mode || "hiragana"
      };
      state.stamps.push(earnedStamp);
    }
    state.lastEarnedStamp = earnedStamp;
    saveStampData();
    updateStampProgressUI(true);
    return earnedStamp;
  }

  function updateStampProgressUI(justIncremented) {
    const count = state.stamps.length;
    const mod = state.totalCorrect % STAMP_INTERVAL;
    const isJustEarned = justIncremented && state.totalCorrect > 0 && mod === 0;
    const filledDots = isJustEarned ? STAMP_INTERVAL : mod;
    const remain = mod === 0 ? STAMP_INTERVAL : STAMP_INTERVAL - mod;
    const percent = (mod / STAMP_INTERVAL) * 100;

    if (startStampSummary) {
      startStampSummary.textContent = `スタンプ ${count}こ ・ つぎまで あと ${remain}もん`;
    }
    if (startStampBarFill) {
      startStampBarFill.style.width = `${percent}%`;
    }

    if (quizStampCount) {
      quizStampCount.textContent = `${count}こ`;
    }
    if (quizStampRemain) {
      quizStampRemain.textContent = isJustEarned ? "スタンプ GET!" : `あと ${remain}もん`;
    }
    if (quizStampDots) {
      quizStampDots.innerHTML = "";
      for (let i = 0; i < STAMP_INTERVAL; i++) {
        const dot = document.createElement("span");
        let cls = "stamp-dot";
        if (i < filledDots) {
          cls += " filled";
          if (justIncremented && i === filledDots - 1) {
            cls += " just-filled";
          }
        }
        dot.className = cls;
        quizStampDots.appendChild(dot);
      }
    }
  }

  function preloadCharacterImages() {
    CHARACTERS.forEach((char) => {
      const img = new Image();
      img.src = char.src;
    });
  }

  function getCharacterById(id) {
    return CHARACTERS.find((c) => c.id === id) || CHARACTERS[0];
  }

  function applyThemeClass(el, theme) {
    if (!el) return;
    el.classList.remove(...ALL_THEME_CLASSES);
    el.classList.add(theme);
  }

  function triggerOneShotAnimation(el, className) {
    if (!el) return;
    el.classList.remove(className);
    void el.offsetWidth;
    el.classList.add(className);
    el.addEventListener(
      "animationend",
      () => {
        el.classList.remove(className);
      },
      { once: true }
    );
  }

  function buildCharacterUI() {
    partnerGrid.innerHTML = "";
    galleryThumbs.innerHTML = "";
    partnerCards = [];
    galleryThumbBtns = [];

    CHARACTERS.forEach((char, idx) => {
      // Start screen partner card
      const card = document.createElement("button");
      card.type = "button";
      card.className = `partner-card ${char.theme}`;
      card.dataset.charId = char.id;
      card.setAttribute("aria-pressed", "false");
      card.setAttribute("aria-label", `${char.label} をえらぶ`);

      const imgWrap = document.createElement("span");
      imgWrap.className = "partner-img-wrap";
      const img = document.createElement("img");
      img.src = char.src;
      img.alt = char.label;
      img.className = "partner-thumb";
      img.decoding = "async";
      imgWrap.appendChild(img);

      const stars = document.createElement("span");
      stars.className = "partner-stars";
      stars.id = `stars-${char.id}`;
      stars.textContent = "⭐ 0";

      card.appendChild(imgWrap);
      card.appendChild(stars);
      card.addEventListener("click", () => {
        playMascotChirp();
        state.selectedPartner = char.id;
        saveCharacterData();
        triggerOneShotAnimation(card, "bounce");
      });

      partnerGrid.appendChild(card);
      partnerCards.push(card);

      // Gallery thumbnail button
      const thumb = document.createElement("button");
      thumb.type = "button";
      thumb.className = `gallery-thumb-btn ${char.theme}${idx === 0 ? " active" : ""}`;
      thumb.dataset.charId = char.id;
      thumb.setAttribute("aria-label", `${char.label} をみる`);

      const thumbImg = document.createElement("img");
      thumbImg.src = char.src;
      thumbImg.alt = char.label;
      thumbImg.decoding = "async";
      thumb.appendChild(thumbImg);

      thumb.addEventListener("click", () => {
        playTapSound();
        renderGalleryCharacter(char.id, true);
      });

      galleryThumbs.appendChild(thumb);
      galleryThumbBtns.push(thumb);
    });
  }

  function updatePartnerUI() {
    const isAll = state.selectedPartner === "all";
    partnerAllBtn.classList.toggle("active", isAll);
    partnerAllBtn.setAttribute("aria-pressed", String(isAll));

    partnerCards.forEach((card) => {
      const id = card.dataset.charId;
      const isSelected = !isAll && state.selectedPartner === id;
      card.classList.toggle("selected", isSelected);
      card.classList.toggle("dimmed", !isAll && !isSelected);
      card.setAttribute("aria-pressed", String(isSelected));

      const starEl = document.getElementById(`stars-${id}`);
      if (starEl) {
        starEl.textContent = `⭐ ${state.charStars[id] || 0}`;
      }
    });

    if (isAll) {
      partnerStatus.textContent = "✨ みんなで こうたいして おうえんするよ！";
    } else {
      const partner = getCharacterById(state.selectedPartner);
      partnerStatus.textContent = partner.statusText;
    }
  }

  function pickQuestionCharacter() {
    if (state.selectedPartner !== "all") {
      return getCharacterById(state.selectedPartner);
    }
    if (state.charQueue.length === 0) {
      const shuffled = shuffleArray(CHARACTERS);
      if (state.currentChar && shuffled.length > 1 && shuffled[0].id === state.currentChar.id) {
        [shuffled[0], shuffled[shuffled.length - 1]] = [shuffled[shuffled.length - 1], shuffled[0]];
      }
      state.charQueue = shuffled;
    }
    return state.charQueue.shift();
  }

  function updateQuizMascot(char, animate) {
    state.currentChar = char;
    mascotImg.src = char.src;
    mascotImg.alt = char.label;
    applyThemeClass(mascotBtn, char.theme);
    mascotBtn.classList.remove("encourage");
    if (animate) {
      triggerOneShotAnimation(mascotBtn, "hop");
    }
  }

  // ==========================================
  // 5. Web Audio API Sound Effects
  // ==========================================
  let audioCtx = null;

  function withAudioContext(callback) {
    if (!state.sfxEnabled) return;
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx
        .resume()
        .then(() => callback(audioCtx))
        .catch(() => {});
    } else {
      callback(audioCtx);
    }
  }

  function scheduleTone(ctx, freq, startOffset, duration, type = "sine", volume = 0.18) {
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  function playTone(freq, startOffset, duration, type = "sine", volume = 0.18) {
    withAudioContext((ctx) => {
      scheduleTone(ctx, freq, startOffset, duration, type, volume);
    });
  }

  function scheduleChimeNote(ctx, freq, startOffset, duration, volume) {
    // Clear bell/chime timbre: fundamental + warm sub-octave + subtle sparkle harmonic
    scheduleTone(ctx, freq, startOffset, duration, "sine", volume);
    scheduleTone(ctx, freq * 0.5, startOffset, duration * 0.72, "triangle", volume * 0.42);
    scheduleTone(ctx, freq * 2, startOffset, duration * 0.4, "sine", volume * 0.18);
  }

  function scheduleSoftBuzzer(ctx, startOffset, duration, startFreq, endFreq, volume) {
    const now = ctx.currentTime + startOffset;
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    const oscMain = ctx.createOscillator();
    const oscSub = ctx.createOscillator();

    // Low-pass filter rounds off harsh harmonics for a gentle, kid-friendly "bu-bu"
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(440, now);
    filter.Q.setValueAtTime(1.1, now);

    oscMain.type = "sawtooth";
    oscMain.frequency.setValueAtTime(startFreq, now);
    oscMain.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

    oscSub.type = "triangle";
    oscSub.frequency.setValueAtTime(startFreq * 0.5, now);
    oscSub.frequency.exponentialRampToValueAtTime(endFreq * 0.5, now + duration);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.55, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.018);
    gain.gain.setValueAtTime(volume * 0.9, now + Math.max(0.03, duration - 0.05));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    oscMain.connect(filter);
    oscSub.connect(subGain);
    subGain.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    oscMain.start(now);
    oscSub.start(now);
    oscMain.stop(now + duration + 0.03);
    oscSub.stop(now + duration + 0.03);
  }

  function playTapSound() {
    playTone(587.33, 0, 0.08, "triangle", 0.12);
  }

  function playMascotChirp() {
    withAudioContext((ctx) => {
      scheduleTone(ctx, 523.25, 0.0, 0.09, "sine", 0.14);
      scheduleTone(ctx, 783.99, 0.07, 0.14, "triangle", 0.15);
    });
  }

  function playCorrectSound(isMilestone) {
    withAudioContext((ctx) => {
      // Classic bright "Pin-Pon!" quiz chime (E6 -> C6)
      scheduleChimeNote(ctx, 1318.51, 0.0, 0.24, 0.2);   // Pin (E6)
      scheduleChimeNote(ctx, 1046.5, 0.14, 0.62, 0.23);  // Poon (C6)

      if (isMilestone) {
        // Extra celebratory sparkle arpeggio for streak milestones
        scheduleChimeNote(ctx, 1318.51, 0.34, 0.2, 0.14); // E6
        scheduleChimeNote(ctx, 1567.98, 0.43, 0.24, 0.15); // G6
        scheduleChimeNote(ctx, 2093.0, 0.53, 0.45, 0.16);  // C7
      }
    });
  }

  function playWrongSound() {
    withAudioContext((ctx) => {
      // Gentle, rounded "Bu-Buu" buzzer without harshness
      scheduleSoftBuzzer(ctx, 0.0, 0.13, 196, 186, 0.18);  // Bu
      scheduleSoftBuzzer(ctx, 0.17, 0.27, 178, 156, 0.19); // Buu
    });
  }

  // ==========================================
  // 6. Web Speech API Manager
  // ==========================================
  const hasSpeechSupport = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

  function loadVoices() {
    if (!hasSpeechSupport) return;
    state.voices = window.speechSynthesis.getVoices() || [];
  }

  if (hasSpeechSupport) {
    loadVoices();
    if (typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  } else {
    speechWarning.classList.remove("hidden");
  }

  function pickVoice(langPrefix) {
    if (!state.voices.length) {
      loadVoices();
    }
    const exact = state.voices.find((v) => v.lang && v.lang.toLowerCase() === langPrefix.toLowerCase());
    if (exact) return exact;
    const base = langPrefix.split("-")[0].toLowerCase();
    return state.voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(base)) || null;
  }

  function stopSpeakingVisual() {
    speakBtn.classList.remove("speaking");
    mascotBtn.classList.remove("talking");
    if (state.speakTimeoutId) {
      clearTimeout(state.speakTimeoutId);
      state.speakTimeoutId = null;
    }
  }

  function speakCurrentQuestion() {
    if (!state.currentItem || !state.mode) return;

    if (!hasSpeechSupport) {
      showHint();
      return;
    }

    const meta = MODE_META[state.mode];
    const synth = window.speechSynthesis;

    try {
      synth.cancel();
    } catch (_) {
      // Ignore cancel errors
    }

    stopSpeakingVisual();

    const utterance = new SpeechSynthesisUtterance(state.currentItem.speak);
    utterance.lang = meta.lang;
    utterance.rate = meta.rate;
    utterance.pitch = meta.pitch;
    utterance.volume = 1.0;

    const voice = pickVoice(meta.lang);
    if (voice) {
      utterance.voice = voice;
    }

    speakBtn.classList.add("speaking");
    mascotBtn.classList.remove("hop", "encourage");
    mascotBtn.classList.add("talking");

    utterance.onend = stopSpeakingVisual;
    utterance.onerror = stopSpeakingVisual;

    // Fallback timer in case mobile browsers fail to fire onend
    state.speakTimeoutId = setTimeout(stopSpeakingVisual, meta.isKanji ? 4200 : 2000);

    try {
      synth.speak(utterance);
    } catch (_) {
      stopSpeakingVisual();
    }
  }

  // ==========================================
  // 7. Quiz Logic
  // ==========================================
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function refillDeck() {
    const items = getActiveDataset(state.mode);
    const shuffled = shuffleArray(items);
    // Avoid immediate back-to-back repeat across deck boundaries
    if (state.currentItem && shuffled.length > 1 && shuffled[0].char === state.currentItem.char) {
      [shuffled[0], shuffled[shuffled.length - 1]] = [shuffled[shuffled.length - 1], shuffled[0]];
    }
    state.deck = shuffled;
  }

  function isKanjiMode() {
    return Boolean(state.mode && MODE_META[state.mode] && MODE_META[state.mode].isKanji);
  }

  function canSpeakCurrentQuestion() {
    if (!state.currentItem || !state.mode) return false;
    if (isKanjiMode() && state.currentKanjiType === "reading") return false;
    return true;
  }

  function kataToHira(str) {
    return str.replace(/[\u30a1-\u30f6]/g, (ch) =>
      String.fromCharCode(ch.charCodeAt(0) - 0x60)
    );
  }

  function extractNormalizedReadings(item) {
    const set = new Set();
    if (item.reading) {
      set.add(kataToHira(item.reading));
      if (item.okuri) {
        set.add(kataToHira(item.reading + item.okuri));
      }
    }
    if (item.readings) {
      item.readings.split("・").forEach((part) => {
        const clean = kataToHira(part).trim();
        if (!clean) return;
        const base = clean.replace(/\([^)]*\)/g, "");
        const full = clean.replace(/[()]/g, "");
        if (base) set.add(base);
        if (full) set.add(full);
      });
    }
    return set;
  }

  function pickNextKanjiType() {
    if (state.kanjiStyle === "reading" || state.kanjiStyle === "kanji") {
      state.kanjiTypeStreak = 0;
      return state.kanjiStyle;
    }
    // Mix mode: random with max 2 consecutive questions of the same type
    let nextType = Math.random() < 0.5 ? "reading" : "kanji";
    if (state.currentKanjiType && nextType === state.currentKanjiType && state.kanjiTypeStreak >= 2) {
      nextType = nextType === "reading" ? "kanji" : "reading";
    }
    state.kanjiTypeStreak = nextType === state.currentKanjiType ? state.kanjiTypeStreak + 1 : 1;
    return nextType;
  }

  function updateKanjiStyleUI() {
    kanjiStyleBtns.forEach((btn) => {
      const active = btn.dataset.style === state.kanjiStyle;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function buildKanjiChoices(target, type) {
    if (type === "reading") {
      const correctText = target.reading + (target.okuri || "");
      const used = new Set([correctText]);
      const distractors = [];

      for (const w of target.wrongReadings || []) {
        if (w && !used.has(w)) {
          used.add(w);
          distractors.push(w);
        }
        if (distractors.length === 3) break;
      }

      // Safety fallback if fewer than 3 wrongReadings
      if (distractors.length < 3) {
        const fallbackPool = shuffleArray(DATASETS[state.mode]);
        for (const item of fallbackPool) {
          const text = item.reading + (item.okuri || "");
          if (text && !used.has(text)) {
            used.add(text);
            distractors.push(text);
          }
          if (distractors.length === 3) break;
        }
      }

      return shuffleArray([
        { label: correctText, isCorrect: true },
        ...distractors.map((text) => ({ label: text, isCorrect: false }))
      ]);
    }

    // type === "kanji": avoid homophones in distractors
    const targetReading = kataToHira(target.reading);
    const targetFull = kataToHira(target.reading + (target.okuri || ""));
    const candidates = DATASETS[state.mode].filter((item) => {
      if (item.char === target.char) return false;
      const itemReadings = extractNormalizedReadings(item);
      if (itemReadings.has(targetReading) || itemReadings.has(targetFull)) return false;
      return true;
    });

    const distractors = shuffleArray(candidates).slice(0, 3);
    return shuffleArray([
      { label: target.char, isCorrect: true },
      ...distractors.map((item) => ({ label: item.char, isCorrect: false }))
    ]);
  }

  function renderKanjiStage(target, type) {
    kanjiSentence.innerHTML = "";

    if (type === "reading") {
      questionPrompt.textContent = "あかい かんじは なんて よむかな？";
      kanjiTypeTag.textContent = "📖 よみかた クイズ";
      kanjiTypeTag.className = "kanji-type-tag type-reading";

      kanjiHeroWrap.classList.remove("hidden");
      kanjiHeroChar.textContent = target.char;
      kanjiHeroOkuri.textContent = target.okuri || "";

      if (target.before) {
        kanjiSentence.appendChild(document.createTextNode(target.before));
      }
      const kanjiSpan = document.createElement("span");
      kanjiSpan.className = "kanji-highlight";
      kanjiSpan.textContent = target.char;
      kanjiSentence.appendChild(kanjiSpan);

      if (target.okuri) {
        const okuriSpan = document.createElement("span");
        okuriSpan.className = "kanji-highlight-okuri";
        okuriSpan.textContent = target.okuri;
        kanjiSentence.appendChild(okuriSpan);
      }
      if (target.after) {
        kanjiSentence.appendChild(document.createTextNode(target.after));
      }

      speakBtn.classList.add("hidden");
    } else {
      questionPrompt.textContent = "［　］に はいる かんじは どれかな？";
      kanjiTypeTag.textContent = "✏️ かんじえらび クイズ";
      kanjiTypeTag.className = "kanji-type-tag type-kanji";

      kanjiHeroWrap.classList.add("hidden");

      if (target.before) {
        kanjiSentence.appendChild(document.createTextNode(target.before));
      }
      const blankSpan = document.createElement("span");
      blankSpan.className = "kanji-blank";
      blankSpan.textContent = target.reading;
      kanjiSentence.appendChild(blankSpan);

      if (target.okuri) {
        kanjiSentence.appendChild(document.createTextNode(target.okuri));
      }
      if (target.after) {
        kanjiSentence.appendChild(document.createTextNode(target.after));
      }

      speakBtn.classList.remove("hidden");
      speakLabel.textContent = "ぶんを よみあげる";
    }
  }

  function startMode(mode) {
    playTapSound();
    state.mode = mode;
    state.streak = 0;
    state.currentItem = null;
    state.deck = [];
    state.charQueue = [];
    state.currentKanjiType = null;
    state.kanjiTypeStreak = 0;

    const meta = MODE_META[mode];
    modeBadge.textContent = getModeBadgeLabel(mode);
    modeBadge.className = `mode-badge ${mode}`;

    kanjiStyleBar.classList.toggle("hidden", !meta.isKanji);
    kanjiStage.classList.toggle("hidden", !meta.isKanji);
    if (meta.isKanji) {
      updateKanjiStyleUI();
    } else {
      questionPrompt.textContent = "きこえた もじは どれかな？";
      speakBtn.classList.remove("hidden");
      speakLabel.textContent = "もじを よみあげる";
    }

    updateStreakUI(false);

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    loadNextQuestion();
  }

  function returnToHome() {
    playTapSound();
    if (hasSpeechSupport) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
    stopSpeakingVisual();
    hideCelebration();

    quizScreen.classList.remove("active");
    startScreen.classList.add("active");
    closeStampBook();
    updateStartBestBadges();
    updatePartnerUI();
    updateStampProgressUI(false);
  }

  function loadNextQuestion() {
    hideCelebration();
    state.lastEarnedStamp = null;
    updateStampProgressUI(false);
    if (hasSpeechSupport) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
    stopSpeakingVisual();

    if (state.deck.length === 0) {
      refillDeck();
    }

    const target = state.deck.shift();
    state.currentItem = target;
    state.hadMistake = false;
    state.isSolved = false;

    if (isKanjiMode()) {
      state.currentKanjiType = pickNextKanjiType();
      state.choices = buildKanjiChoices(target, state.currentKanjiType);
      renderKanjiStage(target, state.currentKanjiType);
    } else {
      state.currentKanjiType = null;
      // Pick 3 distractors excluding target and homophone exclusions
      const excludedChars = new Set([target.char, ...(target.exclude || [])]);
      const candidates = getActiveDataset(state.mode).filter((item) => {
        if (excludedChars.has(item.char)) return false;
        if (item.exclude && item.exclude.includes(target.char)) return false;
        return true;
      });

      const distractors = shuffleArray(candidates).slice(0, 3);
      state.choices = shuffleArray([
        { label: target.char, isCorrect: true },
        ...distractors.map((item) => ({ label: item.char, isCorrect: false }))
      ]);
    }

    // Reset question UI
    hintBox.classList.add("hidden");
    hintBox.textContent = "";
    feedbackMsg.textContent = "";

    const nextChar = pickQuestionCharacter();
    updateQuizMascot(nextChar, true);

    renderChoices();

    // Speak immediately inside the user gesture so iOS/iPad Safari allows audio reliably
    if (quizScreen.classList.contains("active") && !state.isSolved && canSpeakCurrentQuestion()) {
      speakCurrentQuestion();
    }
  }

  function renderChoices() {
    choicesGrid.innerHTML = "";
    const isReadingChoice = isKanjiMode() && state.currentKanjiType === "reading";

    state.choices.forEach((choice, index) => {
      const btn = document.createElement("button");
      btn.type = "button";

      let cls = `choice-btn color-${index}`;
      if (isReadingChoice) {
        const len = Math.min(Math.max(choice.label.length, 1), 5);
        cls += ` choice-text len-${len}`;
      }
      btn.className = cls;
      btn.textContent = choice.label;
      btn.setAttribute("aria-label", `せんたくし ${choice.label}`);
      btn.addEventListener("click", () => handleChoiceClick(choice, btn));
      choicesGrid.appendChild(btn);
    });
  }

  function showHint() {
    if (!state.currentItem) return;
    playTapSound();
    triggerOneShotAnimation(mascotBtn, "hop");
    hintBox.textContent = state.currentItem.hint;
    hintBox.classList.remove("hidden");
  }

  function updateStreakUI(animate) {
    streakCountEl.textContent = String(state.streak);
    bestCountEl.textContent = String(state.bestStreaks[state.mode] || 0);

    if (animate) {
      streakCardCurrent.classList.remove("streak-bump");
      void streakCardCurrent.offsetWidth; // Trigger reflow for animation replay
      streakCardCurrent.classList.add("streak-bump");
    }
  }

  function handleChoiceClick(choice, btn) {
    if (state.isSolved || btn.disabled) return;

    if (hasSpeechSupport) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
    stopSpeakingVisual();

    if (choice.isCorrect) {
      // Correct!
      state.isSolved = true;
      btn.classList.add("correct");
      feedbackMsg.textContent = "";

      // Disable all choice buttons temporarily
      const allBtns = choicesGrid.querySelectorAll(".choice-btn");
      allBtns.forEach((b) => {
        b.disabled = true;
      });

      let isMilestone = false;
      if (!state.hadMistake) {
        state.streak += 1;
        if (state.streak > state.bestStreaks[state.mode]) {
          state.bestStreaks[state.mode] = state.streak;
          saveBestStreaks();
        }
        isMilestone = state.streak > 0 && state.streak % 5 === 0;
        updateStreakUI(true);
      }

      const earnedStamp = recordCorrectForStamp();
      const bigCelebrate = isMilestone || Boolean(earnedStamp);

      playCorrectSound(bigCelebrate);
      spawnButtonBurst(btn, bigCelebrate ? 30 : 20);

      setTimeout(() => {
        showCelebration(isMilestone, earnedStamp);
      }, 260);
    } else {
      // Wrong choice: gentle encouragement and streak reset
      btn.disabled = true;
      btn.classList.add("wrong");
      state.hadMistake = true;

      if (state.streak !== 0) {
        state.streak = 0;
        updateStreakUI(false);
      }

      playWrongSound();
      triggerOneShotAnimation(mascotBtn, "encourage");
      const pool = isKanjiMode() && state.currentKanjiType === "reading"
        ? KANJI_WRONG_MESSAGES
        : WRONG_MESSAGES;
      const msg = pool[Math.floor(Math.random() * pool.length)];
      feedbackMsg.textContent = msg;
    }
  }

  // ==========================================
  // 8. Celebration Overlay, Gallery & Confetti
  // ==========================================
  function showCelebration(isMilestone, earnedStamp = null) {
    answerReveal.textContent = state.currentItem.char;

    const celebrateChar =
      isMilestone && state.selectedPartner === "all"
        ? getCharacterById("char2")
        : state.currentChar || CHARACTERS[0];

    const starGain = isMilestone ? 2 : 1;
    state.charStars[celebrateChar.id] = (state.charStars[celebrateChar.id] || 0) + starGain;
    saveCharacterData();

    celebrationCharImg.src = celebrateChar.src;
    celebrationCharImg.alt = celebrateChar.label;
    applyThemeClass(celebrationCharWrap, celebrateChar.theme);
    celebrationStarBadge.textContent = isMilestone ? `🌟 +${starGain}` : `⭐ +${starGain}`;
    celebrationCard.classList.toggle("milestone", isMilestone || Boolean(earnedStamp));

    // Re-trigger celebration character animation cleanly
    celebrationCharWrap.style.animation = "none";
    void celebrationCharWrap.offsetWidth;
    celebrationCharWrap.style.animation = "";

    if (state.hadMistake) {
      praiseTitle.textContent = "せいかい！ みつけたね！";
      praiseSub.textContent = "つぎは いっぱつで あてよう！";
    } else if (isMilestone) {
      praiseTitle.textContent = `🎉 ${state.streak}れんぞく せいかい！`;
      praiseSub.textContent = "はなまる マスター！ すごいぞー！";
    } else {
      const msg = PRAISE_MESSAGES[Math.floor(Math.random() * PRAISE_MESSAGES.length)];
      praiseTitle.textContent = msg;
      praiseSub.textContent = `🌟 いま ${state.streak}かい れんぞく せいかい！`;
    }

    if (isKanjiMode() && state.currentItem) {
      const item = state.currentItem;
      kanjiAnswerSentence.innerHTML = "";
      if (item.before) {
        kanjiAnswerSentence.appendChild(document.createTextNode(item.before));
      }
      const strong = document.createElement("strong");
      strong.textContent = item.char;
      kanjiAnswerSentence.appendChild(strong);
      if (item.okuri) {
        kanjiAnswerSentence.appendChild(document.createTextNode(item.okuri));
      }
      if (item.after) {
        kanjiAnswerSentence.appendChild(document.createTextNode(item.after));
      }
      kanjiAnswerReadings.textContent = `よみかた：${item.readings}`;
      kanjiAnswerInfo.classList.remove("hidden");
    } else {
      kanjiAnswerInfo.classList.add("hidden");
    }

    if (earnedStamp) {
      const stampChar = getCharacterById(earnedStamp.charId);
      stampRewardImg.src = stampChar.src;
      stampRewardImg.alt = stampChar.label;
      applyThemeClass(stampRewardSeal, stampChar.theme);
      // Replay stamp-press animation cleanly
      stampRewardSeal.style.animation = "none";
      void stampRewardSeal.offsetWidth;
      stampRewardSeal.style.animation = "";

      stampRewardMsg.textContent = `${state.stamps.length}こめの スタンプを ゲット！（ぜんぶで ${earnedStamp.milestone}もん せいかい）`;
      stampRewardBox.classList.remove("hidden");
      celebrationStampHint.classList.add("hidden");
    } else {
      stampRewardBox.classList.add("hidden");
      const mod = state.totalCorrect % STAMP_INTERVAL;
      const remain = mod === 0 ? STAMP_INTERVAL : STAMP_INTERVAL - mod;
      celebrationStampHint.textContent = `💮 つぎの スタンプまで あと ${remain}もん！`;
      celebrationStampHint.classList.remove("hidden");
    }

    // Re-trigger SVG animation by replacing inner SVG clone
    const hanamaruSvg = celebrationOverlay.querySelector(".hanamaru-svg");
    if (hanamaruSvg) {
      const clone = hanamaruSvg.cloneNode(true);
      hanamaruSvg.parentNode.replaceChild(clone, hanamaruSvg);
    }

    celebrationOverlay.classList.remove("hidden");
    spawnConfetti(isMilestone || earnedStamp ? 76 : 46);

    nextBtn.focus();
  }

  function formatStampDate(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return `${d.getMonth() + 1}/${d.getDate()}`;
  }

  function formatStampDetail(stamp, index) {
    const modeLabel = MODE_META[stamp.mode] ? MODE_META[stamp.mode].label : "クイズ";
    const dateStr = formatStampDate(stamp.earnedAt);
    const parts = [`💮 ${index + 1}こめ（${stamp.milestone}もん せいかい）`, modeLabel];
    if (dateStr) parts.push(`${dateStr} ゲット！`);
    return parts.join(" ・ ");
  }

  function getTotalStampPages() {
    return Math.max(1, Math.floor(state.stamps.length / STAMPS_PER_PAGE) + 1);
  }

  function renderStampBook() {
    const count = state.stamps.length;
    const mod = state.totalCorrect % STAMP_INTERVAL;
    const remain = mod === 0 ? STAMP_INTERVAL : STAMP_INTERVAL - mod;
    const totalPages = getTotalStampPages();

    if (state.stampBookPage >= totalPages) {
      state.stampBookPage = totalPages - 1;
    }
    if (state.stampBookPage < 0) {
      state.stampBookPage = 0;
    }

    stampTotalCorrect.textContent = `🌟 せいかい ${state.totalCorrect}もん`;
    stampTotalCount.textContent = `💮 スタンプ ${count}こ`;
    stampNextLabel.textContent = `つぎの スタンプまで あと ${remain}もん！`;
    stampNextFraction.textContent = `${mod} / ${STAMP_INTERVAL}`;
    stampProgressFill.style.width = `${(mod / STAMP_INTERVAL) * 100}%`;

    const startIdx = state.stampBookPage * STAMPS_PER_PAGE;
    const endIdx = startIdx + STAMPS_PER_PAGE;
    stampPageLabel.textContent = `${state.stampBookPage + 1}ページめ（${startIdx + 1}〜${endIdx}こめ）`;

    const pageEarnedCount = Math.max(0, Math.min(STAMPS_PER_PAGE, count - startIdx));
    stampPageBadge.classList.toggle("hidden", pageEarnedCount < STAMPS_PER_PAGE);

    stampGrid.innerHTML = "";
    for (let i = 0; i < STAMPS_PER_PAGE; i++) {
      const globalIdx = startIdx + i;
      const stamp = state.stamps[globalIdx];

      if (stamp) {
        const char = getCharacterById(stamp.charId);
        const btn = document.createElement("button");
        btn.type = "button";
        const tilt = i % 2 === 0 ? "tilt-left" : "tilt-right";
        const isSelected = state.selectedStampId === stamp.id;
        btn.className = `stamp-slot earned ${char.theme} ${tilt}${isSelected ? " selected" : ""}`;
        btn.setAttribute("aria-label", `${globalIdx + 1}こめの スタンプ（${stamp.milestone}もん せいかい）`);

        const img = document.createElement("img");
        img.src = char.src;
        img.alt = char.label;
        img.decoding = "async";
        btn.appendChild(img);

        const badge = document.createElement("span");
        badge.className = "stamp-slot-milestone";
        badge.textContent = `${stamp.milestone}もん`;
        btn.appendChild(badge);

        if (globalIdx === count - 1) {
          const newTag = document.createElement("span");
          newTag.className = "stamp-slot-new";
          newTag.textContent = "NEW";
          btn.appendChild(newTag);
        }

        btn.addEventListener("click", () => {
          playMascotChirp();
          state.selectedStampId = stamp.id;
          stampDetailMsg.textContent = formatStampDetail(stamp, globalIdx);
          stampGrid.querySelectorAll(".stamp-slot.earned").forEach((el) => {
            el.classList.toggle("selected", el === btn);
          });
          triggerOneShotAnimation(btn, "hop");
        });

        stampGrid.appendChild(btn);
      } else {
        const empty = document.createElement("div");
        empty.className = "stamp-slot";
        empty.setAttribute("aria-label", `${(globalIdx + 1) * STAMP_INTERVAL}もんめで もらえる スタンプ`);

        const num = document.createElement("span");
        num.className = "stamp-slot-num";
        num.textContent = String((globalIdx + 1) * STAMP_INTERVAL);
        empty.appendChild(num);

        const unit = document.createElement("span");
        unit.className = "stamp-slot-unit";
        unit.textContent = "もん";
        empty.appendChild(unit);

        stampGrid.appendChild(empty);
      }
    }

    if (count === 0) {
      stampDetailMsg.textContent = "クイズに 10もん せいかいして 1こめの スタンプを ゲットしよう！";
    } else {
      const selectedIdx = state.stamps.findIndex((s) => s.id === state.selectedStampId);
      if (selectedIdx >= 0) {
        stampDetailMsg.textContent = formatStampDetail(state.stamps[selectedIdx], selectedIdx);
      } else {
        stampDetailMsg.textContent = "スタンプを タップすると きろくが みられるよ！";
      }
    }

    stampPagerNum.textContent = `${state.stampBookPage + 1} / ${totalPages}`;
    stampPrevPageBtn.disabled = state.stampBookPage <= 0;
    stampNextPageBtn.disabled = state.stampBookPage >= totalPages - 1;
  }

  function openStampBook(focusLatest = false) {
    playTapSound();
    if (state.stamps.length > 0) {
      const latestIdx = state.stamps.length - 1;
      const latestStamp = state.stamps[latestIdx];
      state.stampBookPage = focusLatest
        ? Math.floor(latestIdx / STAMPS_PER_PAGE)
        : Math.floor(latestIdx / STAMPS_PER_PAGE);
      state.selectedStampId = latestStamp.id;
    } else {
      state.stampBookPage = 0;
      state.selectedStampId = null;
    }
    renderStampBook();
    stampBookOverlay.classList.remove("hidden");
    stampBookCloseBtn.focus();
  }

  function closeStampBook() {
    stampBookOverlay.classList.add("hidden");
  }

  function renderGalleryCharacter(charId, animate) {
    const char = getCharacterById(charId);
    state.galleryCharId = char.id;
    galleryMainImg.src = char.src;
    galleryMainImg.alt = char.label;
    galleryMainStars.textContent = `⭐ ${state.charStars[char.id] || 0}`;
    applyThemeClass(galleryStage, char.theme);

    galleryThumbBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.charId === char.id);
    });

    if (animate) {
      triggerOneShotAnimation(galleryStage, "hop");
    }
  }

  function openGallery() {
    playTapSound();
    const initialId = state.selectedPartner === "all" ? state.galleryCharId : state.selectedPartner;
    renderGalleryCharacter(initialId, false);
    galleryOverlay.classList.remove("hidden");
    galleryCloseBtn.focus();
  }

  function closeGallery() {
    galleryOverlay.classList.add("hidden");
  }

  function hideCelebration() {
    celebrationOverlay.classList.add("hidden");
    confettiContainer.innerHTML = "";
  }

  const CONFETTI_COLORS = [
    "#ff5c8a",
    "#ffd13b",
    "#29b6f6",
    "#43cc68",
    "#9b6bff",
    "#ff9f1c",
    "#ff7eb3",
    "#00d2d3"
  ];

  function spawnButtonBurst(btn, count) {
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;

    const layer = document.createElement("div");
    layer.className = "confetti-burst-layer";

    for (let i = 0; i < count; i++) {
      const piece = document.createElement("span");
      const shapeRoll = i % 3;
      const shapeClass = shapeRoll === 0 ? "shape-ribbon" : shapeRoll === 1 ? "shape-circle" : "shape-diamond";
      piece.className = `confetti-burst-piece ${shapeClass}`;

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const distance = 75 + Math.random() * 115;
      const bx = Math.cos(angle) * distance;
      const by = Math.sin(angle) * distance - 25;
      const size = 9 + Math.random() * 8;
      const dur = 0.65 + Math.random() * 0.35;
      const rot = (Math.random() > 0.5 ? 1 : -1) * (240 + Math.random() * 320);

      piece.style.left = `${originX}px`;
      piece.style.top = `${originY}px`;
      piece.style.backgroundColor = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
      piece.style.width = `${size}px`;
      piece.style.height = `${shapeRoll === 0 ? size * 0.55 : size}px`;
      piece.style.setProperty("--bx", `${bx.toFixed(1)}px`);
      piece.style.setProperty("--by", `${by.toFixed(1)}px`);
      piece.style.setProperty("--brot", `${rot.toFixed(0)}deg`);
      piece.style.setProperty("--dur", `${dur.toFixed(2)}s`);

      layer.appendChild(piece);
    }

    document.body.appendChild(layer);
    setTimeout(() => {
      layer.remove();
    }, 1100);
  }

  function spawnConfetti(count) {
    confettiContainer.innerHTML = "";

    for (let i = 0; i < count; i++) {
      const piece = document.createElement("span");
      const shapeRoll = i % 3;
      const shapeClass = shapeRoll === 0 ? "shape-ribbon" : shapeRoll === 1 ? "shape-circle" : "shape-diamond";
      piece.className = `confetti-piece ${shapeClass}`;

      const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
      const left = Math.random() * 100;
      const size = 9 + Math.random() * 10;
      const duration = 2.0 + Math.random() * 1.6;
      const delay = Math.random() * 0.55;
      const sway1 = (Math.random() - 0.5) * 90;
      const sway2 = -sway1 * (0.7 + Math.random() * 0.6);
      const drift = (Math.random() - 0.5) * 140;

      piece.style.backgroundColor = color;
      piece.style.left = `${left}%`;
      piece.style.width = `${size}px`;
      piece.style.height = `${shapeRoll === 0 ? size * 0.5 : size}px`;
      piece.style.animationDelay = `${delay.toFixed(2)}s`;
      piece.style.setProperty("--dur", `${duration.toFixed(2)}s`);
      piece.style.setProperty("--sway-1", `${sway1.toFixed(1)}px`);
      piece.style.setProperty("--sway-2", `${sway2.toFixed(1)}px`);
      piece.style.setProperty("--drift", `${drift.toFixed(1)}px`);

      confettiContainer.appendChild(piece);
    }
  }

  // ==========================================
  // 9. Event Listeners
  // ==========================================
  partnerAllBtn.addEventListener("click", () => {
    playTapSound();
    state.selectedPartner = "all";
    saveCharacterData();
  });

  galleryBtn.addEventListener("click", openGallery);

  galleryCloseBtn.addEventListener("click", () => {
    playTapSound();
    closeGallery();
  });

  galleryOverlay.addEventListener("click", (e) => {
    if (e.target === galleryOverlay) {
      playTapSound();
      closeGallery();
    }
  });

  galleryStage.addEventListener("click", () => {
    playMascotChirp();
    triggerOneShotAnimation(galleryStage, "hop");
  });

  gallerySelectBtn.addEventListener("click", () => {
    playMascotChirp();
    state.selectedPartner = state.galleryCharId;
    saveCharacterData();
    closeGallery();
    const targetCard = document.querySelector(`.partner-card[data-char-id="${state.selectedPartner}"]`);
    if (targetCard) {
      triggerOneShotAnimation(targetCard, "bounce");
    }
  });

  mascotBtn.addEventListener("click", () => {
    triggerOneShotAnimation(mascotBtn, "hop");
    if (canSpeakCurrentQuestion()) {
      speakCurrentQuestion();
    } else {
      playMascotChirp();
    }
  });

  kanjiStyleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextStyle = btn.dataset.style;
      if (!nextStyle || nextStyle === state.kanjiStyle) return;
      playTapSound();
      state.kanjiStyle = nextStyle;
      state.kanjiTypeStreak = 0;
      updateKanjiStyleUI();
      if (isKanjiMode()) {
        loadNextQuestion();
      }
    });
  });

  modeRangeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.dataset.rangeGroup;
      const value = btn.dataset.rangeValue;
      if (group === "hiragana" && (value === "easy" || value === "all")) {
        if (state.hiraganaRange === value) return;
        playTapSound();
        state.hiraganaRange = value;
        saveRangeSettings();
      } else if (group === "alphabet" && (value === "upper" || value === "lower")) {
        if (state.alphabetCase === value) return;
        playTapSound();
        state.alphabetCase = value;
        saveRangeSettings();
      }
    });
  });

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.mode;
      if (mode && getActiveDataset(mode).length > 0) {
        startMode(mode);
      }
    });
  });

  backBtn.addEventListener("click", returnToHome);

  sfxBtn.addEventListener("click", () => {
    state.sfxEnabled = !state.sfxEnabled;
    sfxIcon.textContent = state.sfxEnabled ? "🔔" : "🔕";
    sfxBtn.classList.toggle("muted", !state.sfxEnabled);
    if (state.sfxEnabled) {
      playTapSound();
    }
  });

  speakBtn.addEventListener("click", () => {
    speakCurrentQuestion();
  });

  hintBtn.addEventListener("click", showHint);

  nextBtn.addEventListener("click", () => {
    playTapSound();
    loadNextQuestion();
  });

  openStampBookBtn.addEventListener("click", () => openStampBook(true));
  quizStampBar.addEventListener("click", () => openStampBook(true));
  celebrationStampBtn.addEventListener("click", () => openStampBook(true));

  stampBookCloseBtn.addEventListener("click", () => {
    playTapSound();
    closeStampBook();
  });

  stampBookOverlay.addEventListener("click", (e) => {
    if (e.target === stampBookOverlay) {
      playTapSound();
      closeStampBook();
    }
  });

  stampPrevPageBtn.addEventListener("click", () => {
    if (state.stampBookPage <= 0) return;
    playTapSound();
    state.stampBookPage -= 1;
    renderStampBook();
  });

  stampNextPageBtn.addEventListener("click", () => {
    if (state.stampBookPage >= getTotalStampPages() - 1) return;
    playTapSound();
    state.stampBookPage += 1;
    renderStampBook();
  });

  // Keyboard accessibility (1-4 to choose, Space/R to speak, Enter for next, Escape to close modals)
  document.addEventListener("keydown", (e) => {
    if (e.repeat) return;

    if (!stampBookOverlay.classList.contains("hidden")) {
      if (e.key === "Escape") {
        e.preventDefault();
        playTapSound();
        closeStampBook();
      }
      return;
    }

    if (!galleryOverlay.classList.contains("hidden")) {
      if (e.key === "Escape") {
        e.preventDefault();
        playTapSound();
        closeGallery();
      }
      return;
    }

    if (!quizScreen.classList.contains("active")) return;

    if (!celebrationOverlay.classList.contains("hidden")) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        playTapSound();
        loadNextQuestion();
      }
      return;
    }

    if (e.key === " " || e.key.toLowerCase() === "r") {
      if (canSpeakCurrentQuestion()) {
        e.preventDefault();
        speakCurrentQuestion();
      }
    } else if (["1", "2", "3", "4"].includes(e.key)) {
      const idx = Number(e.key) - 1;
      const buttons = choicesGrid.querySelectorAll(".choice-btn");
      if (buttons[idx] && !buttons[idx].disabled) {
        buttons[idx].click();
      }
    }
  });

  // Initialize
  buildCharacterUI();
  loadBestStreaks();
  loadCharacterData();
  loadStampData();
  loadRangeSettings();
  preloadCharacterImages();
})();
