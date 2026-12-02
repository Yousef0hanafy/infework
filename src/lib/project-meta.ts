// Infeworks — presentation metadata for published flagship projects.
// Keyed by project slug; complements the bilingual records held in the database.

import type { Bi } from "./sectors";

export type ProjectMeta = {
  cover: string;
  gallery: string[];
  capacity?: Bi;
  badge?: Bi;
  client?: Bi;
  consultant?: Bi | null;
  scope?: Bi;
  year?: string;
  region?: Bi;
};

export const PROJECT_META: Record<string, ProjectMeta> = {
  "sadat-city-ro": {
    cover: "/images/projects/sadat-city-ro/cover.webp",
    gallery: [
      "/images/projects/sadat-city-ro/gallery-1.webp",
      "/images/projects/sadat-city-ro/gallery-2.webp",
      "/images/projects/sadat-city-ro/gallery-3.webp",
      "/images/projects/sadat-city-ro/gallery-4.webp",
      "/images/projects/sadat-city-ro/gallery-5.webp",
      "/images/projects/sadat-city-ro/gallery-6.webp",
      "/images/projects/sadat-city-ro/gallery-7.webp",
      "/images/projects/sadat-city-ro/gallery-8.webp",
      "/images/projects/sadat-city-ro/gallery-9.webp",
      "/images/projects/sadat-city-ro/gallery-10.webp",
      "/images/projects/sadat-city-ro/gallery-11.webp",
    ],
    capacity: { en: "Twin-Train Food-Grade RO", ar: "محطة تناضح عكسي غذائية بخطين" },
    badge: { en: "Industrial RO Desalination", ar: "تحلية مياه بالتناضح العكسي" },
    client: {
      en: "Macaroni & Biscuit Factories Complex — NSPO",
      ar: "مجمع مصانع المكرونة والبسكويت — الخدمة الوطنية",
    },
    consultant: { en: "MAST Group", ar: "مجموعة ماست" },
    scope: {
      en: "Process Design · RO Supply · Skid Assembly · Commissioning · 2-Year O&M",
      ar: "تصميم العمليات · توريد التناضح العكسي · تجميع الوحدات · تشغيل تجريبي · تشغيل وصيانة لمدة عامين",
    },
    year: "2021",
    region: { en: "Sadat City, Menoufia", ar: "مدينة السادات، المنوفية" },
  },
  "toshka-pumping-stations": {
    cover: "/images/projects/toshka-pumping-stations/cover.webp",
    gallery: [
      "/images/projects/toshka-pumping-stations/gallery-2.webp",
      "/images/projects/toshka-pumping-stations/gallery-3.webp",
      "/images/projects/toshka-pumping-stations/gallery-10.webp",
    ],
    capacity: {
      en: "22 Potable Water + 22 Sewage Treatment Stations",
      ar: "22 محطة مياه شرب + 22 محطة معالجة صرف صحي",
    },
    badge: {
      en: "44-Station Water & Wastewater Programme",
      ar: "برنامج 44 محطة مياه وصرف صحي",
    },
    client: {
      en: "National Service Projects Organization (NSPO)",
      ar: "جهاز مشروعات الخدمة الوطنية",
    },
    consultant: {
      en: "Al-Amar Group",
      ar: "مجموعة العمار",
    },
    scope: {
      en: "Purification Trains · Biological STPs & MBBR · Steel Canopies & Slabs · Commissioning & As-Built",
      ar: "خطوط تنقية مياه الشرب · محطات صرف بيولوجية وMBBR · مظلات معدنية وقواعد · تشغيل تجريبي ومستندات As-Built",
    },
    year: "2022",
    region: { en: "Toshka & East Owinat", ar: "توشكى وشرق العوينات" },
  },
  "toshka-farm-potable-water-plant": {
    cover: "/images/projects/toshka-farm-potable-water-plant/cover.webp",
    gallery: [
      "/images/projects/toshka-farm-potable-water-plant/gallery-1.webp",
      "/images/projects/toshka-farm-potable-water-plant/gallery-9.webp",
    ],
    capacity: {
      en: "150 m³/day Potable Purification Station",
      ar: "محطة تنقية مياه شرب 150 م³/يوم",
    },
    badge: {
      en: "Potable Water Purification Station",
      ar: "محطة تنقية مياه شرب متكاملة",
    },
    client: {
      en: "National Service Projects Organization (NSPO)",
      ar: "جهاز مشروعات الخدمة الوطنية",
    },
    consultant: { en: "Al-Amar Group", ar: "مجموعة العمار" },
    scope: {
      en: "Compact Water Treatment · Clarifiers · UV Disinfection · Distribution Pumps",
      ar: "تنقية مياه مدمجة · مروقات · تعقيم UV · طلمبات توزيع",
    },
    year: "2020",
    region: { en: "Toshka, Aswan", ar: "توشكى، أسوان" },
  },
  "toshka-expanded-water-networks": {
    cover: "/images/projects/toshka-expanded-water-networks/cover.webp",
    gallery: [
      "/images/projects/toshka-expanded-water-networks/gallery-4.webp",
      "/images/projects/toshka-expanded-water-networks/gallery-5.webp",
      "/images/projects/toshka-expanded-water-networks/gallery-7.webp",
      "/images/projects/toshka-expanded-water-networks/gallery-8.webp",
      "/images/projects/toshka-expanded-water-networks/gallery-9.webp",
      "/images/projects/toshka-expanded-water-networks/gallery-10.webp",
      "/images/projects/toshka-expanded-water-networks/gallery-11.webp",
    ],
    capacity: { en: "Expanded Desert Lift Stations", ar: "محطات رفع مياه صحراوية مستجدة" },
    client: {
      en: "National Service Projects Organization (NSPO)",
      ar: "جهاز مشروعات الخدمة الوطنية",
    },
    consultant: { en: "MAST Group", ar: "مجموعة ماست" },
    scope: {
      en: "Wet Wells · Turbine Pumps · HDPE Manifolds · Electrical MCC",
      ar: "بيارات خرسانية · طلمبات رأسية · خطوط طرد HDPE · لوحات تحكم",
    },
    year: "2021",
    region: { en: "Toshka, Aswan", ar: "توشكى، أسوان" },
  },
  "arish-water-supply": {
    cover: "/images/projects/arish-water-supply/cover.webp",
    gallery: [
      "/images/projects/arish-water-supply/gallery-1.webp",
      "/images/projects/arish-water-supply/gallery-2.webp",
      "/images/projects/arish-water-supply/gallery-4.webp",
      "/images/projects/arish-water-supply/gallery-5.webp",
      "/images/projects/arish-water-supply/gallery-8.webp",
      "/images/projects/arish-water-supply/gallery-10.webp",
      "/images/projects/arish-water-supply/gallery-11.webp",
    ],
    capacity: { en: "Regional Trunk Lines & Booster Stations", ar: "خطوط نقل رئيسية ومحطات رافع" },
    client: {
      en: "Al-Organi Group",
      ar: "مجموعة العرجاني (أبناء سيناء)",
    },
    consultant: { en: "Amar Group", ar: "مجموعة عمار" },
    scope: {
      en: "Supply Trunk Lines · Strategic Storage Tanks · Booster Stations · Valve Chambers",
      ar: "خطوط التغذية الناقلة · خزانات التكديس الاستراتيجية · محطات الرفع · غرف المحابس",
    },
    year: "2024",
    region: { en: "Arish Airport & North Sinai", ar: "مطار العريش وشمال سيناء" },
  },
  "awlad-el-sheikh-pumping": {
    cover: "/images/projects/awlad-el-sheikh-pumping/cover.webp",
    gallery: [
      "/images/projects/awlad-el-sheikh-pumping/gallery-2.webp",
      "/images/projects/awlad-el-sheikh-pumping/gallery-3.webp",
    ],
    capacity: {
      en: "10.4 km Sewage Force Main + Deep RC Lift Station",
      ar: "خط طرد صرف 10.4 كم + بيارة رفع عميقة",
    },
    badge: { en: "Hayah Karima Rural Sanitation", ar: "صرف صحي ريفي — حياة كريمة" },
    client: {
      en: "Engineering Authority · Hayah Karima",
      ar: "الهيئة الهندسية · حياة كريمة",
    },
    consultant: { en: "Third Field Army Engineering Department", ar: "شعبة المهندسين العسكريين" },
    scope: {
      en: "Route Survey · Force Main Laying · Deep RC Caisson & Dewatering · Hydrostatic Testing",
      ar: "رفع المسار · تنفيذ خط الطرد · بيارة خرسانية عميقة ونزح مياه · اختبار الضغط الهيدروليكي",
    },
    year: "2022",
    region: { en: "Dar El-Salam (Awlad El-Sheikh), Sohag", ar: "دار السلام (أولاد الشيخ)، سوهاج" },
  },
  "east-delta-wastewater": {
    cover: "/images/projects/east-delta-wastewater/cover.webp",
    gallery: [
      "/images/projects/east-delta-wastewater/gallery-1.webp",
      "/images/projects/east-delta-wastewater/gallery-2.webp",
      "/images/projects/east-delta-wastewater/gallery-3.webp",
      "/images/projects/east-delta-wastewater/gallery-4.webp",
      "/images/projects/east-delta-wastewater/gallery-5.webp",
    ],
    capacity: { en: "Municipal Wastewater Treatment", ar: "محطة معالجة مياه الصرف الصحي البلدية" },
    badge: { en: "Municipal Wastewater Treatment", ar: "معالجة الصرف الصحي" },
    client: {
      en: "National Potable Water & Sanitation Authority (NOPWASD)",
      ar: "الهيئة القومية لمياه الشرب والصرف الصحي",
    },
    consultant: { en: "Delta Infrastructure Advisory", ar: "استشاريو البنية التحتية بالدلتا" },
    scope: {
      en: "Biological Treatment · Aeration Basins · Clarifiers · Sludge Handling · Disinfection",
      ar: "معالجة بيولوجية · أحواض تهوية · مروقات ثانوية · تجفيف حمأة · تعقيم نهائي",
    },
    year: "2023",
    region: { en: "East Delta", ar: "دلتا الشرق" },
  },
  "north-coast-desalination": {
    cover: "/images/projects/north-coast-desalination/cover.webp",
    gallery: [
      "/images/projects/north-coast-desalination/gallery-1.webp",
      "/images/projects/north-coast-desalination/gallery-2.webp",
      "/images/projects/north-coast-desalination/gallery-4.webp",
      "/images/projects/north-coast-desalination/gallery-5.webp",
      "/images/projects/north-coast-desalination/gallery-7.webp",
      "/images/projects/north-coast-desalination/gallery-8.webp",
      "/images/projects/north-coast-desalination/gallery-9.webp",
      "/images/projects/north-coast-desalination/gallery-10.webp",
      "/images/projects/north-coast-desalination/gallery-11.webp",
    ],
    capacity: { en: "Multi-Unit Brackish RO Trains", ar: "وحدات تحلية متتابعة بالتناضح العكسي" },
    client: {
      en: "Commercial & Regional Development Authority",
      ar: "جهاز تنمية وتطوير المشروعات الإقليمية والساحلية",
    },
    consultant: { en: "Coastal Water Works Committee", ar: "لجنة الأعمال المائية الساحلية" },
    scope: {
      en: "Pre-Filtration · Brackish RO Trains · Chemical Dosing · Lab Quality Verification",
      ar: "مراحل الفلترة الرملية والميكرونية · وحدات التناضح العكسي · منظومة الحقن الكيميائي",
    },
    year: "2019",
    region: { en: "El Hamam & Coastal Strip, Matrouh", ar: "الحمام والشريط الساحلي، مطروح" },
  },
  "multi-site-desalination-purification": {
    cover: "/images/projects/multi-site-desalination-purification/cover.webp",
    gallery: [
      "/images/projects/multi-site-desalination-purification/gallery-1.webp",
      "/images/projects/multi-site-desalination-purification/gallery-2.webp",
      "/images/projects/multi-site-desalination-purification/gallery-3.webp",
      "/images/projects/multi-site-desalination-purification/gallery-4.webp",
      "/images/projects/multi-site-desalination-purification/gallery-5.webp",
      "/images/projects/multi-site-desalination-purification/gallery-6.webp",
      "/images/projects/multi-site-desalination-purification/gallery-7.webp",
      "/images/projects/multi-site-desalination-purification/gallery-9.webp",
      "/images/projects/multi-site-desalination-purification/gallery-11.webp",
    ],
    capacity: {
      en: "Multi-Site Decentralized RO Stations",
      ar: "محطات تحلية مياه بالتناضح العكسي متعددة المواقع",
    },
    client: {
      en: "National Service Projects Organizations",
      ar: "جهاز مشروعات الخدمة الوطنية",
    },
    consultant: { en: "MAST Group", ar: "مجموعة ماست" },
    scope: {
      en: "Skid Fabrication · RO Trains · Pre-Filtration · Multi-Site Commissioning",
      ar: "تصنيع شاسيهات · وحدات تناضح عكسي · فلترة أولية · تشغيل متعدد المواقع",
    },
    year: "2020",
    region: {
      en: "El Hamam, Fayoum, New Valley & Wadi Natrun",
      ar: "الحمام، الفيوم، الوادي الجديد، وادي النطرون",
    },
  },
  "dairy-effluent-treatment-network": {
    cover: "/images/projects/dairy-effluent-treatment-network/cover.webp",
    gallery: [
      "/images/projects/dairy-effluent-treatment-network/gallery-1.webp",
      "/images/projects/dairy-effluent-treatment-network/gallery-2.webp",
      "/images/projects/dairy-effluent-treatment-network/gallery-3.webp",
      "/images/projects/dairy-effluent-treatment-network/gallery-4.webp",
      "/images/projects/dairy-effluent-treatment-network/gallery-5.webp",
      "/images/projects/dairy-effluent-treatment-network/gallery-6.webp",
    ],
    capacity: { en: "High-Load Organic Effluent Treatment", ar: "معالجة صرف عضوي عالي الأحمال" },
    client: {
      en: "National Livestock Production Directorate",
      ar: "جهاز مشروعات الإنتاج الحيواني",
    },
    consultant: {
      en: "Environmental Engineering Advisory Board",
      ar: "هيئة الاستشارات البيئية والهندسية",
    },
    scope: {
      en: "Biological Treatment · Aeration Basins · Clarifiers · Sludge Dewatering",
      ar: "معالجة بيولوجية · أحواض تهوية · مروقات · نزح الحمأة",
    },
    year: "2020",
    region: { en: "El Hamam, Wadi Natrun, Sadat & Yesh", ar: "الحمام، وادي النطرون، السادات، يشع" },
  },
  "food-city-treatment": {
    cover: "/hero/food-city-treatment/00-cover.webp",
    gallery: [
      "/hero/food-city-treatment/01-wet-well.webp",
      "/hero/food-city-treatment/02-discharge-valves.webp",
      "/hero/food-city-treatment/03-gravity-sewer.webp",
      "/hero/food-city-treatment/04-control-panel.webp",
      "/hero/food-city-treatment/05-canopy-foundation.webp",
    ],
    capacity: { en: "50 m³/day Industrial Wastewater", ar: "50 م³/يوم صرف صناعي غذائي" },
    badge: {
      en: "Industrial Agro-Effluent Treatment Train",
      ar: "محطة معالجة صرف صناعي غذائي متقدمة",
    },
    client: {
      en: "Food City Industrial Complex (Biscuit Factory)",
      ar: "مجمع المدينة الغذائية الصناعي (مصنع البسكويت)",
    },
    consultant: { en: "MAST Engineering Consultants", ar: "استشاريو ماست الهندسيون" },
    scope: {
      en: "Biological & Chemical Treatment · Skid Fabrication · Compliance Testing · Handover",
      ar: "معالجة بيولوجية وكيميائية · تصنيع الوحدات · اختبارات المطابقة البيئية · التسليم",
    },
    year: "2021",
    region: { en: "Sadat City Industrial Zone", ar: "المنطقة الصناعية بالسادات" },
  },
  "qabs-min-nour-mosque": {
    cover: "/images/projects/qabs-min-nour-mosque/cover.webp",
    gallery: [
      "/images/projects/qabs-min-nour-mosque/gallery-1.webp",
      "/images/projects/qabs-min-nour-mosque/gallery-2.webp",
    ],
    capacity: {
      en: "2,050 m² Built Area · 1,500 Worshipers",
      ar: "مسطح بنائي 2,050 م² · سعة 1,500 مصلٍ",
    },
    client: {
      en: "Qabs Min Nour Charity Foundation",
      ar: "جمعية قبس من نور الخيرية",
    },
    consultant: {
      en: "Engineering Consultant Bureau — Qabs Min Nour",
      ar: "المكتب الاستشاري الهندسي لجمعية قبس من نور",
    },
    scope: {
      en: "Turnkey General Contracting · Civil Concrete & Dome Masonry · Architectural Stone Facades & Integrated MEP",
      ar: "مقاولات عامة متكاملة على المفتاح · الهيكل الخرساني والقباب · الواجهات الحجرية والأعمال الكهروميكانيكية",
    },
    year: "2025",
    region: {
      en: "New Administrative Capital",
      ar: "العاصمة الإدارية الجديدة",
    },
  },
  "rafah-bedouin-housing": {
    cover: "/images/projects/rafah-bedouin-housing/cover.webp",
    gallery: [
      "/images/projects/rafah-bedouin-housing/gallery-1.webp",
      "/images/projects/rafah-bedouin-housing/gallery-2.webp",
      "/images/projects/rafah-bedouin-housing/gallery-3.webp",
      "/images/projects/rafah-bedouin-housing/gallery-4.webp",
      "/images/projects/rafah-bedouin-housing/gallery-5.webp",
      "/images/projects/rafah-bedouin-housing/gallery-6.webp",
      "/images/projects/rafah-bedouin-housing/gallery-7.webp",
      "/images/projects/rafah-bedouin-housing/gallery-8.webp",
      "/images/projects/rafah-bedouin-housing/gallery-9.webp",
      "/images/projects/rafah-bedouin-housing/gallery-10.webp",
    ],
    capacity: {
      en: "Zone 1 Development · 100+ Bedouin Residential Units",
      ar: "المرحلة الأولى · أكثر من 100 وحدة سكنية بدوية متكاملة",
    },
    client: {
      en: "Al-Organi Group",
      ar: "مجموعة العرجاني (أبناء سيناء)",
    },
    consultant: {
      en: "Diaa Consulting",
      ar: "مكتب ضياء للاستشارات الهندسية",
    },
    scope: {
      en: "Housing Units · Potable Water & Sanitation Loops",
      ar: "إنشاءات مدنية ومباني سكنية · شبكات مياه الشرب والصرف الصحي",
    },
    year: "2025",
    region: { en: "Rafah, North Sinai", ar: "رفح، شمال سيناء" },
  },
  "sisi-city-wastewater": {
    cover: "/images/projects/sisi-city-wastewater/cover.webp",
    gallery: [
      "/images/projects/sisi-city-wastewater/gallery-2.webp",
      "/images/projects/sisi-city-wastewater/gallery-3.webp",
      "/images/projects/sisi-city-wastewater/gallery-4.webp",
      "/images/projects/sisi-city-wastewater/gallery-5.webp",
      "/images/projects/sisi-city-wastewater/gallery-6.webp",
      "/images/projects/sisi-city-wastewater/gallery-7.webp",
      "/images/projects/sisi-city-wastewater/gallery-9.webp",
    ],
    capacity: {
      en: "Gravity Sewer & Stormwater Drainage Trunk Line",
      ar: "شبكة انحدار رئيسية للصرف الصحي وتصريف مياه الأمطار",
    },
    client: {
      en: "Al-Organi Group",
      ar: "مجموعة العرجاني (أبناء سيناء)",
    },
    consultant: {
      en: "AL-Shima Engineering",
      ar: "مكتب شيما للاستشارات الهندسية",
    },
    scope: {
      en: "Gravity Pipeline Laying · Inspection Manholes & Chambers · Storm Catch Basins · Hydrostatic Testing",
      ar: "مد خطوط الانحدار · غرف التفتيش والمطابق · بالوعات صرف الأمطار · الاختبارات الهيدروليكية الميدانية",
    },
    year: "2025",
    region: { en: "Al-Salam City, North Sinai", ar: "مدينة السلام، شمال سيناء" },
  },
  "salam-city-cattle-farm-networks": {
    cover: "/images/projects/salam-city-cattle-farm-networks/cover.webp",
    gallery: [
      "/images/projects/salam-city-cattle-farm-networks/gallery-1.webp",
      "/images/projects/salam-city-cattle-farm-networks/gallery-2.webp",
      "/images/projects/salam-city-cattle-farm-networks/gallery-3.webp",
      "/images/projects/salam-city-cattle-farm-networks/gallery-4.webp",
      "/images/projects/salam-city-cattle-farm-networks/gallery-5.webp",
      "/images/projects/salam-city-cattle-farm-networks/gallery-6.webp",
      "/images/projects/salam-city-cattle-farm-networks/gallery-7.webp",
      "/images/projects/salam-city-cattle-farm-networks/gallery-8.webp",
      "/images/projects/salam-city-cattle-farm-networks/gallery-9.webp",
      "/images/projects/salam-city-cattle-farm-networks/gallery-10.webp",
    ],
    capacity: {
      en: "Livestock Facility Wet Utilities · 2,500 Head Farm",
      ar: "مرافق وشبكات مجمع إنتاج حيواني سعة 2,500 رأس",
    },
    client: {
      en: "National Service Projects Organization (NSPO)",
      ar: "جهاز مشروعات الخدمة الوطنية",
    },
    consultant: {
      en: "Armed Forces Engineering Authority Consulting Directorate",
      ar: "إدارة المهندسين العسكريين — الهيئة الهندسية",
    },
    scope: {
      en: "Feedlot Potable Supply · Effluent Drainage Collection · Milking Parlor Power & Water Lines",
      ar: "شبكات التغذية للحظائر · تجميع وصرف المخلفات · شبكات المياه والكهرباء للمحالب الآلية",
    },
    year: "2025",
    region: { en: "New Salam City, North Sinai", ar: "مدينة السلام الجديدة، شمال سيناء" },
  },
  "toshka-reclamation-pumping-package": {
    cover: "/hero/toshka-reclamation-pumping-package/00-cover.webp",
    gallery: [
      "/hero/toshka-reclamation-pumping-package/01-feed-pumps.webp",
      "/hero/toshka-reclamation-pumping-package/02-water-storage.webp",
      "/hero/toshka-reclamation-pumping-package/03-disinfection.webp",
      "/hero/toshka-reclamation-pumping-package/04-wastewater-unit.webp",
      "/hero/toshka-reclamation-pumping-package/05-electrical.webp",
    ],
    capacity: {
      en: "Dual Agricultural Pumping Stations",
      ar: "محطتا ضخ ورفع زراعي",
    },
    client: {
      en: "National Service Projects Organization",
      ar: "جهاز مشروعات الخدمة الوطنية",
    },
    consultant: { en: "Al-Amar Group", ar: "مجموعة العمار" },
    scope: {
      en: "Station Civil Works · Heavy Pump Sets · Trash Screens · Control Panels",
      ar: "أعمال مدنية للمحطات · طلمبات خدمة شاقة · مصافي شوائب · لوحات التحكم",
    },
    year: "2022",
    region: { en: "Toshka, Aswan", ar: "توشكى، أسوان" },
  },
  "salam-city-water-pipeline": {
    cover: "/images/projects/salam-city-water-pipeline/cover.webp",
    gallery: [
      "/images/projects/salam-city-water-pipeline/gallery-1.webp",
      "/images/projects/salam-city-water-pipeline/gallery-2.webp",
      "/images/projects/salam-city-water-pipeline/gallery-3.webp",
      "/images/projects/salam-city-water-pipeline/gallery-4.webp",
      "/images/projects/salam-city-water-pipeline/gallery-5.webp",
      "/images/projects/salam-city-water-pipeline/gallery-6.webp",
      "/images/projects/salam-city-water-pipeline/gallery-7.webp",
      "/images/projects/salam-city-water-pipeline/gallery-8.webp",
      "/images/projects/salam-city-water-pipeline/gallery-9.webp",
      "/images/projects/salam-city-water-pipeline/gallery-10.webp",
    ],
    capacity: {
      en: "High-Pressure Strategic Water Transmission Line",
      ar: "خط مياه ناقل استراتيجي عالي الضغط من رافع الشلاق",
    },
    client: {
      en: "National Service Projects Organization (NSPO)",
      ar: "جهاز مشروعات الخدمة الوطنية",
    },
    consultant: {
      en: "AL-Shima Engineering",
      ar: "مكتب الشيما للاستشارات الهندسية",
    },
    scope: {
      en: "Transmission Pipeline Laying · Valve Chambers & Air Release · Hydrostatic Pressure Testing · Commissioning",
      ar: "مد خطوط المياه الناقلة · غرف المحابس ومحابس الهواء · اختبارات الضغط الهيدروستاتيكي · تدشين الخط",
    },
    year: "2024",
    region: {
      en: "Sheikh Zuweid to New Salam City, North Sinai",
      ar: "من الشيخ زويد إلى مدينة السلام، شمال سيناء",
    },
  },
  "beni-suef-water-wastewater": {
    cover: "/hero/beni-suef-water-wastewater/00-cover.webp",
    gallery: [
      "/hero/beni-suef-water-wastewater/01-air-blowers.webp",
      "/hero/beni-suef-water-wastewater/02-hdpe-connection.webp",
      "/hero/beni-suef-water-wastewater/03-mixing-chambers.webp",
      "/hero/beni-suef-water-wastewater/04-controls.webp",
      "/hero/beni-suef-water-wastewater/05-connection-chamber.webp",
    ],
    capacity: {
      en: "Municipal Multi-Train Treatment",
      ar: "محطات معالجة وتنقية بلدية متعددة المراحل",
    },
    client: {
      en: "Beni Suef Potable Water & Sanitation Authority",
      ar: "شركة مياه الشرب والصرف الصحي ببني سويف",
    },
    consultant: {
      en: "National Infrastructure Consulting Board",
      ar: "جهاز استشارات البنية التحتية",
    },
    scope: {
      en: "Civil Works · MEP Fit-Out · Filter Media · Commissioning",
      ar: "أعمال مدنية · كهروميكانيك · فلاتر وترويق · تشغيل تجريبي",
    },
    year: "2020",
    region: { en: "Beni Suef", ar: "بني سويف" },
  },
  "qibili-qarun-water-purification": {
    cover: "/images/projects/qibili-qarun-water-purification/cover.webp",
    gallery: [
      "/images/projects/qibili-qarun-water-purification/gallery-4.webp",
      "/images/projects/qibili-qarun-water-purification/gallery-5.webp",
      "/images/projects/qibili-qarun-water-purification/gallery-6.webp",
      "/images/projects/qibili-qarun-water-purification/gallery-7.webp",
      "/images/projects/qibili-qarun-water-purification/gallery-8.webp",
      "/images/projects/qibili-qarun-water-purification/gallery-9.webp",
      "/images/projects/qibili-qarun-water-purification/gallery-10.webp",
      "/images/projects/qibili-qarun-water-purification/gallery-11.webp",
    ],
    capacity: {
      en: "Agricultural & Process Water Purification",
      ar: "تنقية مياه عمليات وإنتاج زراعي",
    },
    client: {
      en: "National Service Projects Organization",
      ar: "جهاز مشروعات الخدمة الوطنية",
    },
    consultant: { en: "Amar Misr Consultions", ar: "عمار مصر للاستشارات الهندسية" },
    scope: {
      en: "MEP Fit-Out · Sand Filtration · Chemical Dosing · Control Panels",
      ar: "أعمال كهروميكانيكية · فلاتر رملية · حقن كيميائي · لوحات تحكم",
    },
    year: "2020",
    region: { en: "Qibili Qarun, Fayoum", ar: "قبلي قارون، الفيوم" },
  },
  "shubra-shahab-industrial-wastewater": {
    cover: "/images/projects/shubra-shahab-industrial-wastewater/cover.jpg",
    gallery: [
      "/images/projects/shubra-shahab-industrial-wastewater/gallery-1.jpg",
      "/images/projects/shubra-shahab-industrial-wastewater/gallery-2.jpg",
      "/images/projects/shubra-shahab-industrial-wastewater/gallery-3.jpg",
      "/images/projects/shubra-shahab-industrial-wastewater/gallery-4.jpg",
      "/images/projects/shubra-shahab-industrial-wastewater/gallery-5.jpg",
    ],
    capacity: {
      en: "Industrial Agro-Effluent Treatment Train",
      ar: "محطة معالجة صرف صناعي زراعي متقدمة",
    },
    badge: {
      en: "Industrial Agro-Effluent Treatment Train",
      ar: "محطة معالجة صرف صناعي زراعي متقدمة",
    },
    client: { en: "Agro-Industrial Development Authority", ar: "جهاز الصناعات والتنمية الزراعية" },
    consultant: {
      en: "MAST Group",
      ar: "مجموعة ماست",
    },
    scope: {
      en: "Civil Basins · DAF Units · Chemical Dosing · Environmental Compliance",
      ar: "أحواض خرسانية · وحدات DAF · حقن كيميائي · مطابقة بيئية",
    },
    year: "2020",
    region: { en: "Shubra Shahab, Qalyubia", ar: "شبرا شهاب، القليوبية" },
  },
  "marble-factory-desalination-plants": {
    cover: "/hero/marble-factory-desalination-plants/00-cover.webp",
    gallery: [
      "/hero/marble-factory-desalination-plants/01-membrane-detail.webp",
      "/hero/marble-factory-desalination-plants/02-outlet-pipework.webp",
      "/hero/marble-factory-desalination-plants/03-saline-tank.webp",
      "/hero/marble-factory-desalination-plants/04-controls.webp",
      "/hero/marble-factory-desalination-plants/05-hall-exterior.webp",
    ],
    capacity: {
      en: "Heavy Industrial Process Water & RO Trains",
      ar: "تحلية مياه عمليات للخدمة الصناعية الشاقة",
    },
    client: {
      en: "National Mining & Marble Industries Complex",
      ar: "مجمع صناعات الرخام والتعدين",
    },
    consultant: { en: "Ideal Group Consulting Office", ar: "مجموعة ايديال للاستشارات الهندسية" },
    scope: {
      en: "Industrial RO · Sediment Hydrocyclones · Process Water Recovery · Automation",
      ar: "تحلية صناعية · فواصل رواسب · استرجاع مياه التبريد · تحكم آلي",
    },
    year: "2020",
    region: {
      en: "Ras Sedr, South Sinai",
      ar: "رأس سدر، جنوب سيناء",
    },
  },
  "qibili-qarun-goat-farm-utilities": {
    cover: "/hero/qibili-qarun-goat-farm-utilities/00-cover.webp",
    gallery: [
      "/hero/qibili-qarun-goat-farm-utilities/01-drainage.webp",
      "/hero/qibili-qarun-goat-farm-utilities/02-covered-tank.webp",
      "/hero/qibili-qarun-goat-farm-utilities/03-valve-chamber.webp",
      "/hero/qibili-qarun-goat-farm-utilities/04-irrigation.webp",
      "/hero/qibili-qarun-goat-farm-utilities/05-fire-water.webp",
    ],
    capacity: {
      en: "Specialized Agricultural Utility Networks",
      ar: "شبكات مرافق متخصصة لمزارع الإنتاج الحيواني",
    },
    client: {
      en: "National Livestock Production Directorate",
      ar: "جهاز مشروعات الإنتاج الحيواني",
    },
    consultant: {
      en: "Fayoum Agricultural Projects Directorate",
      ar: "مديرية المشروعات الزراعية بالفيوم",
    },
    scope: {
      en: "Water Supply · Drainage Piping · Holding Tanks · Booster Pumps",
      ar: "تغذية مياه · شبكات صرف · خزانات تجميع · طلمبات رفع ضغط",
    },
    year: "2021",
    region: { en: "Qibili Qarun, Fayoum", ar: "قبلي قارون، الفيوم" },
  },
  "capital-island-infrastructure": {
    cover: "/images/projects/capital-island-infrastructure/cover.webp",
    gallery: [
      "/images/projects/capital-island-infrastructure/gallery-1.webp",
      "/images/projects/capital-island-infrastructure/gallery-2.webp",
      "/images/projects/capital-island-infrastructure/gallery-3.webp",
      "/images/projects/capital-island-infrastructure/gallery-4.webp",
      "/images/projects/capital-island-infrastructure/gallery-5.webp",
      "/images/projects/capital-island-infrastructure/gallery-6.webp",
      "/images/projects/capital-island-infrastructure/gallery-7.webp",
      "/images/projects/capital-island-infrastructure/gallery-8.webp",
      "/images/projects/capital-island-infrastructure/gallery-9.webp",
      "/images/projects/capital-island-infrastructure/gallery-10.webp",
      "/images/projects/capital-island-infrastructure/gallery-11.webp",
    ],
    capacity: {
      en: "Integrated Multi-Utility Urban Infrastructure",
      ar: "بنية تحتية متكاملة لشبكات المرافق الحضرية",
    },
    client: {
      en: "New Administrative Capital Urban Authority",
      ar: "جهاز تنمية العاصمة الإدارية الجديدة",
    },
    consultant: {
      en: "Capital Engineering Supervision Directorate",
      ar: "إدارة الإشراف الهندسي بالعاصمة",
    },
    scope: {
      en: "Water Mains · Gravity Sewer · Storm Drainage · Electrical Duct Banks",
      ar: "خطوط مياه · انحدار صرف · صرف أمطار · مسارات كابلات كهربائية",
    },
    year: "2023",
    region: { en: "New Administrative Capital", ar: "العاصمة الإدارية الجديدة" },
  },
  "date-palm-cold-storage-mep": {
    cover: "/images/projects/date-palm-cold-storage-mep/cover.webp",
    gallery: [
      "/images/projects/date-palm-cold-storage-mep/gallery-1.webp",
      "/images/projects/date-palm-cold-storage-mep/gallery-2.webp",
      "/images/projects/date-palm-cold-storage-mep/gallery-3.webp",
      "/images/projects/date-palm-cold-storage-mep/gallery-4.webp",
      "/images/projects/date-palm-cold-storage-mep/gallery-5.webp",
      "/images/projects/date-palm-cold-storage-mep/gallery-6.webp",
    ],
    capacity: {
      en: "Agro-Industrial Cold Storage Utilities",
      ar: "مرافق وخدمات التخزين المبرد الصناعي",
    },
    client: {
      en: "National Agricultural Logistics Authority",
      ar: "جهاز اللوجستيات والمشروعات الزراعية",
    },
    consultant: {
      en: "Industrial Facilities Engineering Bureau",
      ar: "مكتب هندسة المنشآت الصناعية",
    },
    scope: {
      en: "Cooling Loops · Fire Suppression Pumps · Power Switchboards · Automated Controls",
      ar: "دوائر تبريد · طلمبات إطفاء حريق · لوحات قوى · تحكم آلي",
    },
    year: "2024",
    region: { en: "New Valley", ar: "الوادي الجديد" },
  },
  "manshiyat-nasser-pumping-station": {
    cover: "/images/projects/manshiyat-nasser-pumping-station/cover.webp",
    gallery: [
      "/images/projects/manshiyat-nasser-pumping-station/gallery-4.webp",
      "/images/projects/manshiyat-nasser-pumping-station/gallery-5.webp",
      "/images/projects/manshiyat-nasser-pumping-station/gallery-6.webp",
    ],
    capacity: { en: "High-Head Urban Lift Station", ar: "محطة رفع حضرية عالية الرفع والتصرف" },
    client: {
      en: "Cairo Potable Water & Sanitation Authority",
      ar: "شركة الصرف الصحي للقاهرة الكبرى",
    },
    consultant: {
      en: "Urban Infrastructure Engineering Directorate",
      ar: "إدارة المشروعات الهندسية للتطوير الحضري",
    },
    scope: {
      en: "Deep Wet Well · Non-Clog Submersibles · Valve Chambers · Ultrasonic Level Control",
      ar: "بيارة عميقة · طلمبات غاطسة · غرف محابس · تحكم بالموجات فوق الصوتية",
    },
    year: "2024",
    region: { en: "Manshiyat Nasser, Cairo", ar: "منشأة ناصر، القاهرة" },
  },
  "nuweiba-infrastructure-works": {
    cover: "/images/projects/nuweiba-infrastructure-works/cover.webp",
    gallery: [
      "/images/projects/nuweiba-infrastructure-works/gallery-1.webp",
      "/images/projects/nuweiba-infrastructure-works/gallery-2.webp",
      "/images/projects/nuweiba-infrastructure-works/gallery-3.webp",
      "/images/projects/nuweiba-infrastructure-works/gallery-4.webp",
      "/images/projects/nuweiba-infrastructure-works/gallery-5.webp",
      "/images/projects/nuweiba-infrastructure-works/gallery-6.webp",
      "/images/projects/nuweiba-infrastructure-works/gallery-7.webp",
      "/images/projects/nuweiba-infrastructure-works/gallery-8.webp",
      "/images/projects/nuweiba-infrastructure-works/gallery-9.webp",
      "/images/projects/nuweiba-infrastructure-works/gallery-10.webp",
      "/images/projects/nuweiba-infrastructure-works/gallery-11.webp",
    ],
    capacity: {
      en: "Saline Soil Coastal Transmission Mains",
      ar: "خطوط نقل مياه ساحلية مقاومة للملوحة",
    },
    client: { en: "South Sinai Development Directorate", ar: "جهاز تنمية وتعمير جنوب سيناء" },
    consultant: { en: "Sinai Coastal Engineering Bureau", ar: "مكتب هندسة المشروعات الساحلية" },
    scope: {
      en: "HDPE Butt-Fusion · Booster Station · Surge Protection · Saline Area Trenching",
      ar: "لحام حراري HDPE · محطة تقوية · حماية مطرقة مائية · حفر ساحلي",
    },
    year: "2024",
    region: { en: "Nuweiba, South Sinai", ar: "نويبع، جنوب سيناء" },
  },
  "future-of-egypt-potato-storage-softener": {
    cover: "/images/projects/future-of-egypt-potato-storage-softener/cover.webp",
    gallery: [
      "/images/projects/future-of-egypt-potato-storage-softener/gallery-1.webp",
      "/images/projects/future-of-egypt-potato-storage-softener/gallery-2.webp",
      "/images/projects/future-of-egypt-potato-storage-softener/gallery-3.webp",
      "/images/projects/future-of-egypt-potato-storage-softener/gallery-4.webp",
      "/images/projects/future-of-egypt-potato-storage-softener/gallery-5.webp",
      "/images/projects/future-of-egypt-potato-storage-softener/gallery-6.webp",
      "/images/projects/future-of-egypt-potato-storage-softener/gallery-7.webp",
      "/images/projects/future-of-egypt-potato-storage-softener/gallery-8.webp",
      "/images/projects/future-of-egypt-potato-storage-softener/gallery-9.webp",
      "/images/projects/future-of-egypt-potato-storage-softener/gallery-10.webp",
      "/images/projects/future-of-egypt-potato-storage-softener/gallery-11.webp",
    ],
    capacity: {
      en: "8 m³/hr Automated Ion-Exchange Softener",
      ar: "محطة إزالة عسر مياه آلية بطاقة 8 م³/س",
    },
    badge: {
      en: "Automated Ion-Exchange Softener Station",
      ar: "محطة إزالة عسر وتبادل أيوني آلية",
    },
    client: {
      en: "Future of Egypt Sustainable Development Authority",
      ar: "جهاز مستقبل مصر للتنمية المستدامة",
    },
    consultant: {
      en: "Agro-Industrial Engineering Consultants",
      ar: "استشاريو المشروعات الزراعية والصناعية",
    },
    scope: {
      en: "Water Softener Vessel · Ion Exchange Resin · Brine Tanks · Cooling Tower Protection",
      ar: "وحدات تليين مياه · ريزن تبادل أيوني · خزانات ملح · حماية أبراج التبريد",
    },
    year: "2024",
    region: { en: "Dabaa Corridor, Western Desert", ar: "محور الضبعة، الصحراء الغربية" },
  },
  "al-marreikh-stadium-civil-mep": {
    cover: "/images/projects/al-marreikh-stadium-civil-mep/cover.webp",
    gallery: [
      "/images/projects/al-marreikh-stadium-civil-mep/gallery-1.webp",
      "/images/projects/al-marreikh-stadium-civil-mep/gallery-2.webp",
      "/images/projects/al-marreikh-stadium-civil-mep/gallery-3.webp",
      "/images/projects/al-marreikh-stadium-civil-mep/gallery-4.webp",
      "/images/projects/al-marreikh-stadium-civil-mep/gallery-5.webp",
      "/images/projects/al-marreikh-stadium-civil-mep/gallery-6.webp",
      "/images/projects/al-marreikh-stadium-civil-mep/gallery-7.webp",
      "/images/projects/al-marreikh-stadium-civil-mep/gallery-8.webp",
      "/images/projects/al-marreikh-stadium-civil-mep/gallery-9.webp",
      "/images/projects/al-marreikh-stadium-civil-mep/gallery-10.webp",
      "/images/projects/al-marreikh-stadium-civil-mep/gallery-11.webp",
    ],
    capacity: { en: "Municipal Sports Facility Upgrades", ar: "تطوير ورفع كفاءة منشآت رياضية" },
    client: {
      en: "Ministry of Youth & Sports & Port Said",
      ar: "وزارة الشباب والرياضة ومحافظة بورسعيد",
    },
    consultant: {
      en: "Sports Facilities Engineering Directorate",
      ar: "إدارة المشروعات الهندسية للمنشآت الرياضية",
    },
    scope: {
      en: "Concrete Remediation · Pitch Drainage · Floodlighting Power · Facility Handover",
      ar: "ترميم خرساني · تصريف أرضية الملعب · قوى الإنارة · تسليم المنشأة",
    },
    year: "2024",
    region: { en: "Port Said, Egypt", ar: "بورسعيد، مصر" },
  },
  "sisi-city-water-supply-network": {
    cover: "/images/projects/sisi-city-water-supply-network/cover.jpg",
    gallery: [
      "/images/projects/sisi-city-water-supply-network/gallery-1.jpg",
      "/images/projects/sisi-city-water-supply-network/gallery-2.jpg",
      "/images/projects/sisi-city-water-supply-network/gallery-3.jpg",
      "/images/projects/sisi-city-water-supply-network/gallery-4.jpg",
      "/images/projects/sisi-city-water-supply-network/gallery-5.jpg",
    ],
    capacity: {
      en: "Urban Potable Transmission & Distribution Network",
      ar: "شبكة نقل وتوزيع مياه شرب حضرية متكاملة",
    },
    client: {
      en: "Al-Organi Group",
      ar: "مجموعة العرجاني (أبناء سيناء)",
    },
    consultant: {
      en: "Sinai Infrastructure Engineering Committee",
      ar: "لجنة الإشراف الهندسي على مشروعات سيناء",
    },
    scope: {
      en: "Ductile Mains · HDPE Distribution · Valve Chambers · Disinfection Testing",
      ar: "خطوط زهر مرن · شبكات HDPE · غرف محابس · غسيل وتعقيم واختبار",
    },
    year: "2025",
    region: { en: "Al-Salam City, North Sinai", ar: "مدينة السلام، شمال سيناء" },
  },
  "north-sinai-dc-infrastructure": {
    cover: "/images/projects/north-sinai-dc-infrastructure/cover.webp",
    gallery: [
      "/images/projects/north-sinai-dc-infrastructure/gallery-1.webp",
      "/images/projects/north-sinai-dc-infrastructure/gallery-2.webp",
      "/images/projects/north-sinai-dc-infrastructure/gallery-3.webp",
      "/images/projects/north-sinai-dc-infrastructure/gallery-4.webp",
      "/images/projects/north-sinai-dc-infrastructure/gallery-5.webp",
      "/images/projects/north-sinai-dc-infrastructure/gallery-6.webp",
      "/images/projects/north-sinai-dc-infrastructure/gallery-7.webp",
      "/images/projects/north-sinai-dc-infrastructure/gallery-8.webp",
      "/images/projects/north-sinai-dc-infrastructure/gallery-9.webp",
      "/images/projects/north-sinai-dc-infrastructure/gallery-10.webp",
      "/images/projects/north-sinai-dc-infrastructure/gallery-11.webp",
    ],
    capacity: {
      en: "Strategic Regional Utility Infrastructure",
      ar: "بنية مرافق استراتيجية إقليمية",
    },
    client: {
      en: "Sinai Reconstruction Directorate & Engineering Authority",
      ar: "جهاز تعمير سيناء والهيئة الهندسية",
    },
    consultant: { en: "Engineering Authority Supervision Bureau", ar: "مكتب الإشراف الهندسي" },
    scope: {
      en: "Utility Lines · Power Distribution · Reinforced Pads · Accelerated Handover",
      ar: "خطوط مرافق · شبكات قوى · قواعد خرسانية · تسليم سريع",
    },
    year: "2025",
    region: { en: "North Sinai", ar: "شمال سيناء" },
  },
  "al-azhar-institute-minya": {
    cover: "/images/projects/al-azhar-institute-minya/cover.webp",
    gallery: [
      "/images/projects/al-azhar-institute-minya/gallery-1.webp",
      "/images/projects/al-azhar-institute-minya/gallery-2.webp",
      "/images/projects/al-azhar-institute-minya/gallery-3.webp",
      "/images/projects/al-azhar-institute-minya/gallery-4.webp",
      "/images/projects/al-azhar-institute-minya/gallery-5.webp",
      "/images/projects/al-azhar-institute-minya/gallery-6.webp",
      "/images/projects/al-azhar-institute-minya/gallery-7.webp",
      "/images/projects/al-azhar-institute-minya/gallery-8.webp",
      "/images/projects/al-azhar-institute-minya/gallery-9.webp",
      "/images/projects/al-azhar-institute-minya/gallery-10.webp",
      "/images/projects/al-azhar-institute-minya/gallery-11.webp",
    ],
    capacity: {
      en: "Educational & Community Facility Complex",
      ar: "مجمع منشآت تعليمية ومجتمعية متكامل",
    },
    client: {
      en: "Qabs Min Nour Charitable Foundation & Al-Azhar Al-Sharif",
      ar: "جمعية قبس من نور الخيرية والأزهر الشريف",
    },
    consultant: {
      en: "Educational Facilities Consulting Directorate",
      ar: "هيئة استشارات الأبنية التعليمية",
    },
    scope: {
      en: "Civil Structure · Architectural Fit-Out · Electrical Networks · Sanitary Plumbing",
      ar: "هيكل خرساني · تشطيبات معمارية · شبكات كهرباء · سباكة وتغذية",
    },
    year: "2026",
    region: { en: "Minya", ar: "المنيا" },
  },
  "abu-minqar-agricultural-farm-utilities": {
    cover: "/hero/abu-minqar-agricultural-farm-utilities/00-cover.webp",
    gallery: [
      "/hero/abu-minqar-agricultural-farm-utilities/01-upvc-main.webp",
      "/hero/abu-minqar-agricultural-farm-utilities/02-reservoir-lining.webp",
      "/hero/abu-minqar-agricultural-farm-utilities/03-gate-valve.webp",
      "/hero/abu-minqar-agricultural-farm-utilities/04-irrigation-hoses.webp",
      "/hero/abu-minqar-agricultural-farm-utilities/05-liner-geotextile.webp",
    ],
    capacity: {
      en: "Deep Artesian Well & Irrigation Hub",
      ar: "منظومة آبار ارتوازية وشبكات ري زراعي",
    },
    client: {
      en: "New Valley Agricultural Development Authority",
      ar: "جهاز التنمية الزراعية بالوادي الجديد",
    },
    consultant: {
      en: "Groundwater & Agricultural Reclamation Directorate",
      ar: "إدارة المياه الجوفية واستصلاح الأراضي",
    },
    scope: {
      en: "Deep Well Pumps · Pressurized Mains · Solar Hybrid Drives · Flow Calibration",
      ar: "طلمبات آبار عميقة · خطوط ري مضغوطة · طاقة شمسية · معايرة تصرفات",
    },
    year: "2026",
    region: { en: "Abu Minqar, New Valley", ar: "أبو منقار، الوادي الجديد" },
  },
  "hayat-karima-health-unit": {
    cover: "/images/projects/hayat-karima-health-unit/cover.webp",
    gallery: [
      "/images/projects/hayat-karima-health-unit/gallery-1.webp",
      "/images/projects/hayat-karima-health-unit/gallery-2.webp",
      "/images/projects/hayat-karima-health-unit/gallery-3.webp",
      "/images/projects/hayat-karima-health-unit/gallery-4.webp",
      "/images/projects/hayat-karima-health-unit/gallery-5.webp",
      "/images/projects/hayat-karima-health-unit/gallery-6.webp",
      "/images/projects/hayat-karima-health-unit/gallery-7.webp",
      "/images/projects/hayat-karima-health-unit/gallery-8.webp",
      "/images/projects/hayat-karima-health-unit/gallery-9.webp",
      "/images/projects/hayat-karima-health-unit/gallery-10.webp",
      "/images/projects/hayat-karima-health-unit/gallery-11.webp",
    ],
    capacity: {
      en: "Presidential Decent Life Healthcare Clinic",
      ar: "وحدة طب أسرة ريفية (حياة كريمة)",
    },
    client: {
      en: "Decent Life Initiative & Armed Forces Engineering Authority",
      ar: "مبادرة حياة كريمة والهيئة الهندسية",
    },
    consultant: {
      en: "Ministry of Health Engineering Bureau",
      ar: "الإدارة الهندسية لوزارة الصحة",
    },
    scope: {
      en: "Civil Shell · Medical Fit-Out · Anti-Bacterial Plumbing · Emergency Power",
      ar: "هيكل خرساني · تشطيبات طبية · سباكة معقمة · قوى طوارئ",
    },
    year: "2026",
    region: { en: "Upper Egypt Rural Sectors", ar: "قطاعات ريف صعيد مصر" },
  },
  "bianchi-resort-infrastructure-utilities": {
    cover: "/images/projects/bianchi-resort-infrastructure-utilities/cover.webp",
    gallery: [
      "/images/projects/bianchi-resort-infrastructure-utilities/gallery-1.webp",
      "/images/projects/bianchi-resort-infrastructure-utilities/gallery-2.webp",
      "/images/projects/bianchi-resort-infrastructure-utilities/gallery-3.webp",
      "/images/projects/bianchi-resort-infrastructure-utilities/gallery-4.webp",
      "/images/projects/bianchi-resort-infrastructure-utilities/gallery-5.webp",
      "/images/projects/bianchi-resort-infrastructure-utilities/gallery-6.webp",
      "/images/projects/bianchi-resort-infrastructure-utilities/gallery-7.webp",
      "/images/projects/bianchi-resort-infrastructure-utilities/gallery-8.webp",
      "/images/projects/bianchi-resort-infrastructure-utilities/gallery-9.webp",
      "/images/projects/bianchi-resort-infrastructure-utilities/gallery-10.webp",
      "/images/projects/bianchi-resort-infrastructure-utilities/gallery-11.webp",
    ],
    capacity: {
      en: "High-End Coastal Resort Utility Infrastructure",
      ar: "بنية مرافق متطورة للمنتجعات الساحلية",
    },
    client: {
      en: "Bianchi Tourism & Real Estate Development",
      ar: "شركة بيانكي للتطوير السياحي والعقاري",
    },
    consultant: {
      en: "Coastal Resorts Engineering Advisory Group",
      ar: "المجموعة الاستشارية لهندسة المنتجعات الساحلية",
    },
    scope: {
      en: "Ring Mains · Gravity Sewer · Landscape Irrigation · Hydrostatic Certification",
      ar: "شبكات حلقية · انحدار صرف · ري لاندسكيب · اختبارات هيدروليكية",
    },
    year: "2026",
    region: { en: "North Coast, Matrouh", ar: "الساحل الشمالي، مطروح" },
  },
  "rural-egypt-wells-minya": {
    cover: "/hero/rural-egypt-wells-minya/00-cover.webp",
    gallery: [
      "/hero/rural-egypt-wells-minya/01-upvc-network.webp",
      "/hero/rural-egypt-wells-minya/02-basin-lining.webp",
      "/hero/rural-egypt-wells-minya/03-isolation-valve.webp",
      "/hero/rural-egypt-wells-minya/04-vfd-cabinet.webp",
      "/hero/rural-egypt-wells-minya/05-pump-detail.webp",
    ],
    capacity: { en: "Deep Solar-Powered Artesian Wells", ar: "آبار جوفية عميقة بمحطات ضخ شمسية" },
    client: {
      en: "Egyptian Countryside Development Company",
      ar: "شركة تنمية الريف المصري الجديد",
    },
    consultant: {
      en: "Groundwater Research & Technical Directorate",
      ar: "معهد بحوث المياه الجوفية",
    },
    scope: {
      en: "Well Drilling · Submersible Pumps · Solar Inverters · Step-Drawdown Testing",
      ar: "حفر وتجهيز آبار · طلمبات أعماق · مغيرات طاقة شمسية · اختبارات ضخ",
    },
    year: "2026",
    region: { en: "West Minya, Upper Egypt", ar: "غرب المنيا، صعيد مصر" },
  },
  "palm-hills-infrastructure-utilities": {
    cover: "/images/projects/palm-hills-infrastructure-utilities/cover.webp",
    gallery: [
      "/images/projects/palm-hills-infrastructure-utilities/gallery-1.webp",
      "/images/projects/palm-hills-infrastructure-utilities/gallery-2.webp",
      "/images/projects/palm-hills-infrastructure-utilities/gallery-3.webp",
      "/images/projects/palm-hills-infrastructure-utilities/gallery-4.webp",
      "/images/projects/palm-hills-infrastructure-utilities/gallery-5.webp",
      "/images/projects/palm-hills-infrastructure-utilities/gallery-6.webp",
      "/images/projects/palm-hills-infrastructure-utilities/gallery-7.webp",
      "/images/projects/palm-hills-infrastructure-utilities/gallery-8.webp",
      "/images/projects/palm-hills-infrastructure-utilities/gallery-9.webp",
      "/images/projects/palm-hills-infrastructure-utilities/gallery-10.webp",
      "/images/projects/palm-hills-infrastructure-utilities/gallery-11.webp",
    ],
    capacity: {
      en: "Luxury Residential Multi-Utility Infrastructure",
      ar: "بنية مرافق متطورة للتجمعات السكنية الراقية",
    },
    client: { en: "Palm Hills Developments", ar: "شركة بالم هيلز للتعمير" },
    consultant: {
      en: "Premier Real Estate Infrastructure Advisory",
      ar: "استشاريو المشروعات العقارية الكبرى",
    },
    scope: {
      en: "Ductile Water Mains · Gravity Sewer · Storm Attenuation · CCTV Inspection",
      ar: "خطوط مياه زهر · انحدار صرف · صرف أمطار · فحص تلفزيوني CCTV",
    },
    year: "2026",
    region: { en: "West Cairo, Giza", ar: "غرب القاهرة، الجيزة" },
  },
  "abu-zaabal-landfill-environmental-works": {
    cover: "/images/projects/abu-zaabal-landfill-environmental-works/cover.webp",
    gallery: [
      "/images/projects/abu-zaabal-landfill-environmental-works/gallery-1.webp",
      "/images/projects/abu-zaabal-landfill-environmental-works/gallery-2.webp",
      "/images/projects/abu-zaabal-landfill-environmental-works/gallery-3.webp",
      "/images/projects/abu-zaabal-landfill-environmental-works/gallery-4.webp",
      "/images/projects/abu-zaabal-landfill-environmental-works/gallery-5.webp",
      "/images/projects/abu-zaabal-landfill-environmental-works/gallery-6.webp",
      "/images/projects/abu-zaabal-landfill-environmental-works/gallery-7.webp",
      "/images/projects/abu-zaabal-landfill-environmental-works/gallery-8.webp",
      "/images/projects/abu-zaabal-landfill-environmental-works/gallery-9.webp",
      "/images/projects/abu-zaabal-landfill-environmental-works/gallery-10.webp",
    ],
    capacity: {
      en: "Environmental Containment & Leachate Drainage",
      ar: "حماية بيئية وتجميع مياه رشيح متخصصة",
    },
    client: {
      en: "Waste Management Regulatory Authority & Qalyubia",
      ar: "جهاز تنظيم إدارة المخلفات ومحافظة القليوبية",
    },
    consultant: {
      en: "Environmental Geo-Engineering Advisory Directorate",
      ar: "إدارة الاستشارات الجيوبيئية والهندسية",
    },
    scope: {
      en: "Geomembrane Lining · Perforated Leachate Pipes · Neutralization Sumps · Monitoring Wells",
      ar: "تبطين جيوممبرين · مواسير رشيح مثقبة · بيارات تحييد · آبار مراقبة",
    },
    year: "2026",
    region: { en: "Abu Zaabal, Qalyubia", ar: "أبو زعبل، القليوبية" },
  },
  "ameriya-cold-storage": {
    cover: "/hero/ameriya-cold-storage/00-cover.webp",
    gallery: [
      "/hero/ameriya-cold-storage/01-pump-detail.webp",
      "/hero/ameriya-cold-storage/02-reservoir.webp",
      "/hero/ameriya-cold-storage/03-cooling-canopy.webp",
      "/hero/ameriya-cold-storage/04-electrical.webp",
      "/hero/ameriya-cold-storage/05-ventilation.webp",
    ],
    capacity: {
      en: "Industrial Cooling & Water Distribution Loops",
      ar: "دوائر تبريد عمليات وشبكات توزيع مياه متكاملة",
    },
    client: {
      en: "Industrial Logistics & Cold Storage Complex",
      ar: "مجمع الثلاجات والمشروعات اللوجستية الصناعية بالعامرية",
    },
    consultant: {
      en: "Armed Forces Engineering Authority Consulting Directorate",
      ar: "إدارة المهندسين العسكريين — الهيئة الهندسية",
    },
    scope: {
      en: "Process Cooling Loops · Water Distribution Network · Pressure Balancing · Commissioning",
      ar: "دوائر التبريد للعمليات · شبكة التوزيع والضخ · موازنة الضغوط الهيدروليكية · التشغيل التجريبي",
    },
    year: "2021",
    region: { en: "Ameriya, Alexandria", ar: "العامرية، الإسكندرية" },
  },
  "cargas-grounding-systems": {
    cover: "/images/projects/cargas-grounding-systems/cover.webp",
    gallery: [
      "/images/projects/cargas-grounding-systems/gallery-1.webp",
      "/images/projects/cargas-grounding-systems/gallery-2.webp",
      "/images/projects/cargas-grounding-systems/gallery-3.webp",
      "/images/projects/cargas-grounding-systems/gallery-4.webp",
      "/images/projects/cargas-grounding-systems/gallery-5.webp",
      "/images/projects/cargas-grounding-systems/gallery-6.webp",
      "/images/projects/cargas-grounding-systems/gallery-7.webp",
      "/images/projects/cargas-grounding-systems/gallery-10.webp",
      "/images/projects/cargas-grounding-systems/gallery-11.webp",
    ],
    capacity: {
      en: "Fuel Station Electrical & Grounding Grid",
      ar: "شبكات تأريض وحماية محطات تموين الغاز",
    },
    badge: { en: "Grounding & Electrical Protection", ar: "تأريض وحماية كهربائية" },
    client: {
      en: "Natural Gas Vehicles Company (Car Gas)",
      ar: "الشركة المصرية الدولية لتكنولوجيا الغاز (غازتك / كارجاس)",
    },
    consultant: { en: "Petroleum Sector Technical Inspection", ar: "التفتيش الفني لقطاع البترول" },
    scope: {
      en: "Earth Electrode Pits · Chemical Backfill · Surge Arresters · Earth Resistance Testing",
      ar: "آبار تأريض كيميائي · مانعات صواعق · اختبارات مقاومة الأرضي",
    },
    year: "2023",
    region: { en: "Nationwide", ar: "مختلف المحافظات" },
  },
  "infrastructure-sand-procurement": {
    cover: "/images/projects/infrastructure-sand-procurement/cover.webp",
    gallery: [
      "/images/projects/infrastructure-sand-procurement/gallery-1.webp",
      "/images/projects/infrastructure-sand-procurement/gallery-2.webp",
      "/images/projects/infrastructure-sand-procurement/gallery-3.webp",
      "/images/projects/infrastructure-sand-procurement/gallery-4.webp",
      "/images/projects/infrastructure-sand-procurement/gallery-5.webp",
      "/images/projects/infrastructure-sand-procurement/gallery-6.webp",
      "/images/projects/infrastructure-sand-procurement/gallery-7.webp",
      "/images/projects/infrastructure-sand-procurement/gallery-8.webp",
      "/images/projects/infrastructure-sand-procurement/gallery-9.webp",
      "/images/projects/infrastructure-sand-procurement/gallery-10.webp",
      "/images/projects/infrastructure-sand-procurement/gallery-11.webp",
    ],
    capacity: {
      en: "High-Spec Graded Filtration Sand",
      ar: "توريد رمال نقية متدرجة لمرشحات المياه",
    },
    badge: { en: "Engineered Sand Procurement", ar: "توريد رمال هندسية" },
    client: { en: "Major Water Treatment Facilities", ar: "محطات معالجة وتنقية المياه الكبرى" },
    consultant: { en: "Materials Quality Directorate", ar: "إدارة ضبط جودة المواد والمحاجر" },
    scope: {
      en: "Sieve Analysis · Uniformity Coefficient Testing · Washed Silica Delivery · QA Documentation",
      ar: "تحليل مناخل · معامل انتظام السيليكا · غسيل وتوريد رمال الكوارتز",
    },
    year: "2022",
    region: { en: "Egypt", ar: "جمهورية مصر العربية" },
  },
  "shubra-shahab-technical-works": {
    cover: "/images/projects/shubra-shahab-technical-works/cover.webp",
    gallery: [
      "/images/projects/shubra-shahab-technical-works/gallery-1.webp",
      "/images/projects/shubra-shahab-technical-works/gallery-2.webp",
      "/images/projects/shubra-shahab-technical-works/gallery-3.webp",
      "/images/projects/shubra-shahab-technical-works/gallery-4.webp",
      "/images/projects/shubra-shahab-technical-works/gallery-5.webp",
      "/images/projects/shubra-shahab-technical-works/gallery-6.webp",
    ],
    capacity: {
      en: "Industrial Specialized Engineering Services",
      ar: "أعمال فنية وهندسية للمنشآت الصناعية",
    },
    badge: { en: "Industrial Specialized Works", ar: "أعمال صناعية تخصصية" },
    client: { en: "Industrial Facility Management", ar: "إدارة مجمع شبرا شهاب الصناعي" },
    consultant: { en: "Electro-Mechanical Advisory", ar: "استشاري الأعمال الكهروميكانيكية" },
    scope: {
      en: "Specialized Mechanical Piping · Instrumentation · Structural Foundations",
      ar: "شبكات مواسير تخصصية · أجهزة قياس وتحكم · قواعد ميكانيكية",
    },
    year: "2023",
    region: { en: "Qalyubia", ar: "القليوبية" },
  },
  "toshka-pumping-basket-screens": {
    cover: "/images/projects/toshka-pumping-basket-screens/cover.webp",
    gallery: [
      "/images/projects/toshka-pumping-basket-screens/gallery-1.webp",
      "/images/projects/toshka-pumping-basket-screens/gallery-2.webp",
      "/images/projects/toshka-pumping-basket-screens/gallery-3.webp",
      "/images/projects/toshka-pumping-basket-screens/gallery-4.webp",
    ],
    capacity: { en: "Custom Heavy-Duty Basket Screens", ar: "مصافي سحرية ثقيلة لحماية الطلمبات" },
    badge: { en: "Intake Screening Systems", ar: "منظومات حماية مآخذ المياه" },
    client: {
      en: "National Service Projects Organization (NSPO)",
      ar: "جهاز مشروعات الخدمة الوطنية",
    },
    consultant: { en: "Al-Amar Group", ar: "مجموعة العمار" },
    scope: {
      en: "Stainless Steel Fabrication · Basket Extraction Cranes · Debris Filtration · Hydrostatic Testing",
      ar: "تصنيع إستانلس ستيل · روافع استخراج المصافي · حجز الشوائب والأعشاب",
    },
    year: "2022",
    region: { en: "Toshka, Aswan", ar: "توشكى، أسوان" },
  },
  "wadi-natron": {
    cover: "/images/projects/wadi-natron/cover.jpg",
    gallery: [
      "/images/projects/wadi-natron/gallery-1.jpg",
      "/images/projects/wadi-natron/gallery-2.jpg",
      "/images/projects/wadi-natron/gallery-3.jpg",
      "/images/projects/wadi-natron/gallery-4.jpg",
      "/images/projects/wadi-natron/gallery-6.jpg",
    ],
    capacity: {
      en: "Agricultural Groundwater & Irrigation Infrastructure",
      ar: "بنية ري وضخ مياه جوفية للمزارع",
    },
    badge: { en: "Agricultural Infrastructure", ar: "بنية تحتية زراعية" },
    client: { en: "Reclamation Farm Project", ar: "مشروع استصلاح وتنمية زراعية" },
    consultant: { en: "Agricultural Engineering Advisory", ar: "استشاري الهندسة الزراعية والري" },
    scope: {
      en: "Wellheads · Booster Pumping · Filtration Banks · Drip Irrigation Manifolds",
      ar: "رؤوس آبار · محطات ضخ · وحدات فلاتر رملية · شبكات ري بالتنقيط",
    },
    year: "2023",
    region: { en: "Wadi El-Natrun, Beheira", ar: "وادي النطرون، البحيرة" },
  },
};

export const AUTHENTIC_PROJECT_SLUGS = [
  "sadat-city-ro",
  "toshka-pumping-stations",
  "shubra-shahab-industrial-wastewater",
  "food-city-treatment",
  "arish-water-supply",
  "ameriya-cold-storage",
  "future-of-egypt-potato-storage-softener",
  "infrastructure-sand-procurement",
  "toshka-farm-potable-water-plant",
  "marble-factory-desalination-plants",
  "qibili-qarun-water-purification",
  "multi-site-desalination-purification",
  "north-coast-desalination",
  "rural-egypt-wells-minya",
  "abu-minqar-agricultural-farm-utilities",
  "manshiyat-nasser-pumping-station",
  "toshka-pumping-basket-screens",
] as const;

export type LocalizedProjectMeta = {
  cover: string;
  gallery: string[];
  capacity: string;
  client: string;
  consultant: string;
  scope: string;
  year: string;
  region: string;
  isAuthentic: boolean;
};

export function getProjectMeta(slug: string): ProjectMeta | undefined {
  if (PROJECT_META[slug]) {
    return PROJECT_META[slug];
  }
  if (slug && typeof slug === "string") {
    return {
      cover: `/images/projects/${slug}/cover.webp`,
      gallery: [
        `/images/projects/${slug}/gallery-1.webp`,
        `/images/projects/${slug}/gallery-2.webp`,
        `/images/projects/${slug}/gallery-3.webp`,
      ],
    };
  }
  return undefined;
}

export function getLocalizedProjectMeta(
  slug: string,
  locale: "en" | "ar" | string,
): LocalizedProjectMeta | null {
  const meta = PROJECT_META[slug];
  if (!meta) return null;
  const isAr = locale === "ar";
  return {
    cover: meta.cover,
    gallery: meta.gallery ?? [],
    capacity: meta.capacity ? (isAr ? meta.capacity.ar : meta.capacity.en) : "",
    client: meta.client ? (isAr ? meta.client.ar : meta.client.en) : "",
    consultant: meta.consultant ? (isAr ? meta.consultant.ar : meta.consultant.en) : "",
    scope: meta.scope ? (isAr ? meta.scope.ar : meta.scope.en) : "",
    year: meta.year ?? "",
    region: meta.region ? (isAr ? meta.region.ar : meta.region.en) : "",
    isAuthentic: (AUTHENTIC_PROJECT_SLUGS as readonly string[]).includes(slug),
  };
}
