-- ============================================================
--  WRITTEN, NOT RUN. Nothing in this file has touched the live
--  database. Unit C1 of GR12-SETUP-SPEC.md (12 Dec 2026) wrote it;
--  applying it is unit C2, which needs Megan's own yes.
--
--  BLIPWORK: GRADE 12 CLASSES  (GR12-SETUP-SPEC.md Section 4)
--
--  WHAT THIS DOES, in plain words
--   Gives every learner a class label (gr11 or gr12) and a play-tester
--   flag, gives every round a second "open for Grade 12" switch, and
--   gives homework a class, so each class has its own open rounds, its
--   own homework and its own name list. Every existing row lands in
--   Grade 11, not a tester, with Grade 12 opens copied from today's
--   Grade 11 opens. A Grade 11 learner sees exactly what they saw before.
--
--   A. Columns, constraints, index
--      students.cohort ('gr11' default) + check + index
--      students.tester (false default)
--      quests.open_gr12 (false default), back-filled ONCE from is_open
--        inside the "column does not exist yet" guard, so a re-run can
--        never copy is_open over choices made since.
--      assignments.cohort ('gr11' default) + check
--      assignments_one_active_idx (one active row in the WHOLE table)
--        is swapped for assignments_one_active_per_cohort (one per class),
--        in this same transaction.
--   B. Helper _mhq_cohort(text): anything that is not 'gr12' is 'gr11'.
--      Revoked from public, anon, authenticated; never granted.
--   C. 7 CHANGED functions. Same name, same arguments, same return shape.
--      ⚠️ COPY-FORWARD: every body below is the LIVE pg_get_functiondef
--      body (read 12 Dec 2026, saved byte-exact in the untracked
--      supabase/_pre-gr12-functions.sql, md5-checked against live) with
--      ONLY the lines GR12-SETUP-SPEC.md table 4c names changed or added.
--      Never copy these from schema.sql: that is how keys got lost on
--      2026-08-21. The Grade 11 branch keeps the old query.
--        mhq_list_students()          picker: gr11, non-testers only
--        mhq_get_state(text,text)     open list + homework by class;
--                                     two new keys: cohort, tester
--        mhq_submit_quest(...)        homework box only from own class
--        mhq_gallery(text,text)       own class only, testers left out
--        mhq_admin_set_assignment     acts on Grade 11 only
--        mhq_admin_clear_assignment   acts on Grade 11 only
--        mhq_admin_set_announce       acts on Grade 11 only
--   D. 7 NEW functions, distinct `_for` names (no overloads, no
--      defaulted arguments: PostgREST's "function is not unique" trap):
--        mhq_list_students_for(p_cohort)
--        mhq_admin_set_quest_open_for(pw, quest, open, cohort)
--        mhq_admin_set_assignment_for(pw, quest, due, note, cohort)
--        mhq_admin_clear_assignment_for(pw, cohort)
--        mhq_admin_set_announce_for(pw, title, chapter, cohort)
--        mhq_admin_set_cohort(pw, student_id, cohort)   row-locked move
--        mhq_admin_class_data(pw)
--
--  NOT touched: mhq_first_login, mhq_login, mhq_set_password, _mhq_auth,
--  mhq_admin_set_quest_open (stays the Grade 11 switch), mhq_admin_data
--  (deliberately never re-created), mhq_admin_add_student, mhq_credit_cq,
--  mhq_cq_link, every other mhq_*. No table is created or dropped, so no
--  table grants change (students, quests, assignments stay revoked).
--
--  GRANTS: live (12 Dec 2026) had execute for PUBLIC as well as anon,
--  authenticated, service_role on every learner/admin mhq_ function
--  (Supabase's default). This file follows the house style: revoke from
--  public, anon, authenticated, then grant to anon, authenticated. For
--  the 7 changed functions that removes only the PUBLIC grant; anon,
--  authenticated and service_role keep execute. The rollback file puts
--  PUBLIC back.
--
--  HOW TO RUN (unit C2 only): run the "before" proof queries at the
--  bottom, then paste this WHOLE file into the Supabase SQL editor and
--  Run, then the "after" proof queries.
--
--  ROLLBACK: GR12-SETUP-SPEC.md Section 7, step C2, using the untracked
--  supabase/_pre-gr12-functions.sql.
-- ============================================================

begin;

-- ============================================================
--  A. Columns, constraints, index
-- ============================================================
alter table public.students add column if not exists cohort text not null default 'gr11';
alter table public.students add column if not exists tester boolean not null default false;

do $$
begin
  if not exists (
    select 1 from pg_constraint
     where conrelid = 'public.students'::regclass
       and conname  = 'students_cohort_check'
  ) then
    alter table public.students
      add constraint students_cohort_check check (cohort in ('gr11','gr12'));
  end if;
end $$;

create index if not exists students_cohort_idx on public.students (cohort);

-- quests.open_gr12: add AND back-fill in ONE guarded block, so a re-run can
-- never re-copy is_open over choices she has made since.
do $$
begin
  if not exists (select 1 from information_schema.columns
                 where table_schema = 'public' and table_name = 'quests'
                   and column_name = 'open_gr12') then
    alter table public.quests add column open_gr12 boolean not null default false;
    update public.quests set open_gr12 = is_open;
  end if;
end $$;

alter table public.assignments add column if not exists cohort text not null default 'gr11';

do $$
begin
  if not exists (
    select 1 from pg_constraint
     where conrelid = 'public.assignments'::regclass
       and conname  = 'assignments_cohort_check'
  ) then
    alter table public.assignments
      add constraint assignments_cohort_check check (cohort in ('gr11','gr12'));
  end if;
end $$;

-- One active homework per CLASS (was: one in the whole table). Same
-- transaction, so there is never a moment with no guard at all.
drop index if exists public.assignments_one_active_idx;
create unique index if not exists assignments_one_active_per_cohort
  on public.assignments (cohort) where active;


-- ============================================================
--  B. Helper
-- ============================================================
-- Unknown / null / '' all fall back to 'gr11', the class that was here
-- first (Circle Quest's _cgg_cohort rule).
create or replace function public._mhq_cohort(p text)
returns text language sql immutable security definer set search_path = public, extensions as $$
  select case when lower(btrim(coalesce(p, ''))) = 'gr12' then 'gr12' else 'gr11' end;
$$;
revoke all on function public._mhq_cohort(text) from public, anon, authenticated;


-- ============================================================
--  C1. mhq_list_students(): live body, where-clause only.
-- ============================================================
create or replace function public.mhq_list_students()
returns table (username text, display_name text, has_password boolean)
language sql stable security definer set search_path = public, extensions as $$
  select username, display_name, (password is not null)
  from public.students
  where hidden = false and cohort = 'gr11' and not tester
  order by display_name;
$$;
revoke all on function public.mhq_list_students() from public, anon, authenticated;
grant execute on function public.mhq_list_students() to anon, authenticated;


-- ============================================================
--  C2. mhq_get_state(text,text): live body plus the GR12 lines
--      (declare, class read, open list by class, homework by class,
--      two new keys). Nothing else moves.
-- ============================================================
create or replace function public.mhq_get_state(p_username text, p_password text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare sid uuid; prog jsonb; total int; open_q jsonb; st record; shop jsonb; food jsonb; furn jsonb;
        blips_j jsonb; blip1 jsonb; health jsonb; stg int; is_qual boolean;
        can_feed boolean; can_care boolean; dice_j jsonb; lvl int;
        asg record; assignment_j jsonb := null; hw_done boolean; mystery int;
        prev_active timestamptz; prev_fed date; prev_streak int;
        welcome_back boolean := false;
        v_coh text; v_tester boolean;  -- GR12 CLASSES (2026-12-12)
begin
  sid := public._mhq_auth(p_username, p_password);
  if sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  -- GR12 CLASSES (2026-12-12): the caller's class and play-tester flag.
  select cohort, tester into v_coh, v_tester from public.students where id = sid;
  v_coh := public._mhq_cohort(v_coh);

  /* GENTLE RETURN (2026-09-05, her ruling: "a good idea"). A learner who has
     been away SEVEN OR MORE CALENDAR DAYS comes back to a WELL Blip, not a
     critical one. The sickness clock is meant to nudge a kid who is here; it
     must never be the thing that greets one who has been away.
     ⚠️ This block reads last_active_at BEFORE the stamp below — that stamp is
     THIS visit, so reading after it would always say "0 days away".
     Heals by moving the sickness clock (last_fed_day) to today and clearing
     the care streak. last_cookie_day is DELIBERATELY untouched, so today's
     free cookie is still there to be fed to him. The stage-3 shop and
     gallery locks are not special-cased here: healing to stage 0 lifts them
     the ordinary way, and they are otherwise left exactly as they were
     (her tick, 2026-09-05).
     welcome_back rides out in the payload so the room can say one warm line;
     it is true only on THIS call, so the line shows once and is gone on the
     next state load. */
  select last_active_at, last_fed_day, care_streak
    into prev_active, prev_fed, prev_streak
    from public.students where id = sid;
  if (prev_active is null or current_date - prev_active::date >= 7)
     and (public._mhq_health(prev_fed, prev_streak)->>'stage')::int >= 2 then
    update public.students set last_fed_day = current_date, care_streak = 0 where id = sid;
    welcome_back := true;
  end if;

  update public.students set last_active_at = now() where id = sid;
  perform public._mhq_ensure_blip(sid);
  select * into st from public.students where id = sid;

  -- S4b: a stale tray (yesterday's groceries) is discarded here too — no
  -- refund — and the clearing is written back so it is a fact on the row.
  if st.tray_day is not null and st.tray_day < current_date then
    update public.students set tray = '{}'::jsonb where id = sid;
    st.tray := '{}'::jsonb;
  end if;

  select coalesce(jsonb_object_agg(quest_id, jsonb_build_object(
            'best_score', best_score, 'attempts', attempts, 'total_xp', total_xp,
            'passed', passed, 'last_played_at', last_played_at)), '{}'::jsonb)
    into prog from public.progress where student_id = sid;
  select coalesce(sum(total_xp), 0) into total from public.progress where student_id = sid;
  -- GR12 CLASSES: tester = every round; gr12 = open_gr12; gr11 = the old line, unchanged.
  if coalesce(v_tester, false) then
    select coalesce(jsonb_agg(quest_id order by sort), '[]'::jsonb) into open_q from public.quests;
  elsif v_coh = 'gr12' then
    select coalesce(jsonb_agg(quest_id order by sort), '[]'::jsonb) into open_q from public.quests where open_gr12;
  else
  select coalesce(jsonb_agg(quest_id order by sort), '[]'::jsonb) into open_q from public.quests where is_open;
  end if;
  -- cosmetics only, exact existing shape
  select coalesce(jsonb_agg(jsonb_build_object(
            'id', item_id, 'slot', slot, 'price', price, 'minLevel', min_level) order by sort), '[]'::jsonb)
    into shop from public.shop_items where active and category = 'cosmetic';
  -- pharmacy / grocery, separate array so `shop` keeps its shape.
  select coalesce(jsonb_agg(jsonb_build_object(
            'id', item_id, 'kind', item_id, 'price', price, 'minLevel', min_level) order by sort), '[]'::jsonb)
    into food from public.shop_items where active and category = 'food';
  -- Room build S5v2 (2026-08-08): the furniture catalogue, in its own array
  -- so `shop` keeps its exact shape.
  select coalesce(jsonb_agg(jsonb_build_object(
            'id', item_id, 'slot', slot, 'price', price, 'minLevel', min_level) order by sort), '[]'::jsonb)
    into furn from public.shop_items where active and category = 'furniture';

  health := public._mhq_health(st.last_fed_day, st.care_streak);
  stg := (health->>'stage')::int;
  lvl := (public._mhq_level(st.xp)->>'level')::int;

  -- MOOD METER + CRAVINGS (2026-08-21): mood decays at READ time; craving
  -- reads the shared _mhq_craving helper, the SAME one mhq_eat_food uses.
  select coalesce(jsonb_agg(jsonb_build_object(
            'slot', slot, 'name', name, 'colour', colour, 'feedCount', feed_count,
            'growthStage', public._mhq_growth(feed_count),
            'owned', owned_items, 'equipped', equipped,
            'mood', public._mhq_mood_effective(mood, mood_day),
            'craving', public._mhq_craving(id, lvl)) order by slot), '[]'::jsonb)
    into blips_j from public.blips where student_id = sid;
  -- back-compat: `blip` = slot 1 (the existing UI reads this object)
  select jsonb_build_object('name', name, 'colour', colour, 'owned', owned_items, 'equipped', equipped)
    into blip1 from public.blips where student_id = sid and slot = 1;

  is_qual  := public._mhq_is_qual_day();
  -- S4: the cookie reads its OWN stamp.
  can_feed := (stg < 2) and (st.last_cookie_day is null or st.last_cookie_day < current_date);
  can_care := (stg >= 2) and is_qual and (st.last_care_day is null or st.last_care_day < current_date);

  -- DICE-PLAN.md, session 0b: the ONE new field.
  select coalesce(jsonb_object_agg(chapter, jsonb_build_object(
            'plays', plays, 'metKinds', met_kinds, 'save', save)), '{}'::jsonb)
    into dice_j from public.dice_plays where student_id = sid;

  -- RESTORED (phase 3, 2026-07-19; lost 2026-08-21, back 2026-08-26).
  -- `done` comes from box_grants, not progress.passed — passed stays true
  -- forever once earned, so it cannot say whether THIS assignment was done.
  select * into asg from public.assignments where assignments.active and assignments.cohort = v_coh limit 1;
  if found then                       -- FOUND, not asg.id: an empty SELECT INTO
    select exists(select 1 from public.box_grants   -- leaves the record null-valued
                   where box_grants.student_id = sid
                     and box_grants.assignment_id = asg.id) into hw_done;
    assignment_j := jsonb_build_object(
      'questId', asg.quest_id, 'note', asg.note,
      'assignedOn', asg.assigned_on, 'dueOn', asg.due_on, 'done', hw_done);
  end if;

  -- RESTORED (room build S2, 2026-08-08; lost 2026-08-21, back 2026-08-26).
  mystery := jsonb_array_length(coalesce(st.milestone_boxes, '[]'::jsonb));

  return jsonb_build_object('ok', true,
    'student', jsonb_build_object('id', sid, 'name', st.display_name, 'username', lower(p_username)),
    'progress', prog, 'totalXp', total, 'openQuests', open_q,
    'gold', st.gold, 'xp', st.xp, 'levelInfo', public._mhq_level(st.xp),
    'blip', blip1, 'blips', blips_j, 'shop', shop, 'foodShop', food, 'furnitureShop', furn,
    'pantry', st.pantry, 'tray', coalesce(st.tray, '{}'::jsonb), 'health', health,
    'canFeedToday', can_feed, 'canCareToday', can_care,
    -- GENTLE RETURN (2026-09-05): true only on the call that healed him.
    'welcomeBack', welcome_back,
    'cqLinked', (st.cq_name is not null),
    'dice', dice_j,
    'termRunning', (select coalesce((value = 'true'), false) from public.app_config where key = 'term_running'),
    'assignment', assignment_j,
    -- GR12 CLASSES (2026-12-12): the two new keys. Old clients ignore them.
    'cohort', v_coh, 'tester', coalesce(v_tester, false),
    -- S2: `pending` is the TOTAL (homework + milestone); `mystery` titles the modal.
    'boxes', jsonb_build_object(
       'pending', coalesce(st.boxes_pending, 0) + mystery,
       'mystery', mystery),
    'trinkets', coalesce(st.trinkets, '[]'::jsonb));
end; $$;
revoke all on function public.mhq_get_state(text, text) from public, anon, authenticated;
grant execute on function public.mhq_get_state(text, text) to anon, authenticated;


-- ============================================================
--  C3. mhq_submit_quest(...): live body, ONE added line in the
--      homework-box lookup (own class only).
-- ============================================================
create or replace function public.mhq_submit_quest(p_username text, p_password text, p_quest text, p_score numeric, p_xp integer, p_total integer, p_correct integer)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_sid uuid; v_was_passed boolean := false; v_now_passed boolean;
        v_score numeric;
        v_xp_gain int; v_gold_gain int := 10; v_old_xp int; v_new_xp int; v_new_gold int;
        v_old_lvl int; v_new_lvl int;
        v_asg_id uuid; v_box_awarded boolean := false; v_boxes int;
        v_ms int; v_rows int; v_mystery jsonb; v_ms_awarded int := 0;
begin
  v_sid := public._mhq_auth(p_username, p_password);
  if v_sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  -- AUDIT 2026-09-05: a score is a fraction of one round. Clamp it.
  v_score := greatest(0::numeric, least(coalesce(p_score, 0::numeric), 1::numeric));
  v_now_passed := (v_score >= 0.8);
  select progress.passed into v_was_passed
    from public.progress where progress.student_id = v_sid and progress.quest_id = p_quest;
  v_was_passed := coalesce(v_was_passed, false);
  -- AUDIT 2026-09-05: XP cap 1000 -> 500 (largest honest round: 465).
  if v_was_passed then
    v_xp_gain := round(greatest(0, least(coalesce(p_xp, 0), 500)) * 0.25)::int;
  else
    v_xp_gain := greatest(0, least(coalesce(p_xp, 0), 500));
  end if;

  insert into public.progress (student_id, quest_id, best_score, attempts, total_xp, passed, last_played_at)
  values (v_sid, p_quest, v_score, 1, v_xp_gain, v_now_passed, now())
  on conflict (student_id, quest_id) do update set
    best_score = greatest(public.progress.best_score, excluded.best_score),
    attempts   = public.progress.attempts + 1,
    total_xp   = public.progress.total_xp + excluded.total_xp,
    passed     = public.progress.passed or excluded.passed,
    last_played_at = now();

  select students.xp into v_old_xp from public.students where students.id = v_sid;
  update public.students
     set last_active_at = now(), xp = students.xp + v_xp_gain, gold = students.gold + v_gold_gain
   where students.id = v_sid
   returning students.xp, students.gold into v_new_xp, v_new_gold;

  -- Homework treasure box (phase 3) — unchanged.
  if v_now_passed then
    select assignments.id into v_asg_id
      from public.assignments
     where assignments.active and assignments.quest_id = p_quest
       and assignments.cohort = (select students.cohort from public.students where students.id = v_sid)  -- GR12 CLASSES
     limit 1;

    if v_asg_id is not null then
      insert into public.box_grants (student_id, assignment_id)
      values (v_sid, v_asg_id)
      on conflict (student_id, assignment_id) do nothing;

      if found then
        update public.students
           set boxes_pending = students.boxes_pending + 1
         where students.id = v_sid
         returning students.boxes_pending into v_boxes;
        v_box_awarded := true;
      end if;
    end if;
  end if;

  if v_boxes is null then
    select students.boxes_pending into v_boxes from public.students where students.id = v_sid;
  end if;

  v_old_lvl := (public._mhq_level(v_old_xp)->>'level')::int;
  v_new_lvl := (public._mhq_level(v_new_xp)->>'level')::int;

  -- Milestone mystery boxes. SHIP FIX 2: the queue append happens INSIDE
  -- the update statement (atomic), never via a variable read earlier —
  -- two concurrent submits can no longer overwrite each other's append.
  -- The `>=` test and the primary-key dedupe are unchanged from S2.
  if v_new_lvl >= 10 then
    for v_ms in select m from unnest(array[10, 20, 30, 40]) m where m <= v_new_lvl order by m loop
      insert into public.milestone_grants (student_id, milestone)
      values (v_sid, v_ms)
      on conflict (student_id, milestone) do nothing;
      get diagnostics v_rows = row_count;
      if v_rows > 0 then
        update public.students
           set milestone_boxes = coalesce(students.milestone_boxes, '[]'::jsonb) || to_jsonb(v_ms)
         where students.id = v_sid;
        v_ms_awarded := v_ms_awarded + 1;
      end if;
    end loop;
  end if;

  -- re-read for the return payload (the appends above are already facts)
  select coalesce(students.milestone_boxes, '[]'::jsonb) into v_mystery
    from public.students where students.id = v_sid;

  return jsonb_build_object('ok', true, 'passed', v_now_passed,
    'badgeEarned', (v_now_passed and not v_was_passed), 'xpAwarded', v_xp_gain,
    'alreadyPassed', v_was_passed, 'goldAwarded', v_gold_gain,
    'xp', v_new_xp, 'gold', v_new_gold, 'level', v_new_lvl,
    'levelUp', (v_new_lvl > v_old_lvl), 'levelInfo', public._mhq_level(v_new_xp),
    'boxAwarded', v_box_awarded,
    'mysteryAwarded', v_ms_awarded,
    'boxes', jsonb_build_object(
       'pending', coalesce(v_boxes, 0) + jsonb_array_length(v_mystery),
       'mystery', jsonb_array_length(v_mystery)));
end; $$;
revoke all on function public.mhq_submit_quest(text, text, text, numeric, integer, integer, integer) from public, anon, authenticated;
grant execute on function public.mhq_submit_quest(text, text, text, numeric, integer, integer, integer) to anon, authenticated;


-- ============================================================
--  C4. mhq_gallery(text,text): live body plus the caller's class
--      and ONE where-line (her answer 2: the gallery is per class;
--      play-testers left out except the tester's own view of himself).
-- ============================================================
create or replace function public.mhq_gallery(p_username text, p_password text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare sid uuid; g jsonb; my_stg int; st record;
        v_coh text;  -- GR12 CLASSES (2026-12-12)
begin
  sid := public._mhq_auth(p_username, p_password);
  if sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  perform public._mhq_ensure_blip(sid);
  select last_fed_day, care_streak into st from public.students where id = sid;
  select public._mhq_cohort(cohort) into v_coh from public.students where id = sid;  -- GR12 CLASSES
  my_stg := (public._mhq_health(st.last_fed_day, st.care_streak)->>'stage')::int;
  if my_stg >= 3 then return jsonb_build_object('ok', false, 'error', 'BLIP_TOO_SICK'); end if;

  select coalesce(jsonb_agg(grow order by lower(grow->>'username')), '[]'::jsonb) into g
  from (
    select jsonb_build_object(
      'username', s.username,
      'level', (public._mhq_level(s.xp)->>'level')::int,
      'me', (s.id = sid),
      'stage', (public._mhq_health(s.last_fed_day, s.care_streak)->>'stage')::int,
      -- back-compat: top-level colour/equipped = the student's slot-1 blip
      'colour', (select colour   from public.blips b where b.student_id = s.id and b.slot = 1),
      'equipped', coalesce((select equipped from public.blips b where b.student_id = s.id and b.slot = 1), '{}'::jsonb),
      'blips', coalesce((select jsonb_agg(jsonb_build_object(
                  'slot', b.slot, 'colour', b.colour, 'equipped', b.equipped,
                  'feedCount', b.feed_count, 'growthStage', public._mhq_growth(b.feed_count)) order by b.slot)
                from public.blips b where b.student_id = s.id), '[]'::jsonb)
    ) grow
    from public.students s
    where s.cohort = v_coh and (not s.tester or s.id = sid)  -- GR12 CLASSES
  ) t;
  return jsonb_build_object('ok', true, 'gallery', g);
end; $$;
revoke all on function public.mhq_gallery(text, text) from public, anon, authenticated;
grant execute on function public.mhq_gallery(text, text) to anon, authenticated;


-- ============================================================
--  C5. mhq_admin_set_assignment: live body, deactivates Grade 11's
--      active row only. The insert keeps the column default 'gr11'.
--      (Old cached admin pages only ever set Grade 11 homework.)
-- ============================================================
create or replace function public.mhq_admin_set_assignment(p_admin_password text, p_quest_id text, p_due date, p_note text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_is_open boolean; v_row public.assignments;
begin
  if not public._mhq_admin_ok(p_admin_password) then
    return jsonb_build_object('ok', false, 'error', 'auth');
  end if;

  select quests.is_open into v_is_open from public.quests where quests.quest_id = p_quest_id;
  if v_is_open is null then return jsonb_build_object('ok', false, 'error', 'unknown_quest'); end if;
  if not v_is_open  then return jsonb_build_object('ok', false, 'error', 'quest_closed'); end if;

  update public.assignments set active = false where assignments.active and assignments.cohort = 'gr11';

  insert into public.assignments (quest_id, note, due_on)
  values (p_quest_id, nullif(btrim(coalesce(p_note, '')), ''), p_due)
  returning * into v_row;

  return jsonb_build_object('ok', true, 'assignment', jsonb_build_object(
    'questId', v_row.quest_id, 'note', v_row.note,
    'assignedOn', v_row.assigned_on, 'dueOn', v_row.due_on));
end; $$;
revoke all on function public.mhq_admin_set_assignment(text, text, date, text) from public, anon, authenticated;
grant execute on function public.mhq_admin_set_assignment(text, text, date, text) to anon, authenticated;


-- ============================================================
--  C6. mhq_admin_clear_assignment: live body, Grade 11 only.
-- ============================================================
create or replace function public.mhq_admin_clear_assignment(p_admin_password text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
begin
  if not public._mhq_admin_ok(p_admin_password) then
    return jsonb_build_object('ok', false, 'error', 'auth');
  end if;
  update public.assignments set active = false where assignments.active and assignments.cohort = 'gr11';
  return jsonb_build_object('ok', true);
end; $$;
revoke all on function public.mhq_admin_clear_assignment(text) from public, anon, authenticated;
grant execute on function public.mhq_admin_clear_assignment(text) to anon, authenticated;


-- ============================================================
--  C7. mhq_admin_set_announce: live body, Grade 11 only.
-- ============================================================
create or replace function public.mhq_admin_set_announce(p_admin_password text, p_title text, p_chapter text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_n int;
begin
  if not public._mhq_admin_ok(p_admin_password) then
    return jsonb_build_object('ok', false, 'error', 'auth');
  end if;

  update public.assignments
     set announce_title   = nullif(btrim(coalesce(p_title, '')), ''),
         announce_chapter = nullif(btrim(coalesce(p_chapter, '')), '')
   where assignments.active and assignments.cohort = 'gr11';
  get diagnostics v_n = row_count;

  return jsonb_build_object('ok', true, 'updated', v_n > 0);
end; $$;
revoke all on function public.mhq_admin_set_announce(text, text, text) from public, anon, authenticated;
grant execute on function public.mhq_admin_set_announce(text, text, text) to anon, authenticated;


-- ============================================================
--  D1. mhq_list_students_for(p_cohort): the picker for one class.
--      Same three keys as the old picker (verify-store demands them).
--      Grade 11 phones keep calling the OLD mhq_list_students().
-- ============================================================
create or replace function public.mhq_list_students_for(p_cohort text)
returns table (username text, display_name text, has_password boolean)
language sql stable security definer set search_path = public, extensions as $$
  select s.username, s.display_name, (s.password is not null)
  from public.students s
  where s.hidden = false and not s.tester and s.cohort = public._mhq_cohort(p_cohort)
  order by s.display_name;
$$;
revoke all on function public.mhq_list_students_for(text) from public, anon, authenticated;
grant execute on function public.mhq_list_students_for(text) to anon, authenticated;


-- ============================================================
--  D2. mhq_admin_set_quest_open_for: is_open (gr11) or open_gr12 (gr12).
--      The old 3-argument mhq_admin_set_quest_open stays the Grade 11
--      switch for old cached admin pages.
-- ============================================================
create or replace function public.mhq_admin_set_quest_open_for(p_admin_password text, p_quest text, p_open boolean, p_cohort text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_coh text := public._mhq_cohort(p_cohort); v_n int;
begin
  if not public._mhq_admin_ok(p_admin_password) then
    return jsonb_build_object('ok', false, 'error', 'auth');
  end if;

  if v_coh = 'gr12' then
    update public.quests set open_gr12 = p_open where quests.quest_id = p_quest;
  else
    update public.quests set is_open = p_open where quests.quest_id = p_quest;
  end if;
  get diagnostics v_n = row_count;
  if v_n = 0 then return jsonb_build_object('ok', false, 'error', 'unknown_quest'); end if;

  return jsonb_build_object('ok', true);
end; $$;
revoke all on function public.mhq_admin_set_quest_open_for(text, text, boolean, text) from public, anon, authenticated;
grant execute on function public.mhq_admin_set_quest_open_for(text, text, boolean, text) to anon, authenticated;


-- ============================================================
--  D3. mhq_admin_set_assignment_for: the old one, per class. Checks
--      THAT class's open column, deactivates only that class's active
--      row, inserts with the class.
-- ============================================================
create or replace function public.mhq_admin_set_assignment_for(p_admin_password text, p_quest_id text, p_due date, p_note text, p_cohort text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_coh text := public._mhq_cohort(p_cohort); v_is_open boolean; v_row public.assignments;
begin
  if not public._mhq_admin_ok(p_admin_password) then
    return jsonb_build_object('ok', false, 'error', 'auth');
  end if;

  select case when v_coh = 'gr12' then quests.open_gr12 else quests.is_open end
    into v_is_open from public.quests where quests.quest_id = p_quest_id;
  if v_is_open is null then return jsonb_build_object('ok', false, 'error', 'unknown_quest'); end if;
  if not v_is_open  then return jsonb_build_object('ok', false, 'error', 'quest_closed'); end if;

  update public.assignments set active = false where assignments.active and assignments.cohort = v_coh;

  insert into public.assignments (quest_id, note, due_on, cohort)
  values (p_quest_id, nullif(btrim(coalesce(p_note, '')), ''), p_due, v_coh)
  returning * into v_row;

  return jsonb_build_object('ok', true, 'assignment', jsonb_build_object(
    'questId', v_row.quest_id, 'note', v_row.note,
    'assignedOn', v_row.assigned_on, 'dueOn', v_row.due_on, 'cohort', v_row.cohort));
end; $$;
revoke all on function public.mhq_admin_set_assignment_for(text, text, date, text, text) from public, anon, authenticated;
grant execute on function public.mhq_admin_set_assignment_for(text, text, date, text, text) to anon, authenticated;


-- ============================================================
--  D4. mhq_admin_clear_assignment_for: one class's homework off.
-- ============================================================
create or replace function public.mhq_admin_clear_assignment_for(p_admin_password text, p_cohort text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_coh text := public._mhq_cohort(p_cohort);
begin
  if not public._mhq_admin_ok(p_admin_password) then
    return jsonb_build_object('ok', false, 'error', 'auth');
  end if;
  update public.assignments set active = false where assignments.active and assignments.cohort = v_coh;
  return jsonb_build_object('ok', true);
end; $$;
revoke all on function public.mhq_admin_clear_assignment_for(text, text) from public, anon, authenticated;
grant execute on function public.mhq_admin_clear_assignment_for(text, text) to anon, authenticated;


-- ============================================================
--  D5. mhq_admin_set_announce_for: one class's push note.
-- ============================================================
create or replace function public.mhq_admin_set_announce_for(p_admin_password text, p_title text, p_chapter text, p_cohort text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_coh text := public._mhq_cohort(p_cohort); v_n int;
begin
  if not public._mhq_admin_ok(p_admin_password) then
    return jsonb_build_object('ok', false, 'error', 'auth');
  end if;

  update public.assignments
     set announce_title   = nullif(btrim(coalesce(p_title, '')), ''),
         announce_chapter = nullif(btrim(coalesce(p_chapter, '')), '')
   where assignments.active and assignments.cohort = v_coh;
  get diagnostics v_n = row_count;

  return jsonb_build_object('ok', true, 'updated', v_n > 0);
end; $$;
revoke all on function public.mhq_admin_set_announce_for(text, text, text, text) from public, anon, authenticated;
grant execute on function public.mhq_admin_set_announce_for(text, text, text, text) to anon, authenticated;


-- ============================================================
--  D6. mhq_admin_set_cohort: the "Move to Gr12 / Gr11" button.
--      Touches ONLY students.cohort on the same row, so Blip, diamonds,
--      progress and the Circle Quest link all stay. Row-locked
--      (Circle Quest D9 rule): two quick taps queue instead of racing.
-- ============================================================
create or replace function public.mhq_admin_set_cohort(p_admin_password text, p_student_id uuid, p_cohort text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_coh text := public._mhq_cohort(p_cohort); v_from text;
begin
  if not public._mhq_admin_ok(p_admin_password) then
    return jsonb_build_object('ok', false, 'error', 'auth');
  end if;

  select students.cohort into v_from from public.students where students.id = p_student_id for update;
  if not found then
    return jsonb_build_object('ok', false, 'error', 'no_such_student');
  end if;
  if v_from = v_coh then
    return jsonb_build_object('ok', true, 'moved', false, 'cohort', v_coh);
  end if;

  update public.students set cohort = v_coh where students.id = p_student_id;

  return jsonb_build_object('ok', true, 'moved', true, 'from', v_from, 'cohort', v_coh);
end; $$;
revoke all on function public.mhq_admin_set_cohort(text, uuid, text) from public, anon, authenticated;
grant execute on function public.mhq_admin_set_cohort(text, uuid, text) to anon, authenticated;


-- ============================================================
--  D7. mhq_admin_class_data: the extra per-class data for the admin
--      Gr11 / Gr12 switch, in ONE call (mhq_admin_data is deliberately
--      never re-created). Play-testers are left out of doneCount,
--      struggles and dicePlays.
--      { ok, students:[{id,cohort,tester}], openGr12:{quest_id:bool},
--        assignments:{gr11:obj|null, gr12:obj|null},
--        struggles:[{cohort,concept,count,students}],
--        dicePlays:{gr11:{chapter:n}, gr12:{chapter:n}} }
--      assignment obj = {questId,note,assignedOn,dueOn,doneCount}
-- ============================================================
create or replace function public.mhq_admin_class_data(p_admin_password text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_students jsonb; v_open12 jsonb; v_asg jsonb; v_strug jsonb; v_dice jsonb;
begin
  if not public._mhq_admin_ok(p_admin_password) then
    return jsonb_build_object('ok', false, 'error', 'auth');
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
           'id', s.id, 'cohort', s.cohort, 'tester', s.tester) order by s.display_name), '[]'::jsonb)
    into v_students from public.students s;

  select coalesce(jsonb_object_agg(q.quest_id, q.open_gr12), '{}'::jsonb)
    into v_open12 from public.quests q;

  -- One key per class; JSON null when that class has no active homework.
  select jsonb_build_object(
           'gr11', (select jsonb_build_object(
                      'questId', a.quest_id, 'note', a.note,
                      'assignedOn', a.assigned_on, 'dueOn', a.due_on,
                      'doneCount', (select count(*) from public.box_grants bg
                                      join public.students s on s.id = bg.student_id
                                     where bg.assignment_id = a.id and not s.tester))
                      from public.assignments a
                     where a.active and a.cohort = 'gr11'
                     limit 1),
           'gr12', (select jsonb_build_object(
                      'questId', a.quest_id, 'note', a.note,
                      'assignedOn', a.assigned_on, 'dueOn', a.due_on,
                      'doneCount', (select count(*) from public.box_grants bg
                                      join public.students s on s.id = bg.student_id
                                     where bg.assignment_id = a.id and not s.tester))
                      from public.assignments a
                     where a.active and a.cohort = 'gr12'
                     limit 1))
    into v_asg;

  select coalesce(jsonb_agg(j order by (j->>'count')::int desc), '[]'::jsonb) into v_strug
  from (select jsonb_build_object('cohort', s.cohort, 'concept', g.concept, 'count', sum(g.count),
                                  'students', count(distinct g.student_id)) j
        from public.struggles g
        join public.students s on s.id = g.student_id
        where not s.tester
        group by s.cohort, g.concept) t;

  select jsonb_build_object(
           'gr11', coalesce((select jsonb_object_agg(t.chapter, t.total_plays)
                               from (select dp.chapter, sum(dp.plays) as total_plays
                                       from public.dice_plays dp
                                       join public.students s on s.id = dp.student_id
                                      where not s.tester and s.cohort = 'gr11'
                                      group by dp.chapter) t), '{}'::jsonb),
           'gr12', coalesce((select jsonb_object_agg(t.chapter, t.total_plays)
                               from (select dp.chapter, sum(dp.plays) as total_plays
                                       from public.dice_plays dp
                                       join public.students s on s.id = dp.student_id
                                      where not s.tester and s.cohort = 'gr12'
                                      group by dp.chapter) t), '{}'::jsonb))
    into v_dice;

  return jsonb_build_object('ok', true, 'students', v_students, 'openGr12', v_open12,
    'assignments', v_asg, 'struggles', v_strug, 'dicePlays', v_dice);
end; $$;
revoke all on function public.mhq_admin_class_data(text) from public, anon, authenticated;
grant execute on function public.mhq_admin_class_data(text) to anon, authenticated;

commit;

notify pgrst, 'reload schema';


-- ============================================================
--  PROOF QUERIES (GR12-SETUP-SPEC.md 4e). Read-only. Not part of the
--  migration: copy them out and run them by hand.
--
--  BEFORE (run just before the migration, keep the two md5 answers):
--    select md5(coalesce(json_agg(t)::text,'')) from public.mhq_list_students() t;
--    select md5(jsonb_agg(quest_id order by sort)::text) from public.quests where is_open;
--
--  AFTER (run right after):
--    select md5(coalesce(json_agg(t)::text,'')) from public.mhq_list_students() t;
--    -- expected: the SAME md5 as before
--    select md5(jsonb_agg(quest_id order by sort)::text) from public.quests where is_open;
--    -- expected: the SAME md5 as before
--    select cohort, tester, count(*) from public.students group by 1,2;
--    -- expected: gr11 | false | 19
--    select count(*) filter (where open_gr12) open12, count(*) filter (where is_open) open11 from public.quests;
--    -- expected: 99 | 99
--    select cohort, active, count(*) from public.assignments group by 1,2;
--    -- expected: gr11 rows only (1 active)
--    select indexname, indexdef from pg_indexes
--     where schemaname = 'public' and tablename = 'assignments';
--    -- expected: assignments_one_active_per_cohort present, assignments_one_active_idx gone
--    select p.proname, pg_get_function_identity_arguments(p.oid), p.prosecdef, p.proconfig,
--           has_function_privilege('anon', p.oid, 'execute')
--      from pg_proc p join pg_namespace n on n.oid = p.pronamespace
--     where n.nspname = 'public' and p.proname like '%mhq%' order by 1;
--    -- every mhq_ row: prosecdef true, search_path=public, extensions;
--    -- _mhq_cohort: anon false; the 7 new mhq_ functions: anon true
--
--  Then diff pg_get_functiondef of the 7 changed functions against
--  supabase/_pre-gr12-functions.sql: only the GR12 CLASSES lines differ.
-- ============================================================
