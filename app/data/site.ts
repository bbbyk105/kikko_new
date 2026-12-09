import { contactHref, MYPAGE_PATH, reserveHref, type ReserveType } from "@/lib/routes";

export const siteConfig = {
  name: "橘香堂",
  /** 屋号の読み。検索では漢字より「きっこうどう」で探される */
  nameReading: "きっこうどう",
  nameEn: "worx mt.fuji",
  /** プライバシーポリシーの前文・名称、メール署名、LocalBusiness の alternateName。マップ登録名とは別の文字列 */
  officialName: "worx mt.fuji 橘香堂（近藤薬局）",
  url: "https://worxmtfuji.com",
  tagline: "働く場所から、仕事の質を整える。",
  description: "富士市吉原の、静かで上質なコワーキング・レンタルスペース。",
  /**
   * 公開ページの内容を変えた日（sitemap の lastmod）。
   * 本文・タイトル・施設情報を更新したら、この日付も更新する。
   */
  contentUpdated: "2026-12-01",
  /**
   * 公式アカウント。
   * X（@kikkoudo_0321）の公開プロフィール名は「橘香堂 worx mt.fuji」で、掲載の電話番号は当サイトと同じ。
   * そのプロフィールから Instagram（kikkou2022）へリンクされている。
   * Facebook は運営者から確認したページ URL。
   */
  social: [
    { name: "Instagram", url: "https://www.instagram.com/kikkou2022/" },
    { name: "X", url: "https://x.com/kikkoudo_0321" },
    {
      name: "Facebook",
      url: "https://www.facebook.com/p/%E6%A9%98%E9%A6%99%E5%A0%82%E8%BF%91%E8%97%A4%E8%96%AC%E5%B1%80worx-mtfuji-100095544335452/",
    },
  ],
  phone: "0545-67-7400",
  email: "info@worxmtfuji.com",
  address: {
    postal: "〒417-0051",
    full: "静岡県富士市吉原2丁目8番21-2号",
    short: "静岡県富士市吉原2-8-21-2",
  },
  hours: {
    regular: "9:00–18:00",
    lastEntry: "17:30",
    /**
     * 延長の扱い。書類（利用規約兼同意書・スペース利用申込書）に基づく。
     * 22:00 までの固定延長枠はない。利用時間終了までに要確認・追加使用料・予約状況により不可の場合あり。
     */
    extension:
      "延長は利用時間終了までにスタッフへご確認ください（ご予約状況により承れない場合があります。延長分は追加使用料を申し受けます）",
    days: "平日・土日祝",
  },
  capacity: {
    seated: 80,
    standing: 150,
  },
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3261.760906869442!2d138.68491027576485!3d35.16258317275916!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x601a2b3b80616499%3A0x6c57d4d775647025!2z5qmY6aaZ5aCC6L-R6Jek6Yas5bGA77yId29yeCBtdC5mdWpp77yJ!5e0!3m2!1sja!2sjp!4v1772772222596!5m2!1sja!2sjp",
  /** Google マップのアプリ・新しいタブで開く用（Google 上の登録名「橘香堂近藤薬局」＋住所で検索する） */
  googleMapsLink: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("橘香堂近藤薬局 静岡県富士市吉原2丁目8番21-2号")}`,
};

/** 読み付き屋号。title、トップの h1、ヘッダー、各ページの description、about の見出しと概念文、WebSite の name */
export const brandWithReading = `${siteConfig.name}（${siteConfig.nameReading}）`;

/**
 * Google マップ登録名と完全一致。括弧は全角 U+FF08 / U+FF09。括弧の前に空白は置かない。worx と mt.fuji の間は半角スペース 1 つ。
 * 施設概要の名称、フッターの事業者名とコピーライト、LocalBusiness の name。
 */
export const listingName = "橘香堂近藤薬局\uFF08worx mt.fuji\uFF09";

/** about・access・privacy の meta description だけに使う併記名 */
export const brandFullName = `${siteConfig.name}（${siteConfig.nameReading} / ${siteConfig.nameEn}）`;

export interface NavItem {
  name: string;
  nameJa: string;
  href: string;
}

/** ヘッダー・フッター共通のメインメニュー */
export const navigation: NavItem[] = [
  { name: "About", nameJa: "橘香堂について", href: "/about" },
  { name: "Space", nameJa: "空間", href: "/space" },
  { name: "Pricing", nameJa: "料金", href: "/pricing" },
  { name: "Access", nameJa: "アクセス", href: "/access" },
  { name: "FAQ", nameJa: "よくある質問", href: "/faq" },
  { name: "Contact", nameJa: "お問い合わせ", href: "/contact" },
];

/** 予約・問い合わせの導線（ヘッダーのボタン、フッターなどで共用） */
export const primaryActions = {
  reserve: { label: "ご予約", href: reserveHref() },
  contact: { label: "お問い合わせ", href: contactHref() },
  mypage: { label: "マイページ", href: MYPAGE_PATH },
};

export const heroFeatures = [
  { label: "高速Wi-Fi" },
  { label: "住所登録対応" },
  { label: "印刷設備" },
  { label: "周辺駐車場あり" },
];

// 施設写真
export const images = {
  hero: "/images/slide1.webp",
  about: "/images/slide2.webp",
  capacity: "/images/slide3.webp",
  cta: "/images/slide1.webp",
  spaceHero: "/images/slide2.webp",
  pricingHero: "/images/slide3.webp",
};

export const spaceCategories = [
  {
    id: "coworking",
    number: "01",
    title: "Coworking",
    titleJa: "コワーキング",
    /** 検索結果に出すタイトル（ページ上の見出しは titleJa のまま） */
    seoTitle: "コワーキング（時間・日額利用）",
    description:
      "集中できる静かな環境で、日々の仕事に取り組む。高速Wi-Fiと快適な設備を完備した、プロフェッショナルのためのワークスペース。",
    image: "/images/slide1.webp",
  },
  {
    id: "meeting",
    number: "02",
    title: "Meeting / Seminar",
    titleJa: "会議・セミナー",
    /** 検索結果に出すタイトル（ページ上の見出しは titleJa のまま） */
    seoTitle: "富士市の貸し会議室・セミナー会場",
    description:
      "少人数の打ち合わせから、セミナーや研修まで。用途に応じた柔軟なレイアウトで、ビジネスシーンをサポート。",
    image: "/images/slide2.webp",
  },
  {
    id: "address",
    number: "03",
    title: "Address Registration",
    titleJa: "住所登録",
    /** 検索結果に出すタイトル（ページ上の見出しは titleJa のまま） */
    seoTitle: "富士市の住所登録・法人登記",
    description:
      "法人登記や事業所住所として利用可能。ビジネスの拠点として、信頼性のある住所をご提供。",
    image: "/images/slide3.webp",
  },
  {
    id: "event",
    number: "04",
    title: "Event / Multi-purpose",
    titleJa: "イベント・多目的",
    /** 検索結果に出すタイトル（ページ上の見出しは titleJa のまま） */
    seoTitle: "富士市のイベントスペース・貸切",
    description:
      "展示会、ワークショップ、小規模イベントなど。着席80名、スタンディング150名まで対応可能な多目的スペース。",
    image: "/images/yoga.jpg",
  },
];

export const features = [
  {
    id: "wifi",
    title: "高速Wi-Fiと快適な設備",
    description:
      "安定した高速インターネット環境と、集中して作業できる快適なデスク・チェアを完備。",
  },
  {
    id: "business",
    title: "ビジネスサポート",
    description:
      "高性能プリンター・スキャナーを常設。急な印刷やスキャンにも対応。",
  },
  {
    id: "address",
    title: "住所登録サービス",
    description:
      "法人登記、事業所住所として利用可能。住所利用・登記利用・ポスト利用のオプションをご用意しています。",
  },
  {
    id: "flexible",
    title: "柔軟な利用形態",
    description:
      "会議やセミナー、小規模イベントまで。空間を自在にカスタマイズしてご利用いただけます。",
  },
];

export interface LinkAction {
  label: string;
  href: string;
}

/**
 * 料金プランのボタン。
 * 日時を決めて使うスペース利用・スポットは予約フォーム（種別を選んだ状態）へ、
 * 会員プラン・会員オプション・レンタルオフィス契約は相談が必要なためお問い合わせへ。
 */
const planCtas = {
  membership: { label: "会員プランを相談する", href: contactHref("membership") },
  spot: { label: "スポットで予約する", href: reserveHref("visitor") },
  space: { label: "スペースを予約する", href: reserveHref() },
  options: { label: "会員オプションを相談する", href: contactHref("address") },
  office: { label: "レンタルオフィス契約を相談する", href: contactHref("corporate") },
} satisfies Record<string, LinkAction>;

/** 料金の要約に使う区分。トップ・スペース詳細のカード、LocalBusiness の priceRange が参照する */
export type PricingPlanId = "membership" | "spot" | "space" | "options";

/**
 * トップのプラン要約・スペース詳細の料金紹介に使う4区分。
 * 金額はすべて店頭の料金表（PRICE）・会員申込書・レンタルスペース利用申込書に基づく税込価格。
 * 詳細は pricingPageData（料金ページ）にある。金額を変えるときは両方を揃える。
 */
export const pricingPlans: {
  id: PricingPlanId;
  name: string;
  nameEn: string;
  price: string;
  unit: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: LinkAction;
}[] = [
  {
    id: "membership",
    name: "会員プラン",
    nameEn: "Membership",
    price: "5,500円",
    unit: "/ 月〜",
    description: "決まった曜日・時間帯に通って働く方向けの月額プランです。",
    features: [
      "Day Time（平日 9–18時）5,500円／月",
      "Week Day（平日 9–21時）8,800円／月",
      "All Day（平日 9–21時・土日 9–18時）11,000円／月",
      "入会金 5,500円",
    ],
    highlighted: true,
    cta: planCtas.membership,
  },
  {
    id: "spot",
    name: "スポット",
    nameEn: "Spot",
    price: "500円",
    unit: "/ 3時間〜",
    description: "入会せずに、使いたい日だけコワーキングで作業できます。",
    features: ["3時間 500円", "1日 1,000円", "入会金なし", "平日 9–21時・土日 9–18時"],
    cta: planCtas.spot,
  },
  {
    id: "space",
    name: "スペース利用",
    nameEn: "Space Rental",
    price: "165円",
    unit: "/ 時間〜",
    description: "会議・セミナー・展示・物販などで、スペースを時間・日単位で借りられます。",
    features: [
      "会員プランの方は半額",
      "人数と、無償（展示など）／有償（物販あり）で変動",
      "ご利用日の3か月前からお申込み可",
    ],
    cta: planCtas.space,
  },
  {
    id: "options",
    name: "会員オプション",
    nameEn: "Address Options",
    price: "3,300円",
    unit: "/ 月〜",
    description: "会員の追加オプションとして、住所・登記・ポストをご用意しています。",
    features: ["住所利用 3,300円／月", "登記利用 11,000円／月", "ポスト利用 5,500円／月"],
    cta: planCtas.options,
  },
];

/** LocalBusiness の priceRange（「165円〜」）。いちばん安い単価はスペース利用の有料会員1時間 */
export const lowestPrice = "165円";

export const accessInfo = {
  station: "JR富士駅から車で約10分",
  parking: "周辺にコインパーキングあり",
  bus: "吉原中央駅バス停から徒歩5分",
};

// ====================================
// Page-specific data
// ====================================

/** 会員プラン1つ分（店頭の料金表「PRICE」の1行） */
export interface MembershipPlan {
  id: "daytime" | "weekday" | "allday" | "corporate" | "spot";
  name: string;
  /** 一言での説明（どんな人向けか） */
  summary: string;
  /** 利用できる曜日と時間 */
  hours: { days: string; time: string }[];
  /** 利用料金。法人は主契約・子契約の2つ、スポットは1日・3時間の2つ */
  prices: { label?: string; price: string; unit: string }[];
  /** 入会金。法人は主契約・子契約の2つ */
  entryFee: { label?: string; price: string }[];
  /** 利用時間外に使う場合の料金。null は時間外利用なし */
  overtime: string | null;
  /** 来客利用（1名の会員につき同時入店3名まで2時間無料）の対象か */
  guests: boolean;
  /** 有料スペースを有料会員価格（無料会員価格の半額）で使えるか */
  memberRate: boolean;
}

/** スペース料金の1マス（1時間 / 1日） */
export interface RatePair {
  hour: string;
  day: string;
}

/** スペース料金表。無償／有償のグループごとに、人数などの行を並べる */
export interface SpaceRateTable {
  id: string;
  title: string;
  /** 表の上に出す補足（任意） */
  caption?: string;
  groups: {
    label: string;
    rows: { label: string; paid: RatePair; free: RatePair }[];
  }[];
}

export const pricingPageData = {
  intro: {
    title: "Pricing",
    titleJa: "料金",
    description: "使い方から選べる、わかりやすい料金表。価格はすべて税込です。",
    lead: "ひとりで作業する、住所を使う、会議やイベントで借りる。使い方によって料金のしくみが分かれています。まずは下の「使い方から選ぶ」から、当てはまるものをご覧ください。",
  },
  /** 使い方から料金の区分へ案内する */
  guide: [
    {
      href: "#membership",
      question: "ひとりで作業したい",
      answer: "会員プラン・スポット",
      from: "3時間 500円〜",
    },
    {
      href: "#options",
      question: "住所・登記・郵便に使いたい",
      answer: "会員オプション",
      from: "月 3,300円〜",
    },
    {
      href: "#space",
      question: "会議・イベント・展示で借りたい",
      answer: "スペース利用",
      from: "1時間 165円〜",
    },
    {
      href: "#contract",
      question: "専用のオフィスを契約したい",
      answer: "レンタルオフィス契約",
      from: "お問い合わせ",
    },
  ],
  /** 会員プラン（店頭の料金表「PRICE」） */
  membership: {
    title: "会員プラン・スポット",
    lead: "コワーキングで作業するときの料金です。通う頻度が多い方は月額の会員プラン、たまに使う方は入会金のいらないスポットがお得です。",
    plans: [
      {
        id: "daytime",
        name: "Day Time",
        summary: "平日の日中だけ使う方に",
        hours: [{ days: "平日", time: "9:00〜18:00" }],
        prices: [{ price: "5,500円", unit: "/ 月" }],
        entryFee: [{ price: "5,500円" }],
        overtime: "550円 / 日",
        guests: true,
        memberRate: true,
      },
      {
        id: "weekday",
        name: "Week Day",
        summary: "平日に夜まで使う方に",
        hours: [{ days: "平日", time: "9:00〜21:00" }],
        prices: [{ price: "8,800円", unit: "/ 月" }],
        entryFee: [{ price: "5,500円" }],
        overtime: "550円 / 日",
        guests: true,
        memberRate: true,
      },
      {
        id: "allday",
        name: "All Day",
        summary: "平日も土日も使う方に",
        hours: [
          { days: "平日", time: "9:00〜21:00" },
          { days: "土日", time: "9:00〜18:00" },
        ],
        prices: [{ price: "11,000円", unit: "/ 月" }],
        entryFee: [{ price: "5,500円" }],
        overtime: null,
        guests: true,
        memberRate: true,
      },
      {
        id: "corporate",
        name: "法人会員",
        summary: "会社で複数名が使う場合に",
        hours: [
          { days: "平日", time: "9:00〜21:00" },
          { days: "土日", time: "9:00〜18:00" },
        ],
        prices: [
          { label: "主契約", price: "11,000円", unit: "/ 月" },
          { label: "子契約", price: "5,500円", unit: "/ 月" },
        ],
        entryFee: [
          { label: "主契約", price: "5,500円" },
          { label: "子契約", price: "2,750円" },
        ],
        overtime: null,
        guests: true,
        memberRate: true,
      },
      {
        id: "spot",
        name: "スポット",
        summary: "入会せず、使いたい日だけ",
        hours: [
          { days: "平日", time: "9:00〜21:00" },
          { days: "土日", time: "9:00〜18:00" },
        ],
        prices: [
          { price: "500円", unit: "/ 3時間" },
          { price: "1,000円", unit: "/ 日" },
        ],
        entryFee: [{ price: "なし" }],
        overtime: null,
        guests: false,
        memberRate: false,
      },
    ] satisfies MembershipPlan[],
    /** 比較表の下に出す用語の説明 */
    terms: [
      {
        term: "時間外利用",
        description: "プランの利用時間の外（Day Time の夜や土日など）に使う場合の料金です。「なし」のプランは時間外利用の設定がありません。",
      },
      {
        term: "来客利用",
        description: "利用可能時間内であれば、会員1名につき同時入店3名まで、2時間無料でお客様をお迎えできます。",
      },
      {
        term: "有料スペース",
        description: "会議・イベントなどで下の「スペース利用」を使う場合、会員プラン（法人会員を含む）の方は有料会員価格（無料会員価格の半額）になります。スポットの方は無料会員価格です。",
      },
    ],
    notes: ["法人会員のお申込みには、法人プランを利用するメンバー名の届出が必要です。"],
  },
  /** 会員オプション（会員申込書） */
  memberOptions: {
    title: "会員オプション",
    /** price は月額（税込） */
    lead: "会員の方は、オプションで橘香堂の住所を事業にお使いいただけます。",
    rows: [
      {
        option: "住所利用",
        price: "3,300円",
        note: "橘香堂の住所をご利用いただけます。",
      },
      {
        option: "登記利用",
        price: "11,000円",
        note: "商業登記（本店・支店所在地など）でのご利用です。詳細はレンタルオフィス契約書の定めによります。",
      },
      {
        option: "ポスト利用",
        price: "5,500円",
        note: "受取の対象範囲（郵便物のみか、宅配便を含むか）はお問い合わせください。配送会社等からの荷物の受取りはお受けしておりません。",
      },
    ],
    notes: [] as string[],
  },
  /** スペース利用（店頭の料金表・レンタルスペース利用申込書 2023年10月1日〜） */
  spacePricing: {
    title: "スペース利用",
    lead: "会議・セミナー・展示・物販などで、スペースを時間単位・1日単位で借りる場合の料金です。ご利用時間には、搬入から搬出までの準備・片付けを含みます。ご利用の日の3か月前からお申込みいただけます。",
    /** 表を読む前に知っておくこと */
    howToRead: [
      {
        term: "有料会員",
        description: "会員プラン（Day Time・Week Day・All Day・法人会員）の方。無料会員価格の半額です。",
      },
      {
        term: "無料会員",
        description: "会員プランに入っていない方（スポットの方を含む）。",
      },
      {
        term: "無償・有償",
        description: "展示など販売を伴わないご利用は「無償」、物販ありなどのご利用は「有償」です。迷う場合はお問い合わせください。",
      },
    ],
    tables: [
      {
        id: "coworking",
        title: "コワーキングスペース",
        groups: [
          {
            label: "無償",
            rows: [
              { label: "10人まで", paid: { hour: "165円", day: "1,100円" }, free: { hour: "330円", day: "2,200円" } },
              { label: "20人まで", paid: { hour: "330円", day: "2,200円" }, free: { hour: "660円", day: "4,400円" } },
              { label: "21人以上", paid: { hour: "550円", day: "3,300円" }, free: { hour: "1,100円", day: "6,600円" } },
            ],
          },
          {
            label: "有償",
            rows: [
              { label: "10人まで", paid: { hour: "825円", day: "5,500円" }, free: { hour: "1,650円", day: "11,000円" } },
              { label: "20人まで", paid: { hour: "1,650円", day: "11,000円" }, free: { hour: "3,300円", day: "22,000円" } },
              { label: "21人以上", paid: { hour: "2,750円", day: "16,500円" }, free: { hour: "5,500円", day: "33,000円" } },
            ],
          },
        ],
      },
      {
        id: "gallery",
        title: "グリーン／ギャラリー／レンタルスペース",
        caption: "レンタルスペースは、コワーキングの奥をパーティションで区切って使用します。",
        groups: [
          {
            label: "無償",
            rows: [{ label: "展示のみ", paid: { hour: "330円", day: "2,200円" }, free: { hour: "660円", day: "4,400円" } }],
          },
          {
            label: "有償",
            rows: [{ label: "物販あり", paid: { hour: "1,650円", day: "11,000円" }, free: { hour: "3,300円", day: "22,000円" } }],
          },
        ],
      },
    ] satisfies SpaceRateTable[],
    /** マルシェスペース（無人販売）。月額のみ */
    marche: {
      title: "マルシェスペース（無人販売）",
      paid: "5,500円 / 月",
      free: "11,000円 / 月",
      notes: [
        "料金箱・什器は申込者のご用意です。両替や在庫管理は当施設では行いません。",
        "冷蔵庫等を使う場合は別途電気料金が必要です。",
        "食品等の賞味期限は申込者の責任で管理してください。",
        "短期間のレンタルは別途ご相談ください。",
      ],
    },
    notes: ["セルフドリンクサービスをご利用の場合、100円／1名が加算されます。"],
  },
  /** ご利用にあたって（料金・税・営業時間・支払い・駐車場など） */
  usageNotes: [
    "表示価格はすべて税込です。",
    "営業時間は平日・土日祝とも 9:00〜18:00 です。会員プラン・スポットの方は、各プランの利用時間内（平日は最大21:00まで）ご利用いただけます。年末年始休暇、臨時休業等があります。",
    "スペース利用の延長は、利用時間終了までにご確認ください。ご予約状況によりお受けできない場合があり、延長分は追加使用料を申し受けます。",
    "スペース料金の支払い方法は原則前払い（現金・クレジットカード・電子マネー）です。後払い（請求書など）は要相談です。",
    "専用駐車場はありません。近隣の有料駐車場をご利用ください。",
    "荷物の一時預かりはできません。外出の際は無料ロッカーをご利用ください。",
    "配送会社等からの荷物の受取りはお受けしておりません（利用規約兼同意書）。",
    "郵便物の転送は行っておりません。電話の転送も行っておりません。",
  ],
  /** レンタルオフィス契約の条件（レンタルオフィス契約書） */
  contractNotes: [
    "本契約は施設およびサービスの利用契約です。建物の賃借権などを主張できる契約ではありません（第3条）。",
    "最短契約期間は3か月です。契約期間は個別の契約項目表によります（第9条）。",
    "期間満了の3か月前までに更新しない旨の申し出がなく、当方で継続を認める場合、同じ期間で自動更新されます。更新時の標準月額料金は、更新時点で提示する価格です（第9条2）。",
    "レンタルオフィス契約の入会金（消費税込、金額はお問い合わせください。返金しません）および保証金（月額サービス料の3か月分、利息なし、契約終了後の返還は契約書第13条）の定めがあります。",
    "標準月額料金は月割計算とし、日割計算はしません（第12条3）。毎月10日までに翌月分を請求し、25日（休業日の場合は前日）までに指定口座へお支払いください。",
    "本施設住所を本店・支店所在地として商業登記している場合は、解約日の前日までに移転登記し、写しを提出してください（第17条2、第20条）。",
  ],
  /** レンタルオフィス契約の相談ボタン */
  contractCta: planCtas.office,
  /** 退会・キャンセル手続き */
  cancelNotes: [
    "レンタルオフィス契約の解約は、解約の日より3か月前までに書面でお申し出ください。3か月分の標準月額料金等をお支払いいただくことで即時解約もできます（第17条）。",
    "スペース予約のキャンセル料金は、ご予約の3日前まで無料、2日前から前日は利用料金の50％、当日は100％です。原則として、お支払い済みの料金は返金しません。",
    "ご予約に遅れる場合やキャンセルは、お電話でもご連絡いただけます。",
    "詳細は利用規約をご確認ください。",
  ],
};

export const spacePageData = {
  intro: {
    title: "Space",
    titleJa: "空間と利用シーン",
    description: "集中、対話、発信。用途に応じて使える、静かで柔軟な空間。",
  },
  specs: [
    { label: "高速Wi-Fi", value: "全館完備" },
    { label: "印刷設備", value: "プリンター・スキャナー常設" },
    { label: "駐車場", value: "周辺にコインパーキングあり" },
    { label: "着席最大", value: "80名" },
    { label: "スタンディング最大", value: "150名" },
    { label: "対応用途", value: "会議・セミナー・イベント" },
    { label: "住所登録", value: "法人登記対応" },
    { label: "営業時間", value: "9:00–18:00" },
  ],
  useCases: [
    "日々の仕事",
    "打ち合わせ",
    "セミナー・研修",
    "小規模イベント",
    "法人利用",
    "住所登録",
  ],
  gallery: [
    {
      src: "/images/slide1.webp",
      alt: "開放的なコワーキングエリア",
      size: "large" as const,
    },
    {
      src: "/images/slide2.webp",
      alt: "落ち着いた作業スペース",
      size: "small" as const,
    },
    {
      src: "/images/slide3.webp",
      alt: "会議室",
      size: "small" as const,
    },
    {
      src: "/images/yoga.jpg",
      alt: "多目的スペース",
      size: "tall" as const,
    },
    {
      src: "/images/slide1.webp",
      alt: "イベントスペース",
      size: "wide" as const,
    },
  ],
};

/** Web でのキャンセル締切（利用日の前日のこの時刻・日本時間） */
const CANCEL_DEADLINE_TIME = "17:00";

export const faqItems = [
  {
    id: "visitor",
    question: "コワーキングは時間単位で利用できますか？",
    answer:
      "はい、入会金のいらない「スポット」で、3時間500円・1日1,000円（税込）からご利用いただけます。よく通う方には月額の会員プラン（5,500円／月〜）もございます。詳しくは料金ページをご確認ください。ご来館の日時が決まっている場合は、Webで事前にご予約いただけます。",
  },
  {
    id: "hours",
    question: "営業時間は何時から何時までですか？",
    answer:
      "平日・土日祝とも9:00〜18:00です（年末年始休暇、臨時休業等があります）。会員プラン・スポットの方は、各プランの利用時間内（平日は最大21:00まで）ご利用いただけます。スペース利用の延長をご希望の場合は、利用時間終了までにスタッフへご確認ください。ご予約状況によりお受けできない場合があり、延長分は追加使用料を申し受けます。",
  },
  {
    id: "corporate",
    question: "法人契約はできますか？",
    answer:
      "はい、法人会員（主契約 11,000円／月・子契約 5,500円／月、税込）をご用意しています。法人プランを利用するメンバー名の届出が必要です。法人登記は登記利用オプション、レンタルオフィスとしてのご契約も承ります。詳細はお問い合わせください。",
  },
  {
    id: "event",
    question: "イベント利用は可能ですか？",
    answer:
      "はい、セミナー、ワークショップ、展示会など、様々なイベントにご利用いただけます。着席最大80名、スタンディング最大150名まで対応可能です。",
  },
  {
    id: "parking",
    question: "駐車場はありますか？",
    answer:
      "専用駐車場はございませんが、周辺にコインパーキングがございます。お車でお越しの際はそちらをご利用ください。",
  },
  {
    id: "address",
    question: "住所登録サービスは使えますか？",
    answer:
      "はい、住所利用（3,300円／月・税込）、法人登記向けの登記利用（11,000円／月・税込）、ポスト利用（5,500円／月・税込）のオプションをご用意しています。ポスト利用の受取対象範囲（郵便物のみか、宅配便を含むか）は書類に明記がないためお問い合わせください。郵便物の転送は行っておりません。",
  },
  {
    id: "payment",
    question: "支払い方法について教えてください。",
    answer:
      "スペース利用の料金は原則前払いで、現金・クレジットカード・電子マネーに対応しています。後払い（請求書など）は要相談です。レンタルオフィス契約の標準月額料金は、毎月請求のうえ指定口座へのお振込みとなります。",
  },
  {
    id: "wifi",
    question: "Wi-Fiは使えますか？",
    answer:
      "はい、高速Wi-Fiを全館で無料でご利用いただけます。安定した通信環境でリモートワークやオンライン会議にも対応しています。",
  },
  {
    id: "food",
    question: "飲食の持ち込みはできますか？",
    answer:
      "飲食物の持ち込みは可能です（持ち込みによるゴミはお持ち帰りください）。セルフドリンクサービスをご利用の場合は、100円／1名（税込）が加算されます。",
  },
  {
    id: "cancel",
    question: "予約のキャンセルや変更はできますか？",
    answer: `スペース予約のキャンセル料金は、ご予約の3日前まで無料、2日前から前日は利用料金の50％、当日は100％です。原則として、お支払い済みの料金は返金しません。お手続きは、予約受付メールのリンクまたはマイページ（ご予約時のメールアドレスでログイン・パスワード不要）、もしくはお電話（${siteConfig.phone}）で承ります。日時の変更はお電話でご連絡ください。`,
  },
];

export const reserveData = {
  intro: {
    title: "Reserve",
    titleJa: "ご予約・お問い合わせ",
    description: "ご利用内容に合わせて、ご予約を承ります。",
  },
  steps: [
    {
      number: "01",
      title: "利用内容を選択",
      description: "ご希望の利用タイプをお選びください",
    },
    {
      number: "02",
      title: "日時と情報を入力",
      description: "ご希望の日時と連絡先をご入力ください",
    },
    {
      number: "03",
      title: "内容確認・送信",
      description: "入力内容をご確認のうえ送信してください",
    },
  ],
  types: [
    { value: "visitor", label: "スペース利用", description: "時間単位・1日単位のご利用", requiresPeople: false },
    { value: "coworking", label: "コワーキング利用", description: "定期利用", requiresPeople: false },
    { value: "kids", label: "キッズスペース利用", description: "お子様連れでのご利用", requiresPeople: false },
    { value: "meeting", label: "会議室予約", description: "打ち合わせ・セミナー", requiresPeople: false },
    { value: "private", label: "貸切利用", description: "終日貸切・80名まで", requiresPeople: true },
    { value: "event", label: "イベント・法人相談", description: "イベント・法人利用相談", requiresPeople: true },
  ] satisfies { value: ReserveType; label: string; description: string; requiresPeople: boolean }[],
  timeSlots: [
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
  ],
  /** 会議室の終了時刻（開始より後） */
  meetingEndHourOptions: [
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
  ],
  cancelDeadlineTime: CANCEL_DEADLINE_TIME,
  notes: [
    "ご予約確定後、担当者より確認のご連絡をいたします",
    "キャンセル料金は、ご予約の3日前まで無料、2日前から前日は利用料金の50％、当日は100％です。お支払い済みの料金は原則返金いたしません",
    "キャンセルは予約受付メールのリンクまたはマイページから承ります。受付の締切を過ぎた場合や日時の変更は、お電話でもご連絡いただけます",
  ],
  /** ご予約の確認・キャンセルページ、マイページの注意書き */
  manageNotes: [
    "キャンセル料金は、ご予約の3日前まで無料、2日前から前日は利用料金の50％、当日は100％です。お支払い済みの料金は原則返金いたしません",
    `Web でのキャンセルは、ご予約確認ページに表示される締切まで承ります。締切を過ぎた場合や日時の変更は、お電話（${siteConfig.phone}）でもご連絡いただけます`,
    "マイページには、ご予約時のメールアドレスでログインできます（パスワードは不要です）",
  ],
};

// ====================================
// Space detail pages (/space/[slug])
// ====================================

export interface SpaceDetail {
  /** 概要セクションの見出し（1要素 = 1行） */
  catchcopy: string[];
  /** 概要本文（1要素 = 1段落） */
  intro: string[];
  facts: { label: string; value: string }[];
  highlights: { title: string; description: string }[];
  scenes: string[];
  recommendedFor: string[];
  /** pricingPlans の id。空なら見積り案内のみ表示 */
  planIds: PricingPlanId[];
  /** プランが無いときの「お見積りを依頼する」の行き先 */
  estimateHref?: string;
  pricingNote: string;
  flow: { number: string; title: string; description: string }[];
  /** faqItems の id */
  faqIds: string[];
  cta: {
    title: string;
    description: string;
    primaryButton: { text: string; href: string };
    secondaryButton?: { text: string; href: string };
  };
}

export const spaceDetails: Record<string, SpaceDetail> = {
  coworking: {
    catchcopy: ["静けさの中で、", "自分の仕事に向き合う。"],
    intro: [
      "自宅では気が散る、カフェでは長居しづらい。そんなときに、腰を据えて仕事ができる場所です。",
      "全館に高速Wi-Fiを備え、電源もご用意しています。オンライン会議から資料づくりまで、一日の仕事をここで進められます。",
      "使いたい日だけならスポット（3時間500円〜）、よく通うなら月額の会員プラン（5,500円／月〜）。使い方に合わせてお選びいただけます（すべて税込）。",
    ],
    facts: [
      {
        label: "営業時間",
        value: `${siteConfig.hours.regular}（最終入館 ${siteConfig.hours.lastEntry}）`,
      },
      { label: "延長利用", value: siteConfig.hours.extension },
      { label: "料金", value: "スポット 500円/3時間・1,000円/日、会員プラン 5,500円/月〜（税込）" },
      { label: "設備", value: "高速Wi-Fi・電源" },
      { label: "印刷", value: "プリンター・スキャナー常設" },
      { label: "飲食", value: "持ち込み可（セルフドリンクは100円/1名）" },
    ],
    highlights: [
      {
        title: "高速Wi-Fiと電源",
        description:
          "全館で高速Wi-Fiを無料でお使いいただけます。オンライン会議やクラウドでの作業にも対応します。",
      },
      {
        title: "飲食物の持ち込み可",
        description:
          "飲食物の持ち込みができるので、昼食をはさんで一日じっくり作業できます。セルフドリンクサービスは100円／1名（税込）です。",
      },
      {
        title: "印刷・スキャンがその場で",
        description:
          "高性能プリンター・スキャナーを常設。契約書の印刷や書類の取り込みも、外に出ずに済ませられます。",
      },
      {
        title: "使い方に合わせた料金",
        description:
          "入会金なしのスポットは3時間500円・1日1,000円。通う曜日や時間帯に合わせて、月額の会員プランもお選びいただけます。",
      },
    ],
    scenes: [
      "日々のデスクワーク",
      "リモートワーク",
      "オンライン会議",
      "資料・企画書づくり",
      "勉強・自己学習",
    ],
    recommendedFor: [
      "自宅だと集中しにくいリモートワーカー",
      "決まった拠点を持たずに働くフリーランス",
      "移動や外出の合間に作業したい方",
      "週に数日だけ使える作業場所を探している方",
    ],
    planIds: ["membership", "spot"],
    pricingNote:
      "ひとりで作業するときの料金です。たまに使うならスポット、よく通うなら月額の会員プランがお得です。会員プランの方は、会議・イベントでのスペース利用も半額になります。",
    flow: [
      {
        number: "01",
        title: "プランを選ぶ",
        description: "使いたい日だけのスポットか、月額の会員プランかをお選びください",
      },
      {
        number: "02",
        title: "ご来館・ご予約",
        description: "日時指定のご予約はフォームから承ります",
      },
      {
        number: "03",
        title: "ご利用開始",
        description: "Wi-Fi・電源をご利用いただけます",
      },
    ],
    faqIds: ["visitor", "hours", "wifi", "food", "payment"],
    cta: {
      title: "まずはお気軽にご利用ください。",
      description: "ご利用の日時が決まっていれば、Webで事前にご予約いただけます。",
      primaryButton: { text: "コワーキングを予約する", href: reserveHref("coworking") },
      secondaryButton: { text: "料金を見る", href: "/pricing" },
    },
  },
  meeting: {
    catchcopy: ["打ち合わせから研修まで、", "人数に合わせて整える。"],
    intro: [
      "数名の打ち合わせから、数十名規模のセミナーや研修まで。人数と内容に合わせて、レイアウトを変えてご利用いただけます。",
      "着席なら最大80名まで対応します。Wi-Fiと印刷設備が揃っているので、資料の準備も会場でそのまま行えます。",
      "ご予約は1時間単位で承ります。人数とご利用内容に合わせて、料金をご案内します。",
    ],
    facts: [
      {
        label: "収容人数",
        value: `少人数〜着席最大${siteConfig.capacity.seated}名`,
      },
      { label: "利用時間", value: siteConfig.hours.regular },
      { label: "予約単位", value: "1時間単位" },
      { label: "設備", value: "高速Wi-Fi・プリンター・スキャナー" },
      { label: "料金", value: "ご利用内容に応じてご案内" },
    ],
    highlights: [
      {
        title: "人数に合わせたレイアウト",
        description:
          `少人数の打ち合わせから着席${siteConfig.capacity.seated}名のセミナーまで、用途に合わせて空間を組み替えられます。`,
      },
      {
        title: "1時間単位で予約",
        description:
          "必要な時間だけ、1時間単位でご予約いただけます。開始・終了時刻はフォームから選べます。",
      },
      {
        title: "資料の印刷もその場で",
        description:
          "プリンター・スキャナーを常設。配布資料の追加印刷など、直前の準備にも対応できます。",
      },
      {
        title: "人数・内容に合わせてご案内",
        description:
          "会議・セミナーでのご利用料金は、人数・時間・ご利用内容に応じてご案内します。まずはご相談ください。",
      },
    ],
    scenes: [
      "打ち合わせ・商談",
      "社内会議",
      "セミナー・研修",
      "採用面接・説明会",
      "勉強会",
    ],
    recommendedFor: [
      "来客との打ち合わせ場所を探している方",
      "社外で会議や研修を行いたい企業",
      "セミナー・勉強会を主催する方",
      "定例ミーティングの場所を確保したいチーム",
    ],
    planIds: [],
    estimateHref: contactHref("general"),
    pricingNote:
      "会議・セミナーでのご利用料金は、人数・時間・ご利用内容に応じてご案内します。お気軽にお問い合わせください。",
    flow: reserveData.steps,
    faqIds: ["corporate", "event", "wifi", "parking"],
    cta: {
      title: "会議・セミナーのご予約を承ります。",
      description: "日時や人数が決まっていなくても、まずはご相談ください。",
      primaryButton: { text: "会議室を予約する", href: reserveHref("meeting") },
      secondaryButton: { text: "お問い合わせ", href: contactHref("general") },
    },
  },
  address: {
    catchcopy: ["富士市吉原に、", "事業の拠点を。"],
    intro: [
      "法人登記や、名刺・Webサイトに載せる事業所住所として、橘香堂の住所をご利用いただけます。自宅の住所を公開したくない方にも。",
      "住所利用・登記利用・ポスト利用のオプションをご用意しています。住所だけでなく、実際に働ける場所があるのが特長です。",
      "料金は、住所利用 3,300円／月、登記利用 11,000円／月、ポスト利用 5,500円／月（すべて税込）です。",
    ],
    facts: [
      {
        label: "登録住所",
        value: `${siteConfig.address.postal} ${siteConfig.address.full}`,
      },
      { label: "住所利用", value: "3,300円 / 月（税込）" },
      { label: "登記利用", value: "11,000円 / 月（税込）" },
      { label: "ポスト利用", value: "5,500円 / 月（税込・対象範囲はお問い合わせ）" },
      { label: "転送", value: "郵便物・電話の転送は行っておりません" },
      { label: "荷物", value: "配送会社等からの荷物の受取りは不可" },
    ],
    highlights: [
      {
        title: "法人登記に対応",
        description:
          "登記利用オプションで、橘香堂の住所で商業登記ができます。富士市での開業・起業の拠点として。詳細はレンタルオフィス契約書の定めによります。",
      },
      {
        title: "住所利用・ポスト利用",
        description:
          "名刺やWebサイトに載せる事業所住所としてご利用いただけます。ポスト利用の受取対象範囲（郵便物のみか、宅配便を含むか）は書類に明記がないため、お問い合わせください。",
      },
      {
        title: "転送・荷物のお預かりについて",
        description:
          "郵便物の転送、電話の転送は行っておりません。また、配送会社等からの荷物の受取りはお受けしておりません。",
      },
      {
        title: "住所と働く場所をひとつに",
        description:
          "登録した住所で、そのまま仕事ができます。住所だけのバーチャルオフィスとの違いです。",
      },
    ],
    scenes: [
      "法人登記",
      "事業所住所",
      "名刺・Webサイトへの記載",
      "ポスト利用",
      "取引先との打ち合わせ",
    ],
    recommendedFor: [
      "富士市で起業・開業する方",
      "自宅住所を公開したくない個人事業主",
      "静岡県内に拠点を置きたい県外の企業",
      "登記と作業場所をまとめたい方",
    ],
    planIds: ["options"],
    pricingNote:
      "会員の追加オプションとして、住所利用・登記利用・ポスト利用をご用意しています。ポスト利用の対象範囲や、組み合わせる会員プランについてはお問い合わせください。",
    flow: [
      {
        number: "01",
        title: "お問い合わせ",
        description: "フォームまたはお電話でご連絡ください",
      },
      {
        number: "02",
        title: "プランのご案内",
        description: "ご利用の形に合わせて内容と料金をご説明します",
      },
      {
        number: "03",
        title: "ご利用開始",
        description: "お手続き完了後、住所をご利用いただけます",
      },
    ],
    faqIds: ["address", "corporate", "payment"],
    cta: {
      title: "住所登録のご相談を承ります。",
      description: "登記や郵便物の扱いなど、わからないことがあればお問い合わせください。",
      primaryButton: { text: "住所登録について問い合わせる", href: contactHref("address") },
      secondaryButton: { text: "料金プランを見る", href: "/pricing" },
    },
  },
  event: {
    catchcopy: ["人が集まる場を、", "かたちにする。"],
    intro: [
      `展示会、ワークショップ、懇親会まで。着席で最大${siteConfig.capacity.seated}名、スタンディングなら最大${siteConfig.capacity.standing}名まで対応できる多目的スペースです。`,
      "机や椅子の配置は、イベントの内容に合わせて調整できます。貸切でのご利用も承ります。",
      "日程や人数、内容が固まっていない段階でも構いません。まずはやりたいことをお聞かせください。",
    ],
    facts: [
      { label: "着席", value: `最大${siteConfig.capacity.seated}名` },
      { label: "スタンディング", value: `最大${siteConfig.capacity.standing}名` },
      { label: "貸切", value: "対応" },
      { label: "設備", value: "高速Wi-Fi・プリンター・スキャナー" },
      { label: "アクセス", value: accessInfo.bus },
      { label: "料金", value: "内容に応じてお見積り" },
    ],
    highlights: [
      {
        title: `最大${siteConfig.capacity.standing}名の収容力`,
        description:
          `着席${siteConfig.capacity.seated}名、スタンディング${siteConfig.capacity.standing}名。小さな集まりから、地域のイベントまで対応します。`,
      },
      {
        title: "内容に合わせたレイアウト",
        description:
          "展示・講演・ワークショップなど、目的に合わせて空間をつくれます。",
      },
      {
        title: "貸切での利用",
        description:
          "スペースを貸し切ってご利用いただけます。周りを気にせず、イベントに集中できます。",
      },
      {
        title: "吉原の中心部から",
        description:
          "吉原中央駅バス停から徒歩5分。周辺にはコインパーキングもあります。",
      },
    ],
    scenes: [
      "展示会",
      "ワークショップ",
      "セミナー・講演会",
      "懇親会・パーティー",
      "ヨガ・各種教室",
    ],
    recommendedFor: [
      "地域でイベントや展示会を開きたい方",
      "ワークショップや教室の会場を探している方",
      "社内イベント・懇親会を企画している企業",
      "貸切できるスペースを探している方",
    ],
    planIds: [],
    estimateHref: contactHref("event"),
    pricingNote:
      "イベント・貸切の料金は、日時・人数・内容をうかがったうえでお見積りします。",
    flow: [
      {
        number: "01",
        title: "ご相談",
        description: "日程・人数・内容をフォームでお知らせください",
      },
      {
        number: "02",
        title: "お見積り・打ち合わせ",
        description: "レイアウトと料金をご提案します",
      },
      {
        number: "03",
        title: "当日のご利用",
        description: "確定した内容で、スペースをご利用いただけます",
      },
    ],
    faqIds: ["event", "parking", "payment"],
    cta: {
      title: "イベント・貸切のご相談を承ります。",
      description: "日程や人数が未定でも構いません。まずはお気軽にご相談ください。",
      primaryButton: { text: "イベントを相談する", href: contactHref("event") },
      secondaryButton: { text: "貸切の日程を予約する", href: reserveHref("private") },
    },
  },
};

// ====================================
// About page (/about)
// ====================================

export const aboutPageData = {
  intro: {
    title: "About",
    titleJa: `${brandWithReading}について`,
    description: siteConfig.description,
  },
  concept: {
    heading: ["集中、つながり、", "自由な働き方を。"],
    paragraphs: [
      `${brandWithReading}は、ただ作業をする場所ではありません。集中して仕事に向き合い、必要なときには人とつながり、用途に応じて空間を自在に使える——そんな、新しい働き方のための場所です。`,
      "富士市吉原の静かな環境の中で、起業家、フリーランス、リモートワーカーの皆さまの日々の仕事と成長をサポートいたします。",
    ],
  },
  values: [
    {
      titleEn: "Focus",
      title: "集中する",
      description:
        "静かな空間に、高速Wi-Fi・電源。自分の仕事に向き合うための環境を、最初から整えています。",
    },
    {
      titleEn: "Connect",
      title: "つながる",
      description:
        "打ち合わせや商談、セミナーや勉強会。人と会い、話すための場所としてもお使いいただけます。",
    },
    {
      titleEn: "Flexible",
      title: "自在に使う",
      description: `時間単位のスペース利用から会員オプション、法人登記、最大${siteConfig.capacity.standing}名のイベントまで。働き方に合わせて使い方を選べます。`,
    },
  ],
  audiences: [
    {
      title: "起業家",
      description: "富士市での開業・起業の拠点に。法人登記にも対応しています。",
    },
    {
      title: "フリーランス",
      description: "決まった拠点を持たずに働く方の、日々の仕事場に。",
    },
    {
      title: "リモートワーカー",
      description: "自宅では集中しにくいときの、もうひとつの仕事場に。",
    },
    {
      title: "企業・団体",
      description: "社外での会議や研修、地域でのイベントの会場に。",
    },
  ],
  overview: [
    { label: "名称", value: listingName },
    { label: "所在地", value: `${siteConfig.address.postal} ${siteConfig.address.full}` },
    {
      label: "営業時間",
      value: `${siteConfig.hours.days} ${siteConfig.hours.regular}（最終入館 ${siteConfig.hours.lastEntry}）`,
    },
    { label: "延長利用", value: siteConfig.hours.extension },
    {
      label: "収容人数",
      value: `着席最大${siteConfig.capacity.seated}名 / スタンディング最大${siteConfig.capacity.standing}名`,
    },
    { label: "設備", value: "高速Wi-Fi・電源・プリンター・スキャナー" },
    { label: "サービス", value: "コワーキング・会議室・貸切・住所登録（法人登記対応）" },
    { label: "電話番号", value: siteConfig.phone },
  ],
};

// ====================================
// Access page (/access)
// ====================================

export const accessPageData = {
  intro: {
    title: "Access",
    titleJa: "アクセス",
    description: `吉原の中心部、${accessInfo.bus}です。`,
  },
  routes: [
    {
      titleEn: "By Car",
      title: "お車でお越しの方",
      lines: [
        accessInfo.station,
        "専用駐車場はございません。周辺のコインパーキングをご利用ください。",
      ],
    },
    {
      titleEn: "By Bus",
      title: "バスでお越しの方",
      lines: [accessInfo.bus],
    },
  ],
  visitNotes: [
    "コワーキングは営業時間内にご利用いただけます。日時指定のご予約も承ります",
    `最終入館は${siteConfig.hours.lastEntry}です`,
    "ご利用時間の延長は、利用時間終了までにスタッフへご確認ください（ご予約状況により承れない場合があります）",
    "会議室・貸切・イベントのご利用は、事前にご予約・ご相談ください",
  ],
};

// ====================================
// Privacy policy (/privacy)
// ====================================

export const privacyPolicy = {
  enactedAt: "2026年9月25日",
  revisedAt: "2026年9月26日",
  preamble: `${siteConfig.officialName}（以下「当施設」といいます）は、お客様の個人情報を適切に取り扱うことを重要な責務と考え、以下のとおりプライバシーポリシーを定めます。`,
  sections: [
    {
      title: "取得する個人情報",
      body: [
        "当施設は、ご予約・お問い合わせフォーム、お電話、ご来館時のお手続きなどを通じて、お名前、メールアドレス、電話番号、ご予約内容（利用日時・人数など）、お問い合わせ内容を取得します。",
      ],
    },
    {
      title: "利用目的",
      body: ["取得した個人情報は、次の目的の範囲内で利用します。"],
      list: [
        "ご予約の受付・確認・変更・キャンセルへの対応",
        "お問い合わせへの回答およびご連絡",
        "会員契約・法人契約・住所登録サービスのお手続きと提供",
        "施設の運営およびサービスの改善",
        "ウェブサイトへの不正な送信・アクセスの防止",
        "法令に基づく対応",
      ],
    },
    {
      title: "第三者への提供",
      body: ["当施設は、次の場合を除き、ご本人の同意なく個人情報を第三者に提供しません。"],
      list: [
        "法令に基づく場合",
        "人の生命・身体または財産の保護のために必要で、ご本人の同意を得ることが難しい場合",
        "国の機関や地方公共団体などが法令の定める事務を行うことに協力する必要がある場合",
      ],
    },
    {
      title: "業務の委託",
      body: [
        "当施設は、予約情報の保管やメールの送信などの業務を外部の事業者に委託することがあります。その場合は委託先を適切に選び、個人情報が安全に管理されるよう必要な監督を行います。",
      ],
    },
    {
      title: "Cookie とボット対策",
      body: [
        "当施設のウェブサイトでは、マイページにログインした状態を保つために Cookie を使用します。この Cookie はログインの確認のためだけに使い、広告や閲覧行動の追跡には使用しません。ブラウザで Cookie を無効にしている場合は、マイページにログインできません。",
        "ご予約・お問い合わせ・マイページのログインの各フォームでは、機械的な不正送信を防ぐため、Cloudflare, Inc. の「Cloudflare Turnstile」を使用しています。その際、IP アドレスやブラウザの情報などが同社に送信されます。同社での取り扱いは、同社のプライバシーポリシー（https://www.cloudflare.com/privacypolicy/）をご確認ください。",
      ],
    },
    {
      title: "安全管理",
      body: [
        "個人情報への不正アクセス、紛失、漏えいなどを防ぐため、必要かつ適切な安全管理措置を講じます。",
      ],
    },
    {
      title: "開示・訂正・削除のご請求",
      body: [
        "ご本人から個人情報の開示・訂正・利用停止・削除のご請求があった場合は、ご本人であることを確認したうえで、法令に従い速やかに対応します。",
      ],
    },
    {
      title: "本ポリシーの改定",
      body: [
        "本ポリシーは、法令の変更などに応じて改定することがあります。改定後の内容は、本ページに掲載した時点から効力を生じます。",
      ],
    },
  ],
};
