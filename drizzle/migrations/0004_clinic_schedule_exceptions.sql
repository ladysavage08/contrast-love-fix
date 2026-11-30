ALTER TABLE public.county_hours ADD COLUMN staffing jsonb;
COMMENT ON COLUMN public.county_hours.staffing IS 'Recurring availability per weekday: [{"day":"monday","nursing":true,"receptionist":true}]';

CREATE TABLE public.schedule_exceptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL DEFAULT '',
  kind text NOT NULL DEFAULT 'closed' CHECK (kind IN ('closed','closes_early','modified_hours','reduced_call')),
  is_emergency boolean NOT NULL DEFAULT false,
  districtwide boolean NOT NULL DEFAULT false,
  county_slugs text[] NOT NULL DEFAULT '{}',
  site_name text,
  start_date date NOT NULL,
  end_date date NOT NULL,
  open_time text,
  close_time text,
  public_note text,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','archived')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by_email text,
  CHECK (end_date >= start_date)
);

CREATE INDEX schedule_exceptions_status_dates_idx ON public.schedule_exceptions (status, start_date, end_date);

GRANT SELECT ON public.schedule_exceptions TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.schedule_exceptions TO authenticated;
GRANT ALL ON public.schedule_exceptions TO service_role;

ALTER TABLE public.schedule_exceptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published schedule exceptions"
  ON public.schedule_exceptions FOR SELECT TO anon, authenticated
  USING (status = 'published');

CREATE POLICY "Editors can view all schedule exceptions"
  ON public.schedule_exceptions FOR SELECT TO authenticated
  USING (public.is_admin_or_editor(auth.uid()) OR public.is_security_tester(auth.uid()));

CREATE POLICY "Editors can insert schedule exceptions"
  ON public.schedule_exceptions FOR INSERT TO authenticated
  WITH CHECK (public.is_admin_or_editor(auth.uid()));

CREATE POLICY "Editors can update schedule exceptions"
  ON public.schedule_exceptions FOR UPDATE TO authenticated
  USING (public.is_admin_or_editor(auth.uid()))
  WITH CHECK (public.is_admin_or_editor(auth.uid()));

CREATE POLICY "Admins can delete schedule exceptions"
  ON public.schedule_exceptions FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role));

CREATE TRIGGER schedule_exceptions_set_updated_at
  BEFORE UPDATE ON public.schedule_exceptions
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

INSERT INTO public.schedule_exceptions (title, kind, districtwide, county_slugs, start_date, end_date, open_time, close_time, status) VALUES
  ('December 2026 holiday schedule', 'closed', false, '{jefferson}', '2026-12-15', '2026-12-15', NULL, NULL, 'published'),
  ('December 2026 holiday schedule', 'closes_early', false, '{emanuel}', '2026-12-22', '2026-12-22', NULL, '4:30 PM', 'published'),
  ('December 2026 holiday schedule', 'closes_early', false, '{glascock,lincoln,wilkes,taliaferro,mcduffie,columbia,richmond,jenkins}', '2026-12-23', '2026-12-23', NULL, 'noon', 'published'),
  ('December 2026 holiday schedule', 'closed', false, '{emanuel,burke}', '2026-12-23', '2026-12-23', NULL, NULL, 'published'),
  ('December 2026 holiday schedule', 'reduced_call', false, '{warren,jefferson,screven}', '2026-12-23', '2026-12-23', NULL, NULL, 'published'),
  ('December 2026 holiday schedule', 'closed', true, '{}', '2026-12-24', '2026-12-25', NULL, NULL, 'published'),
  ('December 2026 holiday schedule', 'closed', false, '{taliaferro}', '2026-12-28', '2026-12-28', NULL, NULL, 'published'),
  ('December 2026 holiday schedule', 'modified_hours', false, '{wilkes}', '2026-12-29', '2026-12-30', '8:00 AM', 'noon', 'published'),
  ('December 2026 holiday schedule', 'closed', false, '{warren}', '2026-12-30', '2026-12-30', NULL, NULL, 'published'),
  ('December 2026 holiday schedule', 'closed', false, '{warren,wilkes}', '2026-12-31', '2026-12-31', NULL, NULL, 'published'),
  ('December 2026 holiday schedule', 'closes_early', false, '{burke,columbia,emanuel,glascock,jefferson,jenkins,lincoln,mcduffie,richmond,screven,taliaferro}', '2026-12-31', '2026-12-31', NULL, 'noon', 'published'),
  ('December 2026 holiday schedule', 'closed', true, '{}', '2027-01-01', '2027-01-01', NULL, NULL, 'published');

UPDATE public.county_hours SET staffing = '[
  {"day":"monday","nursing":true,"receptionist":true},
  {"day":"tuesday","nursing":false,"receptionist":true},
  {"day":"wednesday","nursing":true,"receptionist":true},
  {"day":"thursday","nursing":false,"receptionist":true}
]'::jsonb WHERE county_slug = 'warren' AND site_name IS NULL;

UPDATE public.county_hours SET staffing = '[
  {"day":"monday","nursing":false,"receptionist":true},
  {"day":"tuesday","nursing":true,"receptionist":true},
  {"day":"wednesday","nursing":false,"receptionist":true},
  {"day":"thursday","nursing":true,"receptionist":true},
  {"day":"friday","nursing":true,"receptionist":true}
]'::jsonb WHERE county_slug = 'lincoln' AND site_name IS NULL;