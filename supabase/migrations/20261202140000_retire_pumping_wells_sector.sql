-- Retire the "Pumping & Deep Wells" sector (company decision, 2026-12-02).
-- Its projects move to the sectors used in the 2026 corporate portfolio:
--   toshka-pumping-stations -> water-treatment + wastewater
--   all other pumping/wells projects -> infrastructure-networks
-- The site already hides this sector and redirects /what-we-do/pumping-wells;
-- this keeps the database in line. Idempotent.

INSERT INTO public.project_capabilities (project_id, capability_id)
SELECT p.id, c.id
FROM public.projects p
JOIN public.capabilities c ON c.slug IN ('water-treatment', 'wastewater')
WHERE p.slug = 'toshka-pumping-stations'
ON CONFLICT DO NOTHING;

INSERT INTO public.project_capabilities (project_id, capability_id)
SELECT pc.project_id, infra.id
FROM public.project_capabilities pc
JOIN public.capabilities retired ON retired.id = pc.capability_id AND retired.slug = 'pumping-wells'
JOIN public.projects p ON p.id = pc.project_id AND p.slug <> 'toshka-pumping-stations'
CROSS JOIN (SELECT id FROM public.capabilities WHERE slug = 'infrastructure-networks') infra
ON CONFLICT DO NOTHING;

-- Removing the capability also removes its project links (ON DELETE CASCADE).
DELETE FROM public.capabilities WHERE slug = 'pumping-wells';

DELETE FROM public.site_settings WHERE key = 'capability_label_pumping_wells';
