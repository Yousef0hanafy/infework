-- Infeworks does not deliver SCADA systems (company decision, 2026-12-02).
-- Replace the remaining SCADA wording in published project records. Idempotent.

UPDATE public.public_project_profiles
SET outcome = replace(outcome, 'commissioned automated SCADA controls', 'commissioned automated control panels')
WHERE outcome LIKE '%automated SCADA controls%';

UPDATE public.public_project_profiles
SET outcome = replace(outcome, 'وأنظمة التحكم سكادا', 'ولوحات التحكم الآلي')
WHERE outcome LIKE '%وأنظمة التحكم سكادا%';

UPDATE public.projects
SET scope_en = replace(scope_en, 'SCADA Integration', 'Control Panels'),
    scope_ar = replace(scope_ar, 'تحكم سكادا', 'لوحات التحكم')
WHERE scope_en LIKE '%SCADA Integration%' OR scope_ar LIKE '%تحكم سكادا%';
