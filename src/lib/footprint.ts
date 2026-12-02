// Infeworks — nationwide field footprint (corporate portfolio 2026, "18 Governorates").
// Governorate / city centroids only, never a precise facility position. These points
// show where the company has mobilized; published project dossiers are plotted
// separately from the catalogue and stay the only clickable markers on the map.

import type { Bi } from "./sectors";

/** A project the 2026 portfolio lists at this location; slug links to its page when published. */
export type FootprintWork = Bi & { slug?: string };

export type FootprintSite = {
  id: string;
  lat: number;
  lng: number;
  place: Bi;
  governorate: Bi;
  works: FootprintWork[];
};

const W = {
  qabs: {
    en: "Qabs Min Noor Mosque & Service Complex",
    ar: "مسجد ومجمع خدمات قبس من نور",
    slug: "qabs-min-nour-mosque",
  },
  sadatRo: {
    en: "Pasta & Bakery Complex RO Desalination Plant",
    ar: "محطة تحلية مجمع المكرونة والمخبوزات",
    slug: "sadat-city-ro",
  },
  dairy: {
    en: "Dairy Parlor Industrial Effluent Treatment & Reuse",
    ar: "معالجة وإعادة استخدام صرف محالب الألبان",
    slug: "dairy-effluent-treatment-network",
  },
  uf: {
    en: "Ultrafiltration & Groundwater Treatment Hub",
    ar: "محطة ترشيح فائق ومعالجة مياه جوفية",
    slug: "multi-site-desalination-purification",
  },
  shubra: {
    en: "Shubra Shehab Dairy Industrial Effluent Plant",
    ar: "محطة معالجة صرف وحدة إنتاج الألبان بشبرا شهاب",
    slug: "shubra-shahab-industrial-wastewater",
  },
  tukh: { en: "Tukh 1,400 m³ Underground RC Reservoir", ar: "خزان أرضي خرساني 1,400 م³ — طوخ" },
  ameriya: {
    en: "Ameriya Cold-Storage Complex Utilities & Buildings",
    ar: "مرافق ومباني مجمع العامرية للتخزين المبرد",
    slug: "ameriya-cold-storage",
  },
  matamir: { en: "Abu El-Matamir Water Purification Plant", ar: "محطة تنقية مياه أبو المطامير" },
  kafr: {
    en: "West Kafr El-Sheikh & Regional Booster Stations",
    ar: "محطات رفع غرب كفر الشيخ والمحطات الإقليمية",
  },
  merreikh: { en: "Al-Merreikh Stadium Upgrade", ar: "تطوير استاد المريخ" },
  coldStores: { en: "Regional Cold-Stores", ar: "ثلاجات تخزين إقليمية" },
  arish: {
    en: "El-Arish Airport 9 km Water Main & Booster",
    ar: "خط مياه مطار العريش 9 كم ومحطة الرفع",
    slug: "arish-water-supply",
  },
  rafah: { en: "New Rafah Networks for 3,000+ Units", ar: "شبكات رفح الجديدة لأكثر من 3,000 وحدة" },
  salamSewer: {
    en: "Al-Salam City Gravity Sewerage Network",
    ar: "شبكة الصرف بالانحدار — مدينة السلام",
    slug: "sisi-city-wastewater",
  },
  salamWater: {
    en: "Al-Salam City Potable Water Network",
    ar: "شبكة مياه الشرب — مدينة السلام",
    slug: "sisi-city-water-supply-network",
  },
  marble: {
    en: "Marble Factory Desalination Plants",
    ar: "محطات تحلية مصانع الرخام",
    slug: "marble-factory-desalination-plants",
  },
  safaga: {
    en: "Safaga–Qena Km 5 Regional Water Booster Station",
    ar: "محطة رفع مياه إقليمية — الكيلو 5 سفاجا–قنا",
  },
  qarunNetworks: {
    en: "Water, Sewer & 16-Bar Fire-Fighting Networks",
    ar: "شبكات المياه والصرف والحريق 16 بار",
  },
  goatFarm: {
    en: "Boer Goat Farm Infrastructure",
    ar: "مرافق مزرعة الماعز البور",
    slug: "qibili-qarun-goat-farm-utilities",
  },
  beniSuef: {
    en: "Beni Suef Municipal Wastewater Treatment Plant",
    ar: "محطة معالجة صرف صحي — بني سويف",
    slug: "beni-suef-water-wastewater",
  },
  forest: {
    en: "300-Feddan Forest Reuse Filtration",
    ar: "ترشيح مياه إعادة الاستخدام لغابة 300 فدان",
  },
  azhar: { en: "Al-Azhar Educational Institute", ar: "معهد أزهري تعليمي" },
  minyaWells: {
    en: "Deep Wells & Solar Pumping Package",
    ar: "آبار عميقة ومحطات ضخ بالطاقة الشمسية",
    slug: "rural-egypt-wells-minya",
  },
  awlad: {
    en: "10.4 km Sewage Force Main & Deep Lift Station",
    ar: "خط طرد صرف 10.4 كم ومحطة رفع عميقة",
    slug: "awlad-el-sheikh-pumping",
  },
  kilh: { en: "El-Kilh Potable Water Purification Station", ar: "محطة تنقية مياه الشرب بالكلح" },
  rish: { en: "Abu El-Rish Bahary Potable Water Station", ar: "محطة مياه الشرب بأبو الريش بحري" },
  toshka: {
    en: "Potable Water & Wastewater Stations (22 + 22)",
    ar: "محطات مياه الشرب والصرف الصحي (22 + 22)",
    slug: "toshka-pumping-stations",
  },
  owinatMbbr: {
    en: "64,000-Tonne Cold-Store MBBR Plant",
    ar: "محطة MBBR لمجمع التبريد 64,000 طن",
    slug: "toshka-pumping-stations",
  },
  abuMinqar: {
    en: "Farm Irrigation & Deep Well Systems",
    ar: "شبكات ري وآبار عميقة للمزارع",
    slug: "abu-minqar-agricultural-farm-utilities",
  },
} satisfies Record<string, FootprintWork>;

const WORKS: Record<string, FootprintWork[]> = {
  "new-capital": [W.qabs],
  "el-shorouk": [],
  "sadat-city": [W.sadatRo, W.dairy],
  "shubra-shehab-tukh": [W.shubra, W.tukh],
  ameriya: [W.ameriya],
  "el-hamam": [W.uf, W.dairy],
  "wadi-el-natrun": [W.uf, W.dairy],
  "abu-el-matamir": [W.matamir],
  "kafr-el-sheikh": [W.kafr],
  "port-said": [W.merreikh],
  "el-arish": [W.arish],
  "new-rafah": [W.rafah],
  "al-salam-city": [W.salamSewer, W.salamWater],
  "bir-el-abd": [],
  "ras-sudr": [W.marble],
  nuweiba: [],
  safaga: [W.safaga],
  "qibli-qarun": [W.qarunNetworks, W.goatFarm, W.uf],
  "beni-suef": [W.beniSuef, W.forest],
  minya: [W.azhar, W.minyaWells, W.coldStores],
  "dar-el-salam": [W.awlad],
  "nagaa-hammadi": [W.kilh],
  "abu-el-rish": [W.rish],
  toshka: [W.toshka],
  "east-owinat": [W.toshka, W.owinatMbbr, W.coldStores],
  "abu-minqar": [W.abuMinqar],
};

const SITES: Omit<FootprintSite, "works">[] = [
  // Cairo, Delta & North Coast
  {
    id: "new-capital",
    lat: 30.02,
    lng: 31.7,
    place: { en: "New Administrative Capital (R3)", ar: "العاصمة الإدارية الجديدة (R3)" },
    governorate: { en: "Cairo", ar: "القاهرة" },
  },
  {
    id: "el-shorouk",
    lat: 30.13,
    lng: 31.6,
    place: { en: "El-Shorouk", ar: "الشروق" },
    governorate: { en: "Cairo", ar: "القاهرة" },
  },
  {
    id: "sadat-city",
    lat: 30.38,
    lng: 30.52,
    place: { en: "Sadat City", ar: "مدينة السادات" },
    governorate: { en: "Menoufia", ar: "المنوفية" },
  },
  {
    id: "shubra-shehab-tukh",
    lat: 30.33,
    lng: 31.21,
    place: { en: "Shubra Shehab & Tukh", ar: "شبرا شهاب وطوخ" },
    governorate: { en: "Qalyubia", ar: "القليوبية" },
  },
  {
    id: "ameriya",
    lat: 30.99,
    lng: 29.83,
    place: { en: "Ameriya", ar: "العامرية" },
    governorate: { en: "Alexandria", ar: "الإسكندرية" },
  },
  {
    id: "el-hamam",
    lat: 30.83,
    lng: 29.39,
    place: { en: "El-Hamam & North Coast", ar: "الحمام والساحل الشمالي" },
    governorate: { en: "Matrouh", ar: "مطروح" },
  },
  {
    id: "wadi-el-natrun",
    lat: 30.43,
    lng: 30.33,
    place: { en: "Wadi El-Natrun", ar: "وادي النطرون" },
    governorate: { en: "Beheira", ar: "البحيرة" },
  },
  {
    id: "abu-el-matamir",
    lat: 30.91,
    lng: 30.17,
    place: { en: "Abu El-Matamir", ar: "أبو المطامير" },
    governorate: { en: "Beheira", ar: "البحيرة" },
  },
  {
    id: "kafr-el-sheikh",
    lat: 31.2,
    lng: 30.8,
    place: { en: "West Kafr El-Sheikh", ar: "غرب كفر الشيخ" },
    governorate: { en: "Kafr El-Sheikh", ar: "كفر الشيخ" },
  },
  {
    id: "port-said",
    lat: 31.26,
    lng: 32.3,
    place: { en: "Port Said", ar: "بورسعيد" },
    governorate: { en: "Port Said", ar: "بورسعيد" },
  },
  // Sinai Peninsula & Red Sea
  {
    id: "el-arish",
    lat: 31.08,
    lng: 33.83,
    place: { en: "El-Arish Airport Corridor", ar: "محور مطار العريش" },
    governorate: { en: "North Sinai", ar: "شمال سيناء" },
  },
  {
    id: "new-rafah",
    lat: 31.24,
    lng: 34.18,
    place: { en: "New Rafah", ar: "رفح الجديدة" },
    governorate: { en: "North Sinai", ar: "شمال سيناء" },
  },
  {
    id: "al-salam-city",
    lat: 31.25,
    lng: 34.15,
    place: { en: "Al-Salam City", ar: "مدينة السلام" },
    governorate: { en: "North Sinai", ar: "شمال سيناء" },
  },
  {
    id: "bir-el-abd",
    lat: 31.02,
    lng: 33.01,
    place: { en: "Bir El-Abd", ar: "بئر العبد" },
    governorate: { en: "North Sinai", ar: "شمال سيناء" },
  },
  {
    id: "ras-sudr",
    lat: 29.59,
    lng: 32.71,
    place: { en: "Ras Sudr", ar: "رأس سدر" },
    governorate: { en: "South Sinai", ar: "جنوب سيناء" },
  },
  {
    id: "nuweiba",
    lat: 29.03,
    lng: 34.66,
    place: { en: "Nuweiba", ar: "نويبع" },
    governorate: { en: "South Sinai", ar: "جنوب سيناء" },
  },
  {
    id: "safaga",
    lat: 26.75,
    lng: 33.94,
    place: { en: "Safaga–Qena Regional Corridor", ar: "محور سفاجا – قنا" },
    governorate: { en: "Red Sea", ar: "البحر الأحمر" },
  },
  // Upper Egypt & Western Desert
  {
    id: "qibli-qarun",
    lat: 29.42,
    lng: 30.55,
    place: { en: "Qibli Qarun", ar: "قبلي قارون" },
    governorate: { en: "Fayoum", ar: "الفيوم" },
  },
  {
    id: "beni-suef",
    lat: 29.07,
    lng: 31.1,
    place: { en: "Beni Suef", ar: "بني سويف" },
    governorate: { en: "Beni Suef", ar: "بني سويف" },
  },
  {
    id: "minya",
    lat: 28.1,
    lng: 30.75,
    place: { en: "Minya", ar: "المنيا" },
    governorate: { en: "Minya", ar: "المنيا" },
  },
  {
    id: "dar-el-salam",
    lat: 26.56,
    lng: 31.7,
    place: { en: "Dar El-Salam / Awlad El-Sheikh", ar: "دار السلام / أولاد الشيخ" },
    governorate: { en: "Sohag", ar: "سوهاج" },
  },
  {
    id: "nagaa-hammadi",
    lat: 26.05,
    lng: 32.24,
    place: { en: "Nagaa Hammadi", ar: "نجع حمادي" },
    governorate: { en: "Qena", ar: "قنا" },
  },
  {
    id: "abu-el-rish",
    lat: 24.15,
    lng: 32.88,
    place: { en: "Abu El-Rish Bahary", ar: "أبو الريش بحري" },
    governorate: { en: "Aswan", ar: "أسوان" },
  },
  {
    id: "toshka",
    lat: 22.58,
    lng: 31.53,
    place: { en: "Toshka", ar: "توشكى" },
    governorate: { en: "Aswan", ar: "أسوان" },
  },
  {
    id: "east-owinat",
    lat: 22.6,
    lng: 28.7,
    place: { en: "East Owinat", ar: "شرق العوينات" },
    governorate: { en: "New Valley", ar: "الوادي الجديد" },
  },
  {
    id: "abu-minqar",
    lat: 26.5,
    lng: 27.6,
    place: { en: "Abu Minqar", ar: "أبو منقار" },
    governorate: { en: "New Valley", ar: "الوادي الجديد" },
  },
];

export const FOOTPRINT_SITES: FootprintSite[] = SITES.map((site) => ({
  ...site,
  works: WORKS[site.id] ?? [],
}));

export const FOOTPRINT_GOVERNORATE_COUNT = new Set(FOOTPRINT_SITES.map((s) => s.governorate.en))
  .size;
