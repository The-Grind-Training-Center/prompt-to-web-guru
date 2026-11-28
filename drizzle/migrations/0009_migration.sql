DROP POLICY IF EXISTS "Anyone can submit a lead" ON public.leads;
CREATE POLICY "Anyone can submit a lead" ON public.leads FOR INSERT TO anon
WITH CHECK (
  length(btrim(offer)) BETWEEN 1 AND 120
  AND (status IS NULL OR status = 'New')
  AND notified_at IS NULL
  AND coalesce(length(parent_name), 0) <= 200
  AND coalesce(length(phone), 0) <= 50
  AND coalesce(length(email), 0) <= 320
  AND (athlete_age IS NULL OR athlete_age BETWEEN 0 AND 120)
  AND coalesce(length(details::text), 0) <= 10000
  AND coalesce(length(first_touch::text), 0) <= 10000
  AND coalesce(length(event_id), 0) <= 100
  AND coalesce(length(referrer), 0) <= 2048
  AND coalesce(length(landing_page), 0) <= 2048
);

DROP POLICY IF EXISTS "Anyone can submit a backstop lead" ON public.backstop_leads;
CREATE POLICY "Anyone can submit a backstop lead" ON public.backstop_leads FOR INSERT TO anon
WITH CHECK (
  length(btrim(parent_name)) BETWEEN 1 AND 200
  AND length(btrim(phone)) BETWEEN 1 AND 50
  AND length(btrim(email)) BETWEEN 3 AND 320
  AND athlete_age BETWEEN 0 AND 120
  AND status = 'New'
  AND notified_at IS NULL
  AND coalesce(length(referrer), 0) <= 2048
  AND coalesce(length(landing_page), 0) <= 2048
);