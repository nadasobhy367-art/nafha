export type Category = "شرقي" | "فرنسي" | "عود"

export type Product = {
  slug: string
  name: string
  tagline: string
  category: Category
  price: number
  image: string
  badge?: string
  notes: { top: string[]; heart: string[]; base: string[] }
  description: string
}

export const categories: Category[] = ["شرقي", "فرنسي", "عود"]

export const products: Product[] = [
  {
    slug: "nafhat-aldhahab",
    name: "نفحة الذهب",
    tagline: "زعفران دافئ على قاعدة من العنبر",
    category: "شرقي",
    price: 1450,
    image: "p/nafhat-aldhahab.jpg",
    badge: "الأكثر مبيعاً",
    notes: {
      top: ["زعفران", "برغموت"],
      heart: ["ورد", "خشب الصندل"],
      base: ["عنبر", "مسك أبيض", "فانيلا"],
    },
    description:
      "عطر يفتح بلمسة زعفران حارّة ثم يستقر على دفء العنبر. ثباته طويل، ويصلح للمساء والمناسبات في الشتاء.",
  },
  {
    slug: "anbar",
    name: "عنبر",
    tagline: "عنبر دافئ بلمسة بحرية",
    category: "شرقي",
    price: 1750,
    image: "p/anbar.jpg",
    notes: {
      top: ["ملح بحري", "برغموت"],
      heart: ["عنبر", "لبان"],
      base: ["مسك", "خشب البلوط"],
    },
    description:
      "عنبر دافئ مع إحساس بحري خفيف. عطر شتوي عميق، ويُستخدم بكمية صغيرة لأن حضوره قوي.",
  },
  {
    slug: "khamra",
    name: "خمرة",
    tagline: "توت وفانيلا على قاعدة خشبية",
    category: "شرقي",
    price: 1550,
    image: "p/khamra.jpg",
    notes: {
      top: ["توت أحمر", "برقوق"],
      heart: ["ورد", "قرفة"],
      base: ["فانيلا", "خشب", "مسك"],
    },
    description:
      "عطر حلو دافئ بلمسة فواكه، مع قاعدة خشبية تمنع الحلاوة من أن تصبح ثقيلة. محبوب في الشتاء.",
  },
  {
    slug: "ward-taefi",
    name: "ورد طائفي",
    tagline: "ورد حقيقي مقطّر، بلا حلاوة زائدة",
    category: "شرقي",
    price: 1350,
    image: "p/ward-taefi.jpg",
    notes: {
      top: ["ورد طائفي", "ليمون"],
      heart: ["جيرانيوم", "بخور"],
      base: ["مسك", "خشب الأرز"],
    },
    description:
      "ورد طائفي مقطّر بشكل تقليدي، يعطي إحساس الورد الطازج لا العطر الصناعي. يصلح للاستخدام اليومي وللأعراس.",
  },
  {
    slug: "nada-alfajr",
    name: "ندى الفجر",
    tagline: "حمضيات باردة تفتح على خشب ناعم",
    category: "فرنسي",
    price: 1100,
    image: "p/nada-alfajr.jpg",
    notes: {
      top: ["ليمون صقلي", "جريب فروت"],
      heart: ["نعناع", "لافندر"],
      base: ["فيتيفر", "مسك"],
    },
    description:
      "عطر صيفي منعش يبدأ حمضياً ثم يهدأ على الفيتيفر. الأخف في المجموعة، ومناسب للاستخدام صباحاً.",
  },
  {
    slug: "zahrat-alnil",
    name: "زهرة النيل",
    tagline: "ياسمين مصري وزهر برتقال",
    category: "فرنسي",
    price: 1250,
    image: "p/zahrat-alnil.jpg",
    notes: {
      top: ["زهر البرتقال", "نيرولي"],
      heart: ["ياسمين مصري", "توبروز"],
      base: ["مسك", "خشب الصندل"],
    },
    description:
      "ياسمين مصري بلمسة فرنسية. عطر أنيق ومتوازن، يصلح للنهار وللخروج المسائي الخفيف.",
  },
  {
    slug: "misk-abyad",
    name: "مسك أبيض",
    tagline: "نظيف، هادئ، ويقرب من الجلد",
    category: "فرنسي",
    price: 980,
    image: "p/misk-abyad.jpg",
    notes: {
      top: ["مسك أبيض", "قطن"],
      heart: ["زنبق", "صابون"],
      base: ["خشب أبيض", "فانيلا خفيفة"],
    },
    description:
      "عطر مسك ناعم برائحة نظيفة، يحبه من لا يحب العطور الثقيلة. ثباته متوسط ويترك أثراً هادئاً على الملابس.",
  },
  {
    slug: "hareer",
    name: "حرير",
    tagline: "فاوانيا ناعمة مع مسك نظيف",
    category: "فرنسي",
    price: 1650,
    image: "p/hareer.jpg",
    badge: "جديد",
    notes: {
      top: ["ليتشي", "فاوانيا"],
      heart: ["ياسمين", "فريزيا"],
      base: ["مسك", "خشب أبيض"],
    },
    description:
      "عطر نهاري خفيف، أنثوي بلا مبالغة. مناسب للعمل وللنهار الطويل، وقريب من الجلد أكثر من كونه عطراً واضحاً.",
  },
  {
    slug: "layla-sharqiya",
    name: "ليلة شرقية",
    tagline: "بخور وعود لليالي الطويلة",
    category: "عود",
    price: 2600,
    image: "p/layla-sharqiya.jpg",
    badge: "إصدار محدود",
    notes: {
      top: ["بخور", "هيل"],
      heart: ["عود هندي", "ورد"],
      base: ["عنبر", "جلد", "مسك"],
    },
    description:
      "أقوى عطر في المجموعة. بخور وعود هندي يفتح ببطء ثم يثبت ساعات طويلة. إصدار محدود بعدد قليل من القوارير.",
  },
  {
    slug: "tawam-allayl",
    name: "توأم الليل",
    tagline: "عود وورد في قارورتين متكاملتين",
    category: "عود",
    price: 1900,
    image: "p/tawam-allayl.jpg",
    notes: {
      top: ["ورد", "قرنفل"],
      heart: ["عود", "باتشولي"],
      base: ["عنبر", "مسك أسود"],
    },
    description:
      "مزيج عود وورد متوازن، يُباع كقارورتين صغيرتين: واحدة للنهار وأخرى للمساء بنفس التركيز.",
  },
  {
    slug: "dukhan",
    name: "دخان",
    tagline: "دخان عود أسود بلمسة جلدية",
    category: "عود",
    price: 2400,
    image: "p/dukhan.jpg",
    notes: {
      top: ["عود أسود", "قرفة"],
      heart: ["جلد", "تبغ"],
      base: ["فيتيفر", "عنبر"],
    },
    description:
      "عطر جريء برائحة الدخان والجلد. ليس للجميع، لكن من يحبه لا يغيّره. مناسب للسهرات الشتوية.",
  },
  {
    slug: "oud-malaki",
    name: "عود ملكي",
    tagline: "عود كمبودي نقي بلمسة دخانية",
    category: "عود",
    price: 2000,
    image: "p/oud-malaki.jpg",
    notes: {
      top: ["عود كمبودي", "فلفل أسود"],
      heart: ["باتشولي", "جلد"],
      base: ["صندل", "عنبر رمادي"],
    },
    description:
      "خلاصة عود ثقيلة تبدأ دخانية ثم تنعم بالصندل. قطرة واحدة تكفي، ورائحته تبقى على الملابس أياماً.",
  },
]

export const getProduct = (slug?: string) => products.find((p) => p.slug === slug)

export const priceFor = (p: Product, size: number) =>
  size === 100 ? Math.round((p.price * 1.6) / 10) * 10 : p.price
