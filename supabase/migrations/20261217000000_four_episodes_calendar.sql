-- Calendrier de l'édition 2 tel que communiqué par l'organisation le 17/12/2026 :
-- lancement le 22/12, quatre émissions les 27/12, 03/01, 06/01 et 09/01, et
-- 22 candidats dont 12 passent après la première phase (10 éliminés).
-- Les heures restent celles de Douala (UTC+1) : 15 h les dimanches et le 09/01,
-- 18 h le 06/01.
insert into settings (key, value) values
  ('launch_ceremony_at', '"2026-12-22T15:00:00+01:00"'::jsonb),
  ('first_episode_at', '"2026-12-27T15:00:00+01:00"'::jsonb),
  ('second_episode_at', '"2027-01-03T15:00:00+01:00"'::jsonb),
  ('third_episode_at', '"2027-01-06T18:00:00+01:00"'::jsonb),
  ('fourth_episode_at', '"2027-01-09T15:00:00+01:00"'::jsonb),
  ('first_round_qualified', '12'::jsonb)
on conflict (key) do update
  set value = excluded.value, updated_at = now();
