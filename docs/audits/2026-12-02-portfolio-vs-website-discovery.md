# Discovery: البورتفوليو 2026 (EN v8) مقابل الموقع

**التاريخ:** 2026-12-02 · **المرحلة:** Discovery فقط — مفيش أي تعديل في الكود.
**مصادر الموقع اللي اتراجعت:** `src/lib/sectors.ts`، `src/lib/flagship-projects.ts`، `src/lib/project-meta.ts`،
`src/lib/published-catalogue.snapshot.json` (لقطة 18 أكتوبر لـ 22 مشروع منشور)،
`supabase/migrations/20260912230000_backfill_project_facts.sql`، وصفحات About / Home / What we do / Contact / Footer.

> ⚠️ بيانات المشاريع الحية موجودة في Supabase. اللي اتراجع هنا هو اللقطة والـ backfill والكود. لو حد عدّل المشاريع من الأدمن بعد كده، لازم نراجع الداتابيز الحية قبل التنفيذ.

---

## 0. الخلاصة في 5 نقط

1. **موضوع القطاعات مش "6 قدام 5 وفيه واحد زيادة".** ده تقسيم مختلف من الأساس: البورتفوليو بيقسم الصرف لـ (بلدي + صناعي)، والموقع عنده قطاعين مالهمش مقابل في البورتفوليو خالص (**الرفع والآبار** و**الصناعي والكهروميكانيك**). يعني محتاجين خريطة تحويل، مش مجرد حذف قطاع.
2. **أخطر حاجة هي تعارضات الحقائق في المشاريع، مش القطاعات.** العميل اللي يقرا الاتنين هيلاقي نفس المشروع متوصف بطريقتين مختلفتين: مياه شرب ولا صرف؟ 22 محطة رفع ولا 22 محطة تنقية و22 محطة صرف؟ بورسعيد ولا شمال سيناء؟
3. **فيه بيانات على الموقع شكلها متألفة** (أسماء استشاريين وعملاء عامة جدًا زي "Environmental Engineering Advisory Board" و"National Infrastructure Consulting Board" و"Coastal Water Works Committee"). دي أخطر من أي تعارض، لأن أي عميل حكومي يقدر يتحقق منها.
4. **بيانات التواصل والقيادة مختلفة** (أرقام التليفون، مكتب القاهرة الجديدة، ساعات العمل، "رئيس مجلس الإدارة" ولا "المؤسس"، وطريقة كتابة الاسم).
5. **البورتفوليو نفسه فيه شوية تعارضات داخلية صغيرة** (القسم 5). الأسهل نصلحها دلوقتي قبل ما الملف يتبعت.

---

## 1. القطاعات / التخصصات (Taxonomy)

| البورتفوليو (5 تخصصات) | الموقع (6 قطاعات، slug) | التعليق |
|---|---|---|
| 01 Infrastructure & Utility Networks | `infrastructure-networks` — Infrastructure Networks & Pipelines | متطابقين تقريبًا ✅ |
| 02 Water Purification & Desalination Plants | `water-treatment` — Water Desalination & Purification | متطابقين ✅ (ترتيب الكلمات بس هو اللي مختلف) |
| 03 Municipal Wastewater Treatment Plants | `wastewater` — Wastewater Treatment (بلدي + صناعي مع بعض) | ⚠️ الموقع دامج 03 و04 في قطاع واحد |
| 04 Industrial Wastewater Treatment Plants | ↑ نفس القطاع | ⚠️ |
| 05 Integrated Turnkey Civil & Facility Execution | `civil-buildings` — Civil & Institutional Buildings | متطابقين تقريبًا ✅ |
| — مالوش مقابل | `pumping-wells` — Pumping & Deep Wells | ❌ مش موجود كتخصص في البورتفوليو. محطات الـ booster والري جوه 01، والآبار ومعالجة المياه الجوفية جوه 02 |
| — مالوش مقابل | `industrial-mep` — Industrial & Electromechanical | ❌ مش موجود في البورتفوليو. ده **قدرة** بتظهر في كل التخصصات، مش قطاع لوحده |

**توصيتي:** نعتمد تقسيم البورتفوليو الخماسي كمرجع للاتنين، لأنه أدق وبيعكس طريقة طرح المناقصات (البلدي والصناعي ليهم عملاء وكراسات شروط مختلفة).
- قطاع `pumping-wells` يتوزع: محطات الرفع والـ boosters تروح لـ 01، والآبار ومعالجة المياه الجوفية تروح لـ 02.
- قطاع `industrial-mep` يتحول من قطاع لـ **قدرة مشتركة** (ورشة تصنيع، لوحات تحكم، PLC/SCADA)، ومشاريعه تتوزع على القطاعات حسب طبيعتها.
- **تكلفة التغيير على الموقع مش صغيرة:** روابط `/what-we-do/<slug>` هتتغير وهنحتاج 301 redirects + تحديث الـ sitemap. كمان `capability_slugs` في الداتابيز، وفلاتر صفحة Work والخريطة، وصفحة كل قطاع (المحتوى والـ process والمعدات)، وسطر الـ metric "22 stations delivered".
- **البديل الأرخص** لو مش عايزين نلمس الـ URLs: نسيب 6 صفحات بس نعيد تسميتها وترتيبها عشان تطابق الخمسة، ونقدم الرفع والكهروميكانيك كـ "قدرات داعمة". ده بيطلع شكل متناسق للعميل من غير ما نغير الهيكل.

---

## 2. بيانات الشركة والقيادة والتواصل

| البند | البورتفوليو | الموقع | الأولوية |
|---|---|---|---|
| لقب القائد | **Eng. Hussein Derbaz — Chairman of the Board** | **Houssien Derbaze — Founder** (`about.tsx`) | 🔴 لازم اسم ولقب واحد بنفس الإملاء |
| رسالة القائد | "For twenty years, Infeworks has built its reputation…" | نص مختلف تمامًا ("Building infrastructure is about…") | 🟠 نوحّدهم أو نخلي اقتباس واحد مشترك |
| أرقام التليفون | +20 104 479 4499 · +20 111 866 0042 | **+20 100 624 9420** بس (فوتر، تواصل، واتساب، schema) | 🔴 العميل هيتصل برقم مختلف |
| المكاتب | **مكتبين:** 248 First Sector, Fifth Settlement (إداري وهندسي) + 313 El-Zahraa, Nasr City (مقاولات وعمليات) | **مكتب واحد:** 313 زهراء مدينة نصر، ومتسمي "Headquarters / Central Operations & Engineering" | 🔴 مكتب القاهرة الجديدة مش موجود، ودور مكتب مدينة نصر مختلف |
| ساعات العمل | الأحد–الخميس 9:00–4:00 | الأحد–الخميس 9:00–5:00 | 🟡 |
| عدد المحافظات | **18 محافظة** (عنوان كامل وخريطة) | مفيش رقم. الخريطة فيها حوالي 13 موقع بس | 🟠 فرصة: نضيف 18 للموقع |
| سنة التأسيس / الخبرة / عدد المشاريع | 2006 · 20+ · 50+ | 2006 · 20+ · 50+ | ✅ متطابقين |
| الشعار | One Partner. Full Scope. Delivered as Agreed. | موجود في Home وصفحة المشروع | ✅ |
| الرؤية والرسالة | رؤية + 3 بنود رسالة + **6 قيم** (Trust & Transparency…People First) | رؤية ورسالة بصياغة مختلفة، ومفيش القيم الست | 🟠 نوحّد الصياغة |
| دورة التنفيذ | **5 مراحل** (Survey/Design → Civil → Skids → Testing/Handover → O&M) | `LifecycleFlow` بمراحل وأسماء مختلفة (Understand & Survey، Process & Engineering Design، Supply & In-House Construction…) | 🟡 نوحّد العدد والأسماء |
| ادعاء "1,000,000+ m³/day Combined Capacity" | مش موجود | `what-we-do.index.tsx` | 🔴 رقم ضخم ملوش سند في أي مشروع. أنصح بحذفه |
| "100% Integrated In-House Delivery" | البورتفوليو بيأكد على شركاء OEM ومعدات عالمية | Home | 🟡 ممكن تتقري مبالغة. ممكن يبقى "Single-point accountability" |

---

## 3. المشاريع: تعارضات في نفس المشروع (الأخطر)

الترتيب من الأخطر للأقل.

### 🔴 3.1 أولاد الشيخ، سوهاج: مياه شرب ولا صرف؟
- **البورتفوليو (P02):** خط طرد **صرف صحي** 10.4 كم + **محطة رفع صرف** عميقة (Caisson)، ضمن **حياة كريمة**، والعميل **الهيئة الهندسية**.
- **الموقع (`awlad-el-sheikh-pumping`):** "Potable Water **Pumping Station**" لتغذية قرية بـ **مياه شرب**، والعميل **NOPWASD**، والاستشاري "Third Field Army Engineering Department"، والقطاع `pumping-wells`.
- **المطلوب:** نحدد الحقيقة. لو المشروع صرف، العنوان والوصف والعميل والقطاع كلهم على الموقع غلط.

### 🔴 3.2 توشكى وشرق العوينات: 22 محطة رفع ولا 22+22 محطة معالجة؟
- **البورتفوليو (P08 + P09):** برنامج **44 محطة**: 22 محطة **تنقية مياه شرب** + 22 محطة **معالجة صرف بيولوجي** (منها MBBR لمجمع التبريد 64,000 طن). العميل NSPO.
- **الموقع:**
  - `toshka-pumping-stations`: "Toshka Multi-Station **Pumping** System (22 Hubs)"، وسعته "22 Irrigation & Water **Pumping** Stations"، وتايم لاين About بيقول "22 **Irrigation pumping** stations under 1 contract".
  - `toshka-farm-potable-water-plant`: محطة **واحدة** 150 م³/يوم بعقد 115-2020.
  - قطاع `pumping-wells` الـ metric بتاعه "22 stations delivered".
  - مفيش أي ذكر لـ **شرق العوينات** ولا **مجمع التبريد 64,000 طن** ولا **MBBR**.
- **المطلوب:** نحدد بالظبط: الـ 22 محطة دي إيه؟ وهل فيه محطات رفع ري منفصلة فعلًا؟ (عقد 39-2022 على الموقع اسمه "2 booster stations").

### 🔴 3.3 مدينة السلام: بورسعيد ولا شمال سيناء؟
- **البورتفوليو (P04):** **Al-Salam City (East Port Said)**، شبكة صرف بالانحدار 6,880 م UPVC SN8، و132 مطبق، و187 غرفة تفتيش. العميل **Urban Development Authority**.
- **الموقع (`sisi-city-wastewater`):** "**Al-Sisi City** Gravity Sewer & **Storm Drainage**"، والموقع "**مدينة السلام، شمال سيناء**"، والعميل **Al-Organi Group**، والاستشاري **AL-Shima**.
- كمان `sisi-city-water-supply-network` متحطوط في شمال سيناء.
- **المطلوب:** المكان الصح (ومعاه الإحداثيات على الخريطة)، والاسم الرسمي (السلام ولا السيسي)، والعميل، وهل فيه صرف أمطار فعلًا.

### 🔴 3.4 الألبان متعددة المواقع (الحمام، النطرون، السادات، يشع)
- **البورتفوليو (P12):** معالجة **هوائية + DAF**، وإزالة COD بنسبة 98.8%، وO&M سنة. العميل **National Co. for Animal Production**، والاستشاري **Amar Misr**.
- **الموقع (`dairy-effluent-treatment-network`):** "anaerobic digestion" (**لاهوائي**)، والعميل "National Livestock Production Directorate"، والاستشاري "Environmental Engineering Advisory Board" ⟵ شكله متألف.
- كمان الإملاء مختلف: Yashaa / Yesh.

### 🔴 3.5 بني سويف
- **البورتفوليو (P10):** محطة **صرف** بلدي مدمجة (Packaged STP) تسليم مفتاح لـ **NSPO**، بضمان سنة. وكمان (Ledger #16) مشروع ترشيح وإعادة استخدام لغابة 300 فدان.
- **الموقع (`beni-suef-water-wastewater`):** "**Potable Water & Wastewater** Treatment Plants"، والعميل "Beni Suef Potable Water & Sanitation Authority"، والاستشاري "National Infrastructure Consulting Board" ⟵ شكله متألف.

### 🟠 3.6 العريش (خط مطار العريش)
- **البورتفوليو (P01):** 9 كم HDPE DN400، وbooster بطاقة 450 م³/س، وpipe jacking DN800، وكوبري 2 م، ومدة التنفيذ 8 شهور. العميل **Organi Group · United Contracting**، والاستشاري **Fadel**.
- **الموقع (`arish-water-supply`):** عنوان عام "Infrastructure & Water Supply Network"، وفيه "Strategic Storage Tanks"، والاستشاري **Amar Group** ⟵ ده بيتعارض مع Fadel.

### 🟠 3.7 رفح الجديدة
- **البورتفوليو (P03):** شبكات صرف ومياه لأكتر من **3,000 وحدة**، و13 نوع غرفة. العميل **Central Agency for Reconstruction**، والاستشاري Diaa.
- **الموقع (`rafah-bedouin-housing`):** "**100+** Bedouin Residential Units"، وقطاع **Civil Buildings**، والعميل **Al-Organi Group**.
- **المطلوب:** هل دول مشروعين مختلفين (مباني بدوية + شبكات مدينة رفح الجديدة)، ولا مشروع واحد متوصف غلط؟

### 🟠 3.8 شبرا شهاب
- **البورتفوليو (P11):** **وحدة إنتاج ألبان**، والعميل **Food Security Sector**.
- **الموقع:** "industrial **agro-processing**"، والعميل "Agro-Industrial Development Authority"، والاستشاري MAST، والقطاع الأساسي `industrial-mep`.

### 🟠 3.9 السادات RO
- **البورتفوليو (P06):** **Twin-train**، وskids من SS304، وأغشية DOW FilmTec، وUV + CIP، و**O&M لمدة 24 شهر**. العميل "NSPO · Pasta & Bakery Complex".
- **الموقع:** "**1,500 m³/day two-pass RO with energy recovery** … SCADA"، و"24/7 O&M"، و"Macaroni & Biscuit Factories".
- **المطلوب:** هل الـ 1,500 م³/يوم والـ two-pass والـ energy recovery حقيقيين؟ البورتفوليو مش بيذكر سعة خالص (ولو الرقم صحيح يبقى نقطة قوية نحطها فيه). ونوحّد الاسم: Pasta & Bakery ولا Macaroni & Biscuit.

### 🟡 3.10 تعارضات أصغر
- **الآبار والـ UF متعدد المناطق (P07) ↔ `multi-site-desalination-purification`:** الموقع بيقول RO بس، والبورتفوليو بيقول **UF + RO + 12 بير**. نحدّث الموقع.
- **قبس من نور (P13):** Noor / Nour، و"Association · NUCA" قدام "Charity Foundation". الموقع بيقول "Grand Mosque" و2,050 م². نوحّد الاسم.
- **قبلي قارون:** البورتفوليو فيه مشروعين (P05 شبكات مياه وصرف وحريق 16 بار + Ledger #23 مزرعة ماعز 5,000 رأس). الموقع فيه مزرعة الماعز بس، ومن غير الـ 5,000 رأس.

---

## 4. المشاريع: موجودة في مكان واحد بس

**في البورتفوليو ومش منشورة على الموقع** (فرص نضيفها للموقع):
- P05 قبلي قارون: شبكات المياه والصرف والحريق وغرفة الـ booster
- P14 خزان طوخ الأرضي 1,400 م³ (مجزر طوخ الآلي)
- Ledger: Safaga–Qena Km 5 Booster، وWest Kafr El-Sheikh Boosters، وEl-Kilh (نجع حمادي) WTP، وAbu El-Matamir WTP، وAbu El-Rish Bahary (أسوان) WTP، وBeni Suef 300-Feddan Reuse، وAl-Azhar Minya، وAl-Merreikh Stadium + Cold-Stores
  (الأزهر والمريخ ليهم slugs في الكود بس مش منشورين)

**منشورة على الموقع ومش في البورتفوليو** (مش تعارض لأن البورتفوليو "Selected"، بس لازم نقرر):
- `food-city-treatment` (50 م³/يوم)، و`east-delta-wastewater`، و`marble-factory-desalination-plants`، و`toshka-expanded-water-networks`، و`toshka-reclamation-pumping-package`، و`sisi-city-water-supply-network`، و`abu-minqar-agricultural-farm-utilities`، و`rural-egypt-wells-minya`، و`ameriya-cold-storage` (ده موجود في الـ Ledger #21 بس).
- ⚠️ حسب `sectors_and_projects_2.md`، معظم دول **صورهم مستعارة من مشاريع تانية**. لو العميل قارن الصور بالبورتفوليو هيلاحظ نفس الصورة على مشروعين. ده خطر لوحده.

---

## 5. تعارضات داخلية في البورتفوليو نفسه (سهلة ونصلحها دلوقتي)

1. **صفحة 4:** كابشن الصور "01 · PROCESS & PURIFICATION / 02 · INFRASTRUCTURE"، مع إن التخصص 01 هو البنية التحتية و02 هو المياه. الترقيم معكوس.
2. **صفحة 15 قدام صفحة 20:** بني سويف "1-Yr **warranty**" في صفحة المشروع، و"1-Yr **O&M**" في الـ Ledger. الضمان مش زي التشغيل.
3. **صفحة 13 قدام صفحة 14:** العميل مكتوب "NSPO · Land Reclamation & **Public Services**" مرة، و"NSPO · Land Reclamation & **Cultivation**" مرة تانية.
4. **صفحة 12:** بتقول "four strategic reclamation governorates"، ونفس الصفحة بتسمي **مناطق** (El-Hamam، Qibli Qarun…). الـ footer بيسمي المحافظات (Matrouh · Fayoum · Beheira · New Valley). ده سليم، بس الجملة الأولى ممكن تتقري كأنها محافظات.
5. **الإملاء:** Qabs Min **Noor**، وOwinat / Owainat (اسم ملف اللوجو على الموقع `east_owainat`)، وYashaa. نثبت إملاء واحد ونطبقه على الاتنين.

---

## 6. قرارات محتاجة إجابة من الشركة (مش من الكود)

1. أولاد الشيخ: **صرف** ولا **مياه شرب**؟ والعميل: الهيئة الهندسية ولا NOPWASD؟
2. توشكى: الـ 22 محطة دي **رفع ري** ولا **تنقية** ولا **صرف**؟ وهل الـ 44 محطة رقم مؤكد؟
3. مدينة السلام: **شرق بورسعيد** ولا **شمال سيناء**؟ والعميل: هيئة التنمية العمرانية ولا الأورجاني؟
4. الاستشاريين والعملاء "العامة" على الموقع (القسم 3.4 و3.5 وNorth Coast): نمسحهم ولا عندكم الأسماء الحقيقية؟
5. السادات: السعة 1,500 م³/يوم والـ two-pass صح؟
6. رفح: مشروع واحد ولا اتنين؟
7. التليفونات الرسمية: الأرقام الجديدة بتاعة البورتفوليو بس، ولا نسيب رقم الواتساب 0100 كمان؟
8. القائد: **Eng. Hussein Derbaz — Chairman** (الإملاء ده نهائي؟). وهل نسيب لقب "Founder" كمان؟
9. القطاعات: نعتمد الخمسة ونعمل redirects، ولا نسيب الـ 6 URLs ونعيد تسميتهم بس؟
10. ادعاء "1,000,000+ m³/day": نحذفه؟

---

## 7. خطة التنفيذ المقترحة (بعد الإجابات)

1. **Master Fact Sheet:** جدول واحد (بيانات الشركة + كل مشروع: الاسم، المكان، العميل، الاستشاري، الأرقام، السنة، التخصص) والشركة تعتمده. ده يبقى مصدر الحقيقة.
2. **البورتفوليو (v9):** تصليح القسم 5 + أي حقيقة من الجدول مختلفة عنه. التعديلات صغيرة.
3. **الموقع، دفعة 1 (محتوى بس، من غير تغيير هيكل):** التواصل والمكاتب والساعات، والقائد، وحذف الادعاءات اللي ملهاش سند، وتصحيح المشاريع 3.1–3.9 في الداتابيز والـ flagship والـ backfill، وتايم لاين About.
4. **الموقع، دفعة 2 (هيكل):** القطاعات الخمسة + redirects + الـ sitemap + الفلاتر، وإضافة 18 محافظة، وإضافة مشاريع البورتفوليو الناقصة (طوخ، قبلي قارون).
5. **فحص نهائي:** مراجعة صفحة بصفحة (EN/AR) قدام الـ Fact Sheet.
