-- Company decisions (2026-12-02):
-- * The North Sinai city is named Al-Salam City (مدينة السلام), not Al-Sisi City.
-- * Sadat City RO capacity is not shown publicly; describe the plant as in the 2026 portfolio.
-- Idempotent.

UPDATE public.public_project_profiles
SET title = replace(replace(title, 'Al-Sisi City', 'Al-Salam City'), 'مدينة السيسي', 'مدينة السلام'),
    challenge = replace(replace(challenge, 'Al-Sisi City', 'Al-Salam City'), 'مدينة السيسي', 'مدينة السلام'),
    outcome = replace(replace(outcome, 'Al-Sisi City', 'Al-Salam City'), 'مدينة السيسي', 'مدينة السلام')
WHERE title ~ '(Al-Sisi City|مدينة السيسي)'
   OR challenge ~ '(Al-Sisi City|مدينة السيسي)'
   OR outcome ~ '(Al-Sisi City|مدينة السيسي)';

UPDATE public.public_project_profiles AS ppp
SET outcome = $t$Delivered a hygienic twin-train brackish-water RO plant — multimedia and activated-carbon pre-treatment, SS304 membrane skids with DOW FilmTec elements, SS316L product storage, dual UV sterilization and automated CIP under PLC monitoring — followed by two years of plant operation and maintenance.$t$
FROM public.projects AS p
WHERE ppp.project_id = p.id AND p.slug = 'sadat-city-ro' AND ppp.locale = 'en';

UPDATE public.public_project_profiles AS ppp
SET title = $t$محطة تحلية مياه بالتناضح العكسي — مدينة السادات$t$,
    outcome = $t$تنفيذ محطة تحلية صحية بخطين متوازيين للتناضح العكسي — معالجة أولية بمرشحات متعددة الوسائط والكربون النشط، ووحدات أغشية من الصلب SS304 بعناصر DOW FilmTec، وخزانات منتج من الصلب SS316L، وتعقيم مزدوج بالأشعة فوق البنفسجية، وغسيل كيميائي آلي تحت مراقبة PLC — يعقبها عامان من التشغيل والصيانة.$t$
FROM public.projects AS p
WHERE ppp.project_id = p.id AND p.slug = 'sadat-city-ro' AND ppp.locale = 'ar';

UPDATE public.projects
SET capacity_en = $t$Twin-Train Food-Grade RO$t$,
    capacity_ar = $t$محطة تناضح عكسي غذائية بخطين$t$,
    scope_en = $t$Process Design · RO Supply · Skid Assembly · Commissioning · 2-Year O&M$t$,
    scope_ar = $t$تصميم العمليات · توريد التناضح العكسي · تجميع الوحدات · تشغيل تجريبي · تشغيل وصيانة لمدة عامين$t$
WHERE slug = 'sadat-city-ro';
