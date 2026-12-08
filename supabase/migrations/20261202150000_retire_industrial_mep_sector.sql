-- Retire the "Industrial & Electromechanical" sector (company decision, 2026-12-02).
-- Ameriya cold storage and the Qibli Qarun goat farm move to civil-buildings, as in
-- the 2026 portfolio ledger (items 21 and 23). Projects that also belong to another
-- sector simply lose this tag. The site already hides the sector and redirects
-- /what-we-do/industrial-mep to civil-buildings. Idempotent.

INSERT INTO public.project_capabilities (project_id, capability_id)
SELECT p.id, c.id
FROM public.projects p
JOIN public.capabilities c ON c.slug = 'civil-buildings'
WHERE p.slug IN ('ameriya-cold-storage', 'qibili-qarun-goat-farm-utilities')
ON CONFLICT DO NOTHING;

-- Any other project left with no sector once the tag goes is filed under civil-buildings.
INSERT INTO public.project_capabilities (project_id, capability_id)
SELECT pc.project_id, civil.id
FROM public.project_capabilities pc
JOIN public.capabilities retired ON retired.id = pc.capability_id AND retired.slug = 'industrial-mep'
CROSS JOIN (SELECT id FROM public.capabilities WHERE slug = 'civil-buildings') civil
WHERE NOT EXISTS (
  SELECT 1 FROM public.project_capabilities other
  JOIN public.capabilities oc ON oc.id = other.capability_id
  WHERE other.project_id = pc.project_id AND oc.slug <> 'industrial-mep'
)
ON CONFLICT DO NOTHING;

-- Removing the capability also removes its project links (ON DELETE CASCADE).
DELETE FROM public.capabilities WHERE slug = 'industrial-mep';

DELETE FROM public.site_settings WHERE key = 'capability_label_industrial_mep';
