-- Align Awlad El-Sheikh and Toshka records with the 2026 corporate portfolio.
-- Confirmed by the company (2026-12-02): Awlad El-Sheikh is a sewage force main and
-- deep lift station (Hayah Karima); Toshka & East Owinat is 22 potable water + 22
-- sewage treatment stations, not 22 irrigation pumping stations.
-- Idempotent: plain UPDATEs keyed by slug and locale.

UPDATE public.public_project_profiles AS ppp
SET title = $t$Awlad El-Sheikh 10.4 km Sewage Force Main & Deep Lift Station$t$,
    challenge = $t$Under the national Hayah Karima (Decent Life) rural sanitation programme, Awlad El-Sheikh and the surrounding villages of Dar El-Salam, Sohag, needed a deep sewage lift station and a pressurized force main to carry flows across agricultural corridors and village roads to the regional treatment outfall — built in high-water-table Nile Valley soils.$t$,
    outcome = $t$Executed 10,400 linear metres of pressurized sewage force main — route survey, trench shoring, sand bedding, thrust blocks, air-release and washout chambers, and witnessed hydrostatic testing — together with a deep circular reinforced-concrete lift station caisson built under controlled dewatering with sulphate-resisting concrete, external hot-applied bitumen insulation and internal acid-resistant lining.$t$
FROM public.projects AS p
WHERE ppp.project_id = p.id AND p.slug = 'awlad-el-sheikh-pumping' AND ppp.locale = 'en';

UPDATE public.public_project_profiles AS ppp
SET title = $t$خط طرد صرف صحي بطول 10.4 كم ومحطة رفع عميقة — أولاد الشيخ$t$,
    challenge = $t$ضمن المبادرة الرئاسية «حياة كريمة» للصرف الصحي الريفي، احتاجت أولاد الشيخ والقرى المحيطة بمركز دار السلام بمحافظة سوهاج إلى محطة رفع صرف صحي عميقة وخط طرد مضغوط ينقل التصرفات عبر الأراضي الزراعية وطرق القرى حتى مخرج المعالجة الإقليمي، وذلك في تربة وادي النيل ذات منسوب المياه الجوفية المرتفع.$t$,
    outcome = $t$تنفيذ 10,400 متر طولي من خط طرد الصرف الصحي المضغوط — من رفع المسار وسند جوانب الحفر والفرشة الرملية وكتل الارتكاز إلى غرف الهواء والغسيل واختبار الضغط الهيدروليكي بحضور الاستشاري — إلى جانب بيارة رفع دائرية عميقة من الخرسانة المسلحة نُفذت تحت نزح مياه منضبط بخرسانة مقاومة للكبريتات وعزل بيتوميني خارجي على الساخن وتبطين داخلي مقاوم للأحماض.$t$
FROM public.projects AS p
WHERE ppp.project_id = p.id AND p.slug = 'awlad-el-sheikh-pumping' AND ppp.locale = 'ar';

UPDATE public.public_project_profiles AS ppp
SET title = $t$Toshka & East Owinat Potable Water & Wastewater Stations (22 + 22)$t$,
    challenge = $t$Remote agricultural settlements, central farm hubs and the strategic 64,000-tonne potato-seed cold-storage complex across Toshka and East Owinat needed decentralized potable water purification and sewage treatment — engineered for extreme desert temperatures and long supply lines.$t$,
    outcome = $t$Turnkey engineering, factory fabrication, desert mobilization, installation and commissioning of 22 potable water purification stations and 22 biological sewage treatment stations — including a dedicated MBBR plant for the cold-storage complex — with laboratory-verified water quality, As-Built documentation and committee acceptance.$t$
FROM public.projects AS p
WHERE ppp.project_id = p.id AND p.slug = 'toshka-pumping-stations' AND ppp.locale = 'en';

UPDATE public.public_project_profiles AS ppp
SET title = $t$محطات مياه الشرب والصرف الصحي — توشكى وشرق العوينات (22 + 22 محطة)$t$,
    challenge = $t$احتاجت التجمعات الزراعية النائية ومراكز المزارع الرئيسية ومجمع تخزين تقاوي البطاطس المبرد بسعة 64,000 طن في توشكى وشرق العوينات إلى محطات لا مركزية لتنقية مياه الشرب ومعالجة الصرف الصحي، مصممة لدرجات الحرارة الصحراوية القاسية وخطوط الإمداد الطويلة.$t$,
    outcome = $t$تنفيذ متكامل يشمل التصميم والتصنيع بالورش والتعبئة الصحراوية والتركيب والتشغيل التجريبي لعدد 22 محطة تنقية مياه شرب و22 محطة معالجة صرف صحي بيولوجية — منها محطة MBBR مخصصة لمجمع التبريد — مع التحقق المعملي من جودة المياه ومستندات As-Built واستلام اللجان.$t$
FROM public.projects AS p
WHERE ppp.project_id = p.id AND p.slug = 'toshka-pumping-stations' AND ppp.locale = 'ar';

UPDATE public.projects
SET client_en = $t$Engineering Authority · Hayah Karima$t$,
    client_ar = $t$الهيئة الهندسية · حياة كريمة$t$,
    capacity_en = $t$10.4 km Sewage Force Main + Deep RC Lift Station$t$,
    capacity_ar = $t$خط طرد صرف 10.4 كم + بيارة رفع عميقة$t$,
    scope_en = $t$Route Survey · Force Main Laying · Deep RC Caisson & Dewatering · Hydrostatic Testing$t$,
    scope_ar = $t$رفع المسار · تنفيذ خط الطرد · بيارة خرسانية عميقة ونزح مياه · اختبار الضغط الهيدروليكي$t$,
    region_en = $t$Dar El-Salam (Awlad El-Sheikh), Sohag$t$,
    region_ar = $t$دار السلام (أولاد الشيخ)، سوهاج$t$
WHERE slug = 'awlad-el-sheikh-pumping';

UPDATE public.projects
SET capacity_en = $t$22 Potable Water + 22 Sewage Treatment Stations$t$,
    capacity_ar = $t$22 محطة مياه شرب + 22 محطة معالجة صرف صحي$t$,
    scope_en = $t$Purification Trains · Biological STPs & MBBR · Steel Canopies & Slabs · Commissioning & As-Built$t$,
    scope_ar = $t$خطوط تنقية مياه الشرب · محطات صرف بيولوجية وMBBR · مظلات معدنية وقواعد · تشغيل تجريبي ومستندات As-Built$t$,
    region_en = $t$Toshka & East Owinat$t$,
    region_ar = $t$توشكى وشرق العوينات$t$
WHERE slug = 'toshka-pumping-stations';

-- Retire the old WhatsApp/phone values kept in site settings (admin panel).
UPDATE public.site_settings SET value = '201044794499' WHERE key IN ('contact_whatsapp', 'whatsapp_number');
UPDATE public.site_settings SET value = '+20 104 479 4499' WHERE key = 'company_phone';
