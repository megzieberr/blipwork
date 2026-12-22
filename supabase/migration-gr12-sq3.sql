-- Grade 12 · Sequences and Series · round sq3 "Geometric: general term"
-- (GR12-SETUP-SPEC.md R11 step 7). Seeds the round CLOSED for both classes:
-- is_open = false (Grade 11 never sees it), open_gr12 = false (the Grade 12
-- class does not see it until the teacher opens it). The play-tester sees
-- every round, closed ones too. Safe to run twice (on conflict do nothing).
-- Needs migration-gr12-classes.sql first (the open_gr12 column).
insert into public.quests (quest_id, chapter, is_open, open_gr12, sort) values ('sq3', 'seq12', false, false, 103) on conflict (quest_id) do nothing;
