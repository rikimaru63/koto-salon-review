// KOTOサロン店舗情報とSEO/MEOキーワード設定
export const SALON_CONFIG = {
  name: "KOTOサロン",
  location: {
    prefecture: "大阪府",
    city: "大阪市",
    ward: "福島区",
    area: "吉野",
    address: "大阪府大阪市福島区吉野２丁目１３−１０ DuceMixビルディング 403",
    building: "DuceMixビルディング",
    floor: "4階",
    nearestStations: [
      { name: "野田阪神駅", line: "阪神本線", distance: "徒歩5分" },
      { name: "玉川駅", line: "JR東西線", distance: "徒歩7分" },
      { name: "野田駅", line: "大阪メトロ千日前線", distance: "徒歩8分" }
    ],
    landmarks: [
      "野田阪神商店街近く",
      "イオンスタイル野田阪神から徒歩3分",
      "福島区役所から徒歩10分"
    ]
  },
  services: {
    facial: [
      "ハイフ（HIFU）",
      "ハイドラフェイシャル",
      "毛穴洗浄",
      "リフトアップ",
      "小顔矯正",
      "美白フェイシャル",
      "エイジングケア"
    ],
    body: [
      "全身脱毛",
      "部分脱毛",
      "痩身エステ",
      "リンパマッサージ",
      "デトックス"
    ],
    special: [
      "ブライダルエステ",
      "マタニティエステ",
      "メンズエステ"
    ]
  },
  seoKeywords: {
    primary: ["福島区", "野田阪神", "エステサロン", "脱毛", "ハイフ"],
    secondary: ["大阪市", "梅田から2駅", "完全個室", "都度払い", "駅近"],
    treatments: ["医療級ハイフ", "最新ハイドラフェイシャル", "痛くない脱毛"],
    benefits: ["即効性", "持続効果", "リラックス", "プライベート空間"]
  },
  businessHours: {
    weekday: "10:00〜20:00",
    weekend: "10:00〜19:00",
    holiday: "水曜日"
  },
  features: [
    "完全予約制",
    "完全個室",
    "女性専用",
    "都度払いOK",
    "カード決済可能",
    "当日予約OK"
  ]
};

// レビュープラットフォーム設定
export const REVIEW_PLATFORMS = {
  google: {
    id: "google",
    name: "Google マップ",
    url: "https://search.google.com/local/writereview?placeid=ChIJmfv9StXnAGAR04jTblTygq4",
    minRatingForRedirect: 4,
    icon: "🗺️",
    reviewTips: {
      maxLength: 4000,
      idealLength: "100〜300文字",
      allowsPhotos: true,
      requiresAccount: true
    }
  },
  hotpepper: {
    id: "hotpepper",
    name: "ホットペッパービューティー",
    url: "", // 要URL設定
    minRatingForRedirect: 4,
    icon: "💄",
    reviewTips: {
      maxLength: 1000,
      idealLength: "200〜500文字",
      allowsPhotos: true,
      requiresAccount: true
    }
  },
  instagram: {
    id: "instagram",
    name: "Instagram",
    url: "https://www.instagram.com/", // 要アカウント設定
    minRatingForRedirect: 3,
    icon: "📸",
    reviewTips: {
      format: "ストーリーズまたはフィード投稿",
      hashtags: ["#KOTOサロン", "#福島区エステ", "#野田阪神エステ"],
      mention: "@koto_salon"
    }
  },
  minimo: {
    id: "minimo",
    name: "minimo",
    url: "", // 要URL設定
    minRatingForRedirect: 4,
    icon: "✨",
    reviewTips: {
      maxLength: 500,
      idealLength: "100〜300文字",
      allowsPhotos: true,
      requiresAccount: true
    }
  }
};

// 多言語対応テンプレート
export const LANGUAGE_TEMPLATES = {
  ja: {
    code: "ja",
    name: "日本語",
    flag: "🇯🇵"
  },
  en: {
    code: "en",
    name: "English",
    flag: "🇬🇧"
  },
  zh: {
    code: "zh",
    name: "中文",
    flag: "🇨🇳"
  },
  ko: {
    code: "ko",
    name: "한국어",
    flag: "🇰🇷"
  }
};