-- Grade 12 · Inverse Functions · round inv4 "Inverse of a turning point parabola"
-- (GR12-SETUP-SPEC.md R11 step 7). Seeds the round CLOSED for both classes:
-- is_open = false (Grade 11 never sees it), open_gr12 = false (the Grade 12
-- class does not see it until the teacher opens it). The play-tester sees
-- every round, closed ones too. Safe to run twice (on conflict do nothing).
-- Needs migration-gr12-classes.sql first (the open_gr12 column).
insert into public.quests (quest_id, chapter, is_open, open_gr12, sort) values ('inv4', 'inv12', false, false, 124) on conflict (quest_id) do nothing;
