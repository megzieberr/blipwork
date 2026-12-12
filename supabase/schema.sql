-- ============================================================
--  BLIPWORK (formerly Maths Quest) — Supabase schema, security & RPC API
--  ⚠️⚠️  NEVER RUN THIS FILE ON THE LIVE DATABASE.  ⚠️⚠️
--
--  It DROPS students, progress, struggles and blips a few lines below. On live
--  that deletes every learner account, every quest they have passed and every
--  Blip they have dressed — with no undo. This header used to say "safe to
--  re-run", which was true only while the database was empty.
--
--  FRESH PROJECTS ONLY. To change the live database, write a
--  migration-*.sql file and run that instead.
--
--  This is the canonical from-scratch schema: run it once, in order, on a NEW
--  Supabase project. The live project was built this way and then migrated
--  (see migration-blipwork.sql and the migration-* files beside it).
--
--  ⚠️ KEEPING IT HONEST: a schema change goes in TWO places — this file AND a
--  migration. That "AND" was skipped three times (effects slot, Tripo wave 2,
--  neck slot), so this file silently stopped matching live and a rebuild from it
--  would have reproduced the July `bad_equipped` bug. Re-synced 2026-08-07.
--
--  ⚠️ WHAT THIS FILE DOES *NOT* CARRY (known gap, stated rather than hidden):
--  PHASE 3 (2026-07-19) never landed here — the `assignments`, `box_grants`,
--  `loot_table` and `push_subscriptions` tables, `students.boxes_pending`, and
--  the treasure-box / homework RPCs live only in migration-phase3.sql. The room
--  build's milestone-box logic (2026-08-08) sits on top of those, so the parts
--  of it that touch phase-3 objects are only in migration-level-curve-40.sql.
--  Everything in that migration which touches an object THIS file does define —
--  the level curve, the trinket category and rows, the two new `students`
--  columns, `milestone_grants`, and mhq_buy_item's non-cosmetic guard — IS
--  mirrored below.
--  Room build S4 (2026-08-08), REVISED same day as S4b, IS fully mirrored
--  here — the 44 grocery rows, the minLevel in mhq_get_state's foodShop
--  payload, the level gate on mhq_buy_item's food branch, students.tray /
--  students.tray_day, the _mhq_tray helper, and the whole mhq_eat_food
--  function. It touches no phase-3 object, so nothing about it is missing
--  from this file.
--  Room build S5v2 (2026-08-08) — FURNITURE — IS fully mirrored here too:
--  the four new slots in shop_items_slot_cat_check AND in mhq_equip's key
--  list (the known dance — both, or equipping returns bad_equipped), the
--  'furniture' category allowed through mhq_buy_item's non-cosmetic guard,
--  the `furnitureShop` array in mhq_get_state, and all 18 rows. Like S4 it
--  touches no phase-3 object, so nothing about it is missing.
--  ROOM DECOR (2026-08-12) is mirrored here as well: the four extra slots
--  (shelf-left, shelf-right, beanbag, wall) in BOTH shop_items_slot_cat_check
--  and mhq_equip's key list, and all 23 rows. It needed no change to
--  mhq_buy_item or mhq_get_state — the 'furniture' category was already
--  allowed through the buy guard and already drives the furnitureShop
--  payload — so those two functions are untouched by it here too.
--  To rebuild a project from scratch, run in this order:
--      schema.sql  →  migration-phase3.sql  →  migration-level-curve-40.sql
--      →  migration-food-shop.sql  →  migration-furniture-slots.sql
--      →  migration-room-decor.sql
--  (S4's, S5v2's and the decor rows and functions are already in schema.sql,
--   so those last three files are a no-op on a fresh build — run them anyway,
--   so the order matches live.)
--
--  (2026-08-21, CQ-BRIDGE-PLAN.md Part 1: REPLACED self sign-up with a
--   Circle-Quest-style roster picker — see migration-roster-login.sql. This
--   file used to say the opposite, because self sign-up itself had replaced
--   an earlier roster login; the wheel has now turned twice.)
--
--  (2026-08-21, CQ-BRIDGE-PLAN.md Part 3: the XP -> diamonds bridge — see
--   migration-cq-bridge.sql. students.cq_xp_credited (the collect
--   watermark), app_config.cq_rate (seeded 30), mhq_credit_cq and
--   mhq_cq_link (both service_role ONLY — never anon/authenticated, see
--   their grants below), and mhq_get_state's one new field, cqLinked.)
--
--  (2026-08-21, foreman build day session B: MOOD METER + CRAVINGS — see
--   migration-mood-cravings.sql, WRITTEN NOT RUN as of this session.
--   blips.mood / blips.mood_day, the two new helpers _mhq_mood_effective
--   and _mhq_craving, and the `mood`/`craving` fields added to every
--   entry of mhq_get_state's `blips` array. mhq_feed, mhq_eat_food and
--   mhq_care each gained a mood-gain line — no other logic in any of the
--   three changed. Growth stays cookie-only; mood is its own thing.)
--
--  (2026-08-21, foreman build day session C: EXAM FOCUS INFRASTRUCTURE —
--   see migration-exam-focus.sql, WRITTEN NOT RUN as of this session.
--   ONE new table (exam_progress: per student × question, which parts
--   have been opened, completed, completed_at) + TWO new learner RPCs
--   (mhq_exam_state, mhq_exam_open_part) — fully additive, mhq_get_state
--   is deliberately UNTOUCHED (see that migration's header for why).
--   Pays a flat 75 XP + 10 gold once a question's every part has been
--   opened, exactly once ever — no correctness signal anywhere, by
--   design. js/config.js's EXAM_CHAPTERS stays [] and js/exam/index.js's
--   registry stays empty until a real paper-build session seeds content,
--   so none of this is reachable from the client yet either way.)
--
--  (2026-08-23, FUNFUN-PART2-BRIEF.md: the FUN FUNCTIONS MOUNT — see
--   migration-funfun.sql, which WAS APPLIED TO LIVE on 2026-08-23. ONE new
--   table (funfun_progress) + FOUR new RPCs (mhq_funfun_state,
--   mhq_funfun_met, mhq_submit_funfun, mhq_admin_funfun) + two internal
--   helpers. Fully additive: mhq_get_state and mhq_admin_data are
--   deliberately UNTOUCHED — Fun Functions carries its own surface rather
--   than re-creating either of those (that migration's header explains the
--   copy-forward bug behind the rule). ⚠️ THE MIRROR WAS SKIPPED AT SHIP
--   TIME and folded in here on 2026-08-24 — the same "AND" this file's
--   KEEPING IT HONEST note is about, missed a fourth time.)
--
--  AUTH MODEL (roster login, like Circle Quest):
--   • The teacher seeds the roster (mhq_admin_add_student, or bulk insert);
--     learners never create their own account (mhq_signup is gone).
--   • A learner picks their name from mhq_list_students and either sets a
--     password (first login / after a teacher reset — mhq_first_login) or
--     enters it (mhq_login, unchanged, still username + password).
--   • Passwords are stored BCRYPT-HASHED — the teacher never sees them.
--   • Forgot a password? The teacher "resets" it (clears it); the learner's
--     name then shows as "new" again in the picker and they set a fresh
--     one. Their progress is kept.
--
--  SECURITY: every table has RLS on with NO policies, so the publishable
--  key can't touch tables directly. All access goes through SECURITY
--  DEFINER functions that verify the password (or admin password)
--  server-side. The secret/service-role key is never needed.
-- ============================================================

create extension if not exists pgcrypto with schema extensions;

-- fresh start for the account tables (drops the old roster-based ones)
drop table if exists public.blips      cascade;
drop table if exists public.struggles cascade;
drop table if exists public.progress  cascade;
drop table if exists public.students  cascade;

create table public.students (
  id             uuid primary key default gen_random_uuid(),
  username       text unique not null,         -- the login id (lower-cased)
  display_name   text not null,                -- the name they chose to show
  password       text,                         -- BCRYPT HASH; null = reset (set a new one)
  created_at     timestamptz not null default now(),
  last_active_at timestamptz,
  -- Blipwork companion state (2026-07-19). XP = lifetime levelling counter
  -- (never spent); Gold = shop currency (never rank). No daily cap by design:
  -- the app doubles as exam revision, pacing comes from the level curve +
  -- level-gated shop items.
  gold           int not null default 0,
  xp             int not null default 0,
  blip_name      text not null default 'Blip', -- free-form nickname, never shown publicly
  blip_colour    text not null default 'blue', -- SL restyle (2026-07-19): blue is the free starting colour
  owned_items    jsonb not null default '[]'::jsonb, -- array of shop item_ids
  equipped       jsonb not null default '{}'::jsonb, -- slot -> item_id ('' = empty)
  -- Phase 2 (2026-07-19) feeding/care bookkeeping. HEALTH itself is never
  -- stored — it is computed from these + the term toggle (see _mhq_health).
  -- The blip_* / owned_items / equipped columns above are kept but the RPCs
  -- now treat the `blips` table as the source of truth (per-blip state).
  -- S4 (2026-08-08) SPLIT these two apart. They used to be one column, and
  -- then feeding him a bought apple silently ate his free cookie. Her
  -- ruling: it must not. So —
  last_fed_day    date,                           -- last day he ate ANYTHING (the sickness-clock anchor)
  last_cookie_day date,                           -- last day the FREE cookie was claimed (growth)
  care_streak    integer not null default 0,      -- consecutive qualifying care days
  last_care_day  date,                            -- last day soup+medicine were given
  pantry         jsonb not null default '{}'::jsonb, -- consumables: {soup:n, medicine:n} — never expire
  -- Room build S4b (2026-08-08 revision): groceries moved OFF the pantry
  -- onto a same-day tray. Same shape, but day-stamped and lazily wiped —
  -- EXPIRED FOOD IS GONE, NO REFUND. See _mhq_tray below.
  tray           jsonb not null default '{}'::jsonb, -- today's groceries: {apple:n, ...}
  tray_day       date,                              -- the day `tray` was last written
  -- Room build S2 (2026-08-08). Both are household-wide, not per blip.
  -- trinkets        = the junk loot on the Inventory shelf, e.g. ["old-sock"].
  --                   A shelf belongs to the ROOM, so it is not per blip: a
  --                   learner browsing her second blip still sees her shelf.
  -- milestone_boxes = the QUEUE of unopened mystery boxes, as milestone
  --                   levels, e.g. [10, 20]. A plain counter could not say
  --                   how many diamonds each one owes.
  trinkets        jsonb not null default '[]'::jsonb,
  milestone_boxes jsonb not null default '[]'::jsonb,
  -- Roster login (2026-08-21, CQ-BRIDGE-PLAN.md Part 1). cq_name is the
  -- account-mapping link to CIRCLE QUEST's roster (nullable — a learner who
  -- never played CQ simply has no link); hidden keeps a row out of the
  -- mhq_list_students picker without deleting it (the two pre-existing test
  -- rows are hidden by migration-roster-login.sql, never dropped).
  cq_name         text unique,
  hidden          boolean not null default false,
  -- XP -> diamonds bridge (2026-08-21, CQ-BRIDGE-PLAN.md Part 3): how much
  -- of this learner's CQ XP has already been converted to diamonds (gold).
  -- The collect watermark — only ever moves forward. See mhq_credit_cq.
  cq_xp_credited  int not null default 0
);

-- Per-blip companion state (slot 1 = the original, slot 2 = the reward baby).
-- A table (not blip2_* columns) so a third blip needs no migration.
create table public.blips (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid    not null references public.students(id) on delete cascade,
  slot        integer not null check (slot in (1, 2)),
  name        text    not null default 'Blip',
  colour      text    not null default 'blue',    -- SL restyle: blue is the free starting colour
  feed_count  integer not null default 0,         -- cumulative free-cookie feedings (growth)
  owned_items jsonb   not null default '[]'::jsonb,
  equipped    jsonb   not null default '{}'::jsonb,
  -- MOOD METER (2026-08-21, supabase/migration-mood-cravings.sql). `mood` is
  -- the last value WRITTEN (0-5), never the decayed value — decay is
  -- read-time only, via _mhq_mood_effective. `mood_day` is the day it was
  -- last topped up; null means "never fed", which reads as effective 0.
  mood        int     not null default 0,
  mood_day    date,
  created_at  timestamptz not null default now(),
  unique (student_id, slot)
);

create table public.progress (
  id             uuid primary key default gen_random_uuid(),
  student_id     uuid not null references public.students(id) on delete cascade,
  quest_id       text not null,
  best_score     numeric not null default 0,
  attempts       int not null default 0,
  total_xp       int not null default 0,
  passed         boolean not null default false,
  last_played_at timestamptz,
  unique (student_id, quest_id)
);

create table public.struggles (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid not null references public.students(id) on delete cascade,
  concept     text not null,
  count       int not null default 0,
  last_ts     timestamptz not null default now(),
  unique (student_id, concept)
);

create table if not exists public.quests (
  quest_id  text primary key,
  chapter   text not null default 'stats',
  is_open   boolean not null default false,
  sort      int not null default 0
);

create table if not exists public.app_config (key text primary key, value text);

-- Shop catalogue: prices/level gates MUST live server-side (client is tamperable).
-- category 'cosmetic' = accessories (per-blip, slot-gated); 'food' = pharmacy /
-- grocery consumables (soup, medicine) + instant treats; 'trinket' = the junk
-- loot from milestone mystery boxes (2026-08-08) — never sold, never worn, so
-- it gets its own category AND its own slot value and is deliberately absent
-- from mhq_equip's allowed keys; 'furniture' = the isometric room's bed / desk
-- / window / door (2026-08-08, room build S5v2) — sold and equipped exactly
-- like a cosmetic, but on its own category so it stays out of the cosmetic
-- shop payload and out of BOTH treasure-box loot pools.
-- The shop payload filters on category = 'cosmetic', which is what keeps
-- trinkets and furniture out of the shop for free.
create table if not exists public.shop_items (
  item_id   text primary key,
  slot      text    not null,
  price     integer not null check (price >= 0),
  min_level integer not null default 1,
  active    boolean not null default true,
  sort      integer not null default 0,
  category  text    not null default 'cosmetic',
  constraint shop_items_slot_cat_check check (
       (category = 'cosmetic'  and slot in ('hat','ears','glasses','wings','arms','back','effects','neck'))
    or (category = 'food'      and slot = 'food')
    or (category = 'trinket'   and slot = 'trinket')
    or (category = 'furniture' and slot in ('bed','desk','window','door',
                                            'shelf-left','shelf-right','beanbag','wall')))
);

-- Room build S2 (2026-08-08): one grant per (student, milestone), ever. The
-- primary key IS the dedupe, exactly like phase 3's box_grants — a replay at
-- the same level finds the row already there and awards nothing.
-- Deliberately NOT cleared by mhq_admin_reset_progress: a reset drops XP so the
-- gates re-lock, but a prize already won is never confiscated (2026-07-19 reset
-- ruling), and re-climbing must not re-farm boxes.
create table if not exists public.milestone_grants (
  student_id uuid    not null references public.students(id) on delete cascade,
  milestone  integer not null,
  granted_at timestamptz not null default now(),
  primary key (student_id, milestone)
);

-- DICE-PLAN.md (session 0b, 2026-08-21) — generative practice rounds.
-- ⚠️ WRITTEN, NOT RUN on live (see supabase/migration-dice.sql's header for
-- the full design note; this is the from-scratch mirror only). met_kinds
-- is the coverage-first-dealing memory (js/dice.js's dealRound() reads it
-- back through mhq_get_state's `dice` field); save is the in-progress
-- round's resume checkpoint, null when none.
create table if not exists public.dice_plays (
  student_id  uuid not null references public.students(id) on delete cascade,
  chapter     text not null,
  plays       integer not null default 0,
  met_kinds   jsonb not null default '[]'::jsonb,
  save        jsonb,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  primary key (student_id, chapter)
);
create index if not exists dice_plays_student_idx on public.dice_plays (student_id);

-- EXAM-FOCUS-PLAN.md (session 0, 2026-08-21) — the exam focus tab's ONLY
-- server-side state: per student × question, which part ids have been
-- revealed, whether the question is complete, and when. No correctness
-- signal anywhere — the app never marks, see migration-exam-focus.sql's
-- header for the full design note. ⚠️ WRITTEN, NOT RUN on live; this is
-- the from-scratch mirror only.
create table if not exists public.exam_progress (
  student_id    uuid not null references public.students(id) on delete cascade,
  question_id   text not null,
  parts_opened  jsonb not null default '[]'::jsonb,
  completed     boolean not null default false,
  completed_at  timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  primary key (student_id, question_id)
);
create index if not exists exam_progress_student_idx on public.exam_progress (student_id);

-- ---------- lock everything down ----------
alter table public.students   enable row level security;
alter table public.blips      enable row level security;
alter table public.quests     enable row level security;
alter table public.progress   enable row level security;
alter table public.struggles  enable row level security;
alter table public.app_config enable row level security;
alter table public.shop_items enable row level security;
alter table public.milestone_grants enable row level security;
alter table public.dice_plays enable row level security;
alter table public.exam_progress enable row level security;
revoke all on public.students, public.blips, public.quests, public.progress, public.struggles, public.app_config, public.shop_items, public.milestone_grants, public.dice_plays, public.exam_progress from anon, authenticated;

-- drop old-version functions first. Some are recreated below with renamed
-- parameters (p_name -> p_username), which create-or-replace cannot do.
drop function if exists public.mhq_list_students();
drop function if exists public.mhq_first_login(text, text);
drop function if exists public.mhq_admin_add_student(text, text);
drop function if exists public._mhq_auth(text, text);
drop function if exists public.mhq_login(text, text);
drop function if exists public.mhq_get_state(text, text);
drop function if exists public.mhq_submit_quest(text, text, text, numeric, int, int, int);
drop function if exists public.mhq_log_struggle(text, text, text);
-- Phase 2 renamed/re-typed signatures (buy/equip gained a p_slot arg):
drop function if exists public.mhq_buy_item(text, text, text);
drop function if exists public.mhq_equip(text, text, jsonb, text, text);

-- ============================================================
--  HELPERS
-- ============================================================
create or replace function public._mhq_auth(p_username text, p_password text)
returns uuid language sql stable security definer set search_path = public, extensions as $$
  select id from public.students
  where username = lower(p_username) and password is not null and password = crypt(p_password, password);
$$;

create or replace function public._mhq_admin_ok(p_admin_password text)
returns boolean language sql stable security definer set search_path = public, extensions as $$
  select coalesce((select value = crypt(p_admin_password, value) from public.app_config where key = 'admin_password'), false);
$$;

-- Level formula (single source of truth, mirrored in client JS):
--   cost(L) = round(300 * 1.5^(L-1) / 10) * 10   XP to go from level L to L+1
-- bar resets each level; cap 20. Sized for real quest payouts (110-260 XP each):
-- all 79 quests ≈ level 9, heavy revision lands 10-12.
-- Level curve, cap 40 (room build S2, 2026-08-08 — replaces the old
-- 300 * 1.5^(L-1) cap-20 curve, which needed ~120 rounds to reach level 10).
-- cost(L) = XP to go from level L to L+1; the bar resets each level.
-- Anchors: L10 = 3,960 XP · L20 = 14,060 · L30 = 30,160 · L40 = 52,260.
-- Mirrored ONLY in js/companion/level.js. Mirrored in SQL by
-- supabase/migration-level-curve-40.sql.
create or replace function public._mhq_level(p_xp integer) returns jsonb
language plpgsql immutable
set search_path = ''
as $$
declare lvl int := 1; cost int; rem int := greatest(coalesce(p_xp, 0), 0);
begin
  loop
    cost := 200 + 60 * (lvl - 1);
    exit when rem < cost or lvl >= 40;
    rem := rem - cost; lvl := lvl + 1;
  end loop;
  return jsonb_build_object('level', lvl, 'intoLevel', rem,
    'nextCost', case when lvl >= 40 then null else to_jsonb(cost) end);
end; $$;

-- DICE-PLAN.md (session 0b, 2026-08-21): mirrors js/config.js's XP economy
-- (perCorrect 10 · firstTryBonus 5 · streakCap 3) over a stored true/false
-- array — see supabase/migration-dice.sql's header for why this exists
-- (payment is recomputed here, never trusted from the client).
create or replace function public._mhq_dice_xp(p_answered jsonb)
returns integer language plpgsql immutable set search_path = '' as $$
declare v_streak int := 0; v_xp int := 0; v_i int; v_n int; v_ok boolean;
begin
  if p_answered is null or jsonb_typeof(p_answered) <> 'array' then return 0; end if;
  v_n := jsonb_array_length(p_answered);
  for v_i in 0 .. v_n - 1 loop
    v_ok := (p_answered->>v_i)::boolean;
    if v_ok then
      v_streak := v_streak + 1;
      v_xp := v_xp + 10 * least(v_streak, 3) + 5;     -- perCorrect * min(streak,cap) + firstTryBonus
    else
      v_streak := 0;
    end if;
  end loop;
  return v_xp;
end; $$;

-- ---------- Phase 2 (feeding / growth / sickness) helpers ----------
-- Ensure a slot-1 blip exists (lazy backfill for any pre-blips-table student).
create or replace function public._mhq_ensure_blip(p_sid uuid)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  insert into public.blips (student_id, slot, name, colour, owned_items, equipped)
  select s.id, 1, s.blip_name, s.blip_colour, s.owned_items, s.equipped
    from public.students s where s.id = p_sid
  on conflict (student_id, slot) do nothing;
end; $$;

-- Growth stage 0..3 from cumulative feedings (thresholds 10/25/45).
create or replace function public._mhq_growth(p_feed integer)
returns integer language sql immutable set search_path = '' as $$
  select case when coalesce(p_feed,0) >= 45 then 3
              when coalesce(p_feed,0) >= 25 then 2
              when coalesce(p_feed,0) >= 10 then 1
              else 0 end;
$$;

-- MOOD METER (2026-08-21, migration-mood-cravings.sql): the decay formula,
-- read-time only — mood is never stored decayed. Pure math, no table
-- access; `stable` not `immutable` because it reads current_date.
create or replace function public._mhq_mood_effective(p_mood int, p_mood_day date)
returns int language sql stable set search_path = '' as $$
  select case when p_mood_day is null then 0
              else greatest(0, coalesce(p_mood, 0) - 2 * greatest(0, current_date - p_mood_day))
         end;
$$;

-- MOOD METER + CRAVINGS: the day's ONE deterministic craved food for one
-- blip. Called from mhq_get_state (read) and mhq_eat_food (award) — ONE
-- place the computation lives, so it cannot drift or be spoofed
-- client-side. Excludes soup/medicine (care items) AND treat (a pure gold
-- sink mhq_eat_food already refuses as not_edible — if craving ever picked
-- it the +2 bonus could never be earned).
create or replace function public._mhq_craving(p_blip_id uuid, p_level int)
returns text language sql stable security definer set search_path = public, extensions as $$
  select item_id from (
    select item_id,
           row_number() over (order by item_id) - 1 as rn,
           count(*) over () as cnt
      from public.shop_items
     where active and category = 'food' and min_level <= coalesce(p_level, 1)
       and item_id not in ('soup', 'medicine', 'treat')
  ) t
  where cnt > 0 and rn = abs(hashtext(p_blip_id::text || ':' || current_date::text)) % cnt;
$$;

-- Foreman review fix (2026-08-21): helpers are internal — callable only
-- from inside the security-definer RPCs, never as PostgREST endpoints
-- (the _mhq_roll_loot / mhq_credit_cq precedent). Without this, function
-- EXECUTE defaults to PUBLIC and anon could probe _mhq_craving directly.
revoke execute on function public._mhq_mood_effective(int, date) from public, anon, authenticated;
revoke execute on function public._mhq_craving(uuid, int) from public, anon, authenticated;

-- Room build S4b (2026-08-08): today's tray, lazily expired. Returns the
-- stored tray unchanged if it was written today, else an empty one — a
-- stale tray is never restored (no refund). See supabase/migration-food-
-- shop.sql §1c for the full reasoning.
create or replace function public._mhq_tray(p_tray jsonb, p_tray_day date)
returns jsonb language sql stable security definer set search_path = public, extensions as $$
  select case when p_tray_day is null or p_tray_day < current_date
              then '{}'::jsonb else coalesce(p_tray, '{}'::jsonb) end;
$$;

-- Is TODAY a qualifying day? (weekday Mon–Fri AND the term toggle is ON)
create or replace function public._mhq_is_qual_day()
returns boolean language plpgsql stable security definer set search_path = public, extensions as $$
declare running boolean;
begin
  select (value = 'true') into running from public.app_config where key = 'term_running';
  return coalesce(running, false) and extract(isodow from current_date) < 6;
end; $$;

-- Household health, COMPUTED (never stored/trusted). window_start =
-- GREATEST(last_fed_day, term_on_since); days_unfed = qualifying (weekday) days
-- in (window_start, today]. Term OFF -> nothing qualifies -> 0 (the pause rule).
-- Stages: 0 healthy 0–2 · 1 tired 3–4 · 2 bedridden 5–6 · 3 critical 7+.
create or replace function public._mhq_health(p_last_fed date, p_care_streak integer)
returns jsonb language plpgsql stable security definer set search_path = public, extensions as $$
declare running boolean; on_since date; wstart date; du int; stg int; rec boolean;
begin
  select (value = 'true') into running from public.app_config where key = 'term_running';
  running := coalesce(running, false);
  select value::date into on_since from public.app_config where key = 'term_on_since';

  if not running or on_since is null then
    du := 0;
  else
    wstart := greatest(coalesce(p_last_fed, on_since), on_since);
    select count(*) into du
      from generate_series((wstart + 1)::timestamp, current_date::timestamp, interval '1 day') g(d)
     where extract(isodow from g.d) < 6;
  end if;

  stg := case when du >= 7 then 3 when du >= 5 then 2 when du >= 3 then 1 else 0 end;
  rec := (coalesce(p_care_streak, 0) >= 1 and stg >= 2);

  return jsonb_build_object(
    'stage', stg, 'daysUnfed', du, 'recovering', rec,
    'careStreak', coalesce(p_care_streak, 0),
    'locks', jsonb_build_object('dress', stg >= 2, 'shop', stg >= 3, 'gallery', stg >= 3));
end; $$;

-- ============================================================
--  LEARNER RPC
-- ============================================================

-- ---------- Roster login (2026-08-21, CQ-BRIDGE-PLAN.md Part 1) ----------
-- Self sign-up (mhq_signup) is retired — see migration-roster-login.sql for
-- the drop and the reasoning. Learners now pick their name from a roster
-- seeded by the teacher; mhq_list_students is the picker's payload.
--
-- ⚠️ Returns `username`, not just display_name + has_password (unlike Circle
-- Quest's cgg_list_students). Every other mhq_* RPC still authenticates via
-- _mhq_auth(p_username, p_password) — that is deliberately unchanged — so
-- the picker needs the username to reach them after a name is picked.
-- Usernames are not secret in this app's model regardless: mhq_gallery
-- already shows every logged-in student's username to every classmate.
create or replace function public.mhq_list_students()
returns table (username text, display_name text, has_password boolean)
language sql stable security definer set search_path = public, extensions as $$
  select username, display_name, (password is not null)
  from public.students
  where hidden = false
  order by display_name;
$$;

-- Mirrors Circle Quest's cgg_first_login. Only ever sets a password that is
-- currently NULL — which is also the after-admin-reset state (a reset
-- clears the password, so the learner looks "new" again here and sets a
-- fresh one). Matches a NON-HIDDEN row only, so a hidden test account can't
-- be re-claimed through the picker.
create or replace function public.mhq_first_login(p_name text, p_password text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare s public.students;
begin
  if length(coalesce(p_password,'')) < 4 then return jsonb_build_object('ok', false, 'error', 'too_short'); end if;
  select * into s from public.students where display_name = p_name and hidden = false;
  if not found then return jsonb_build_object('ok', false, 'error', 'no_such_user'); end if;
  if s.password is not null then return jsonb_build_object('ok', false, 'error', 'already_set'); end if;
  update public.students set password = crypt(p_password, gen_salt('bf')), last_active_at = now() where id = s.id;
  return jsonb_build_object('ok', true, 'username', s.username);
end; $$;

create or replace function public.mhq_login(p_username text, p_password text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare s public.students;
begin
  select * into s from public.students where username = lower(p_username);
  if not found then return jsonb_build_object('ok', false, 'error', 'no_such_user'); end if;
  if s.password is null then return jsonb_build_object('ok', false, 'needsReset', true); end if;
  if s.password <> crypt(p_password, s.password) then return jsonb_build_object('ok', false, 'error', 'wrong_password'); end if;
  update public.students set last_active_at = now() where id = s.id;
  return jsonb_build_object('ok', true);
end; $$;

-- set a new password after the teacher has reset (cleared) it
create or replace function public.mhq_set_password(p_username text, p_password text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare s public.students;
begin
  if length(coalesce(p_password,'')) < 4 then return jsonb_build_object('ok', false, 'error', 'too_short'); end if;
  select * into s from public.students where username = lower(p_username);
  if not found then return jsonb_build_object('ok', false, 'error', 'no_such_user'); end if;
  if s.password is not null then return jsonb_build_object('ok', false, 'error', 'already_set'); end if;
  update public.students set password = crypt(p_password, gen_salt('bf')), last_active_at = now() where id = s.id;
  return jsonb_build_object('ok', true);
end; $$;

create or replace function public.mhq_get_state(p_username text, p_password text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare sid uuid; prog jsonb; total int; open_q jsonb; st record; shop jsonb; food jsonb; furn jsonb;
        blips_j jsonb; blip1 jsonb; health jsonb; stg int; is_qual boolean;
        can_feed boolean; can_care boolean; dice_j jsonb; lvl int;
        asg record; assignment_j jsonb := null; hw_done boolean; mystery int;
        prev_active timestamptz; prev_fed date; prev_streak int;
        welcome_back boolean := false;
begin
  sid := public._mhq_auth(p_username, p_password);
  if sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;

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
  select coalesce(jsonb_agg(quest_id order by sort), '[]'::jsonb) into open_q from public.quests where is_open;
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
  select * into asg from public.assignments where assignments.active limit 1;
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
    -- S2: `pending` is the TOTAL (homework + milestone); `mystery` titles the modal.
    'boxes', jsonb_build_object(
       'pending', coalesce(st.boxes_pending, 0) + mystery,
       'mystery', mystery),
    'trinkets', coalesce(st.trinkets, '[]'::jsonb));
end; $$;

-- ---------- XP -> diamonds bridge (2026-08-21, CQ-BRIDGE-PLAN.md Part 3) ----------
-- Both of the following are SECURITY DEFINER and service_role ONLY (see
-- their grants) — neither is ever callable from the browser's
-- anon/publishable key. The edge function supabase/functions/collect-cq
-- is their only caller. See migration-cq-bridge.sql for the full design
-- note (watermark delta-pay, row-locked, remainder banked never lost).

-- Mints diamonds. Row-locked (FOR UPDATE) — the double-submit rule applies
-- server-side too, so a retried/duplicate call can never pay twice for the
-- same CQ XP. p_cq_total lower than the watermark (can't normally happen)
-- pays nothing and moves nothing, rather than erroring.
create or replace function public.mhq_credit_cq(p_student_id uuid, p_cq_total int)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare st record; rate int; delta int; diamonds int; new_gold int; new_credited int;
begin
  select id, gold, cq_xp_credited into st from public.students where id = p_student_id for update;
  if not found then return jsonb_build_object('ok', false, 'error', 'no_such_student'); end if;

  rate := greatest(1, coalesce((select value::int from public.app_config where key = 'cq_rate'), 30));
  -- p_cq_total lower than the watermark (can't normally happen — CQ totals
  -- only grow) pays nothing and moves nothing, rather than erroring.
  delta := greatest(0, coalesce(p_cq_total, 0) - coalesce(st.cq_xp_credited, 0));
  diamonds := delta / rate;   -- integer division = floor for non-negatives

  if diamonds > 0 then
    update public.students
       set gold = gold + diamonds,
           cq_xp_credited = cq_xp_credited + diamonds * rate
     where id = p_student_id
     returning gold, cq_xp_credited into new_gold, new_credited;
  else
    -- nothing to pay: report the row exactly as it stands, watermark untouched
    new_gold := st.gold;
    new_credited := st.cq_xp_credited;
  end if;

  return jsonb_build_object('ok', true, 'paid', diamonds, 'gold', new_gold);
end; $$;

revoke execute on function public.mhq_credit_cq(uuid, int) from public, anon, authenticated;
grant execute on function public.mhq_credit_cq(uuid, int) to service_role;

-- The edge function's internal "who is this, and are they linked" read.
-- The learner's password reaches this only through the edge function
-- (called over HTTPS with the publishable key) — never directly as an RPC.
create or replace function public.mhq_cq_link(p_username text, p_password text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare sid uuid; s record;
begin
  sid := public._mhq_auth(p_username, p_password);
  if sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  select cq_name, cq_xp_credited into s from public.students where id = sid;
  return jsonb_build_object('ok', true, 'student_id', sid, 'cq_name', s.cq_name, 'cq_xp_credited', s.cq_xp_credited);
end; $$;

revoke execute on function public.mhq_cq_link(text, text) from public, anon, authenticated;
grant execute on function public.mhq_cq_link(text, text) to service_role;

-- ---------- Phase 2: feed / care / second blip ----------
create or replace function public.mhq_feed(p_username text, p_password text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare sid uuid; st record; stg int; blips_j jsonb; lvl int;
begin
  sid := public._mhq_auth(p_username, p_password);
  if sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  perform public._mhq_ensure_blip(sid);
  select last_fed_day, last_cookie_day, care_streak, xp into st from public.students where id = sid for update;
  stg := (public._mhq_health(st.last_fed_day, st.care_streak)->>'stage')::int;
  if stg >= 2 then return jsonb_build_object('ok', false, 'error', 'REFUSES_FOOD'); end if;
  -- S4: guarded by the cookie's OWN stamp. A bought apple sets last_fed_day
  -- (it resets the sickness clock) but must never consume the free cookie.
  if st.last_cookie_day is not null and st.last_cookie_day >= current_date then
    return jsonb_build_object('ok', false, 'error', 'already_fed');
  end if;
  -- the cookie is still the ONLY thing that grows a blip, so growth can
  -- never be bought (phase-2 ruling, unchanged by the food shop).
  -- MOOD (2026-08-21): the cookie is also worth +1 mood (MOOD.cookieGain),
  -- same household-wide update as feed_count — this RPC has never taken a
  -- blip-slot parameter.
  update public.blips
     set feed_count = feed_count + 1,
         mood = least(5, public._mhq_mood_effective(mood, mood_day) + 1),
         mood_day = current_date
   where student_id = sid;  -- household
  update public.students set last_cookie_day = current_date, last_fed_day = current_date,
                             last_active_at = now() where id = sid;
  lvl := (public._mhq_level(st.xp)->>'level')::int;
  select coalesce(jsonb_agg(jsonb_build_object(
            'slot', slot, 'name', name, 'colour', colour, 'feedCount', feed_count,
            'growthStage', public._mhq_growth(feed_count),
            'mood', public._mhq_mood_effective(mood, mood_day),
            'craving', public._mhq_craving(id, lvl)) order by slot), '[]'::jsonb)
    into blips_j from public.blips where student_id = sid;
  return jsonb_build_object('ok', true, 'blips', blips_j,
    'health', public._mhq_health(current_date, st.care_streak), 'canFeedToday', false);
end; $$;

-- ---------- Room build S4 (2026-08-08, revised S4b): eat a grocery ----------
-- Consumes one food from TODAY'S TRAY. The client plays the eating moment;
-- the server decides whether it happened, because the tray is server
-- state. Shape follows mhq_feed / mhq_care exactly.
--
-- NOT EDIBLE: soup and medicine (mhq_care consumes those as a PAIR to make
-- one care day — eating the soup on its own would break the streak, and
-- they live in the pantry, not the tray) and 'treat' (a gold sink that
-- never lands anywhere).
--
-- A STALE TRAY READS AS EMPTY (via _mhq_tray) — yesterday's uneaten
-- groceries report `none_left`, exactly like never having bought them.
--
-- WHAT EATING DOES AND DOES NOT DO (her ruling, 2026-08-08):
--   DOES     — consume the food and reset the SICKNESS CLOCK (last_fed_day).
--              It is real food; a learner who feeds him a steak must not
--              still find him starving.
--   DOES NOT — touch the free cookie (that lives on its own stamp,
--              last_cookie_day) and does NOT grow him. Growth stays
--              cookie-only, so growth can never be bought.
-- See supabase/migration-food-shop.sql §1b/§1c for why the columns split.
create or replace function public.mhq_eat_food(p_username text, p_password text, p_item text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_sid uuid; v_st record; v_itm record; v_stg int;
        v_tray jsonb; v_cnt int; v_blips jsonb; v_can_feed boolean;
        v_lvl int; v_craved boolean; v_gain int;
begin
  v_sid := public._mhq_auth(p_username, p_password);
  if v_sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  perform public._mhq_ensure_blip(v_sid);

  select * into v_itm from public.shop_items
   where shop_items.item_id = p_item and shop_items.active and shop_items.category = 'food';
  if not found then return jsonb_build_object('ok', false, 'error', 'no_item'); end if;
  if p_item in ('soup', 'medicine', 'treat') then
    return jsonb_build_object('ok', false, 'error', 'not_edible');
  end if;

  select students.tray, students.tray_day, students.last_fed_day, students.last_cookie_day,
         students.care_streak, students.xp
    into v_st from public.students where students.id = v_sid for update;

  v_stg := (public._mhq_health(v_st.last_fed_day, v_st.care_streak)->>'stage')::int;
  if v_stg >= 2 then return jsonb_build_object('ok', false, 'error', 'REFUSES_FOOD'); end if;

  v_tray := public._mhq_tray(v_st.tray, v_st.tray_day);
  v_cnt := coalesce((v_tray->>p_item)::int, 0);
  if v_cnt < 1 then return jsonb_build_object('ok', false, 'error', 'none_left'); end if;
  if v_cnt - 1 <= 0 then
    v_tray := v_tray - p_item;                     -- `jsonb - text` drops the key
  else
    v_tray := jsonb_set(v_tray, array[p_item], to_jsonb(v_cnt - 1), true);
  end if;

  -- last_fed_day resets the clock; the cookie stamp and feed_count
  -- (growth) stay untouched.
  update public.students
     set tray = v_tray, tray_day = current_date, last_fed_day = current_date, last_active_at = now()
   where students.id = v_sid;

  -- MOOD + CRAVINGS (2026-08-21): any bought food is +1 mood (MOOD.foodGain),
  -- the day's CRAVED food is +2 (MOOD.cravingGain) instead. Household-wide,
  -- same shape as mhq_feed — this RPC has never taken a blip-slot parameter.
  -- Cravings are genuinely per-BLIP; eating the craved item for EITHER
  -- blip counts as a hit for the whole household feed (judgement call —
  -- see migration-mood-cravings.sql's header note c).
  v_lvl := (public._mhq_level(v_st.xp)->>'level')::int;
  select exists (
    select 1 from public.blips where blips.student_id = v_sid
      and public._mhq_craving(blips.id, v_lvl) = p_item
  ) into v_craved;
  v_gain := case when v_craved then 2 else 1 end;

  update public.blips
     set mood = least(5, public._mhq_mood_effective(mood, mood_day) + v_gain),
         mood_day = current_date
   where blips.student_id = v_sid;

  select coalesce(jsonb_agg(jsonb_build_object(
            'slot', blips.slot, 'name', blips.name, 'colour', blips.colour,
            'feedCount', blips.feed_count,
            'growthStage', public._mhq_growth(blips.feed_count),
            'owned', blips.owned_items, 'equipped', blips.equipped,
            'mood', public._mhq_mood_effective(blips.mood, blips.mood_day),
            'craving', public._mhq_craving(blips.id, v_lvl)) order by blips.slot), '[]'::jsonb)
    into v_blips from public.blips where blips.student_id = v_sid;

  v_can_feed := (v_st.last_cookie_day is null or v_st.last_cookie_day < current_date);

  return jsonb_build_object('ok', true, 'item', p_item, 'tray', v_tray, 'blips', v_blips,
    'health', public._mhq_health(current_date, v_st.care_streak),
    -- the cookie survives a grocery feeding — that is the whole point
    'canFeedToday', v_can_feed,
    -- MOOD + CRAVINGS: lets the client show +1 vs +2 and play the excited
    -- moment on a craving hit without re-deriving hashtext client-side.
    'moodGain', v_gain, 'craved', v_craved);
end; $$;

create or replace function public.mhq_care(p_username text, p_password text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare sid uuid; st record; health jsonb; stg int; on_since date;
        skipped int; new_streak int; healed boolean := false; pan jsonb;
        n_soup int; n_med int; new_last_fed date; new_care date;
begin
  sid := public._mhq_auth(p_username, p_password);
  if sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  select last_fed_day, care_streak, last_care_day, pantry into st
    from public.students where id = sid for update;

  health := public._mhq_health(st.last_fed_day, st.care_streak);
  stg := (health->>'stage')::int;
  if stg < 2 then return jsonb_build_object('ok', false, 'error', 'not_sick'); end if;
  if not public._mhq_is_qual_day() then return jsonb_build_object('ok', false, 'error', 'not_care_day'); end if;
  if st.last_care_day is not null and st.last_care_day >= current_date then
    return jsonb_build_object('ok', false, 'error', 'already_cared');
  end if;

  -- both supplies must be owned (bought from the pharmacy first)
  pan   := coalesce(st.pantry, '{}'::jsonb);
  n_soup := coalesce((pan->>'soup')::int, 0);
  n_med  := coalesce((pan->>'medicine')::int, 0);
  if n_soup < 1 or n_med < 1 then
    return jsonb_build_object('ok', false, 'error', 'need_supplies',
      'needSoup', (n_soup < 1), 'needMedicine', (n_med < 1));
  end if;

  -- consume one of each
  pan := jsonb_set(pan, '{soup}',     to_jsonb(n_soup - 1), true);
  pan := jsonb_set(pan, '{medicine}', to_jsonb(n_med  - 1), true);

  -- streak: consecutive qualifying care days. A skipped qualifying day resets it;
  -- weekends & term-off days never break it (bounded below by term_on_since).
  select value::date into on_since from public.app_config where key = 'term_on_since';
  if st.last_care_day is null then
    new_streak := 1;
  else
    select count(*) into skipped
      from generate_series((greatest(st.last_care_day, coalesce(on_since, st.last_care_day)) + 1)::timestamp,
                           (current_date - 1)::timestamp, interval '1 day') g(d)
     where extract(isodow from g.d) < 6;
    new_streak := case when skipped = 0 then coalesce(st.care_streak, 0) + 1 else 1 end;
  end if;

  new_care := current_date;
  if new_streak >= 3 then
    -- full heal: back to healthy today, streak cleared, growth untouched
    healed := true;
    new_streak := 0;
    new_last_fed := current_date;
  else
    new_last_fed := st.last_fed_day;
  end if;

  update public.students
     set pantry = pan, care_streak = new_streak, last_care_day = new_care,
         last_fed_day = new_last_fed, last_active_at = now()
   where id = sid;

  -- MOOD (2026-08-21): a genuine care day (every guard above passed, both
  -- supplies actually consumed) is worth +1 mood too — "being cared for
  -- feels good". Household-wide, same shape as mhq_feed/mhq_eat_food.
  -- Nothing else in this function changed.
  update public.blips
     set mood = least(5, public._mhq_mood_effective(mood, mood_day) + 1), mood_day = current_date
   where student_id = sid;

  return jsonb_build_object('ok', true, 'healed', healed,
    'pantry', pan,
    'health', public._mhq_health(new_last_fed, new_streak));
end; $$;

create or replace function public.mhq_claim_second_blip(p_username text, p_password text, p_name text, p_colour text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare sid uuid; lvl int; nm text; col text; blips_j jsonb;
begin
  sid := public._mhq_auth(p_username, p_password);
  if sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  lvl := (public._mhq_level((select students.xp from public.students where students.id = sid))->>'level')::int;
  if lvl < 20 then return jsonb_build_object('ok', false, 'error', 'level_locked', 'minLevel', 20); end if;
  if exists (select 1 from public.blips where blips.student_id = sid and blips.slot = 2) then
    return jsonb_build_object('ok', false, 'error', 'already_claimed');
  end if;
  col := coalesce(p_colour, 'blue');
  if col not in ('blue','cream','pink','mint','sky','lilac','peach','lemon','seafoam','coral','lavender') then
    return jsonb_build_object('ok', false, 'error', 'bad_colour');
  end if;
  nm := left(btrim(coalesce(p_name, '')), 24);
  if nm = '' then return jsonb_build_object('ok', false, 'error', 'bad_name'); end if;
  insert into public.blips (student_id, slot, name, colour, feed_count, owned_items, equipped)
  values (sid, 2, nm, col, 0, '[]'::jsonb, '{}'::jsonb);
  select coalesce(jsonb_agg(jsonb_build_object(
            'slot', blips.slot, 'name', blips.name, 'colour', blips.colour, 'feedCount', blips.feed_count,
            'growthStage', public._mhq_growth(blips.feed_count),
            'owned', blips.owned_items, 'equipped', blips.equipped) order by blips.slot), '[]'::jsonb)
    into blips_j from public.blips where blips.student_id = sid;
  return jsonb_build_object('ok', true, 'blips', blips_j);
end; $$;

-- First completion of a quest = full XP; replays = 25% XP (revision always pays,
-- farming one easy round stays slow). Gold: flat 10 per completed round, every round.
-- AUDIT 2026-09-05 (migration-audit-2026-09-05.sql): p_score is clamped to
-- [0, 1] and the XP cap dropped 1000 -> 500 (the largest honest round on
-- record paid 465). Gold deliberately UNCHANGED — her call that day.
create or replace function public.mhq_submit_quest(
  p_username text, p_password text, p_quest text,
  p_score numeric, p_xp int, p_total int, p_correct int)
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

-- ---------- DICE-PLAN.md (session 0b, 2026-08-21): generative practice
-- rounds. See supabase/migration-dice.sql's header for the full design
-- note (⚠️ WRITTEN, NOT RUN there either — from-scratch mirror only). ----------
create or replace function public.mhq_dice_save(p_username text, p_password text, p_chapter text, p_save jsonb)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_sid uuid;
begin
  v_sid := public._mhq_auth(p_username, p_password);
  if v_sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;

  insert into public.dice_plays (student_id, chapter, save, updated_at)
  values (v_sid, p_chapter, p_save, now())
  on conflict (student_id, chapter) do update
    set save = excluded.save, updated_at = now();

  return jsonb_build_object('ok', true);
end; $$;

-- Takes NO xp/amount from the client (DICE-PLAN "never names an amount") —
-- recomputes it from the save's own answeredCorrect[] via _mhq_dice_xp.
-- Row-locked; refuses a missing or incomplete round rather than paying it.
create or replace function public.mhq_submit_dice(p_username text, p_password text, p_chapter text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_sid uuid; v_row record; v_save jsonb; v_skill_ids jsonb; v_kinds jsonb; v_answered jsonb;
        v_n int; v_answered_n int; v_xp_gain int; v_gold_gain int := 10;
        v_old_xp int; v_new_xp int; v_new_gold int; v_old_lvl int; v_new_lvl int;
        v_met jsonb; v_correct int; v_plays int;
begin
  v_sid := public._mhq_auth(p_username, p_password);
  if v_sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;

  select * into v_row from public.dice_plays
   where student_id = v_sid and chapter = p_chapter for update;
  if not found or v_row.save is null then
    return jsonb_build_object('ok', false, 'error', 'no_active_round');
  end if;

  v_save := v_row.save;
  v_skill_ids := coalesce(v_save->'skillIds', '[]'::jsonb);
  v_answered  := coalesce(v_save->'answeredCorrect', '[]'::jsonb);
  v_n := jsonb_array_length(v_skill_ids);
  v_answered_n := jsonb_array_length(v_answered);
  if v_n = 0 or v_answered_n < v_n then
    return jsonb_build_object('ok', false, 'error', 'round_incomplete');
  end if;

  v_xp_gain := public._mhq_dice_xp(v_answered);
  select count(*) into v_correct from jsonb_array_elements_text(v_answered) t(val) where val = 'true';

  select xp into v_old_xp from public.students where id = v_sid for update;
  update public.students set xp = xp + v_xp_gain, gold = gold + v_gold_gain, last_active_at = now()
   where id = v_sid
   returning xp, gold into v_new_xp, v_new_gold;

  v_kinds := case when jsonb_typeof(v_save->'kinds') = 'array'
                    and jsonb_array_length(v_save->'kinds') = v_n
                  then v_save->'kinds' else v_skill_ids end;
  select coalesce(jsonb_agg(distinct k), '[]'::jsonb) into v_met
    from (
      select val as k from jsonb_array_elements_text(coalesce(v_row.met_kinds, '[]'::jsonb)) t(val)
      union
      select val as k from jsonb_array_elements_text(v_kinds) t(val)
    ) u;

  update public.dice_plays
     set plays = plays + 1, met_kinds = v_met, save = null, updated_at = now()
   where student_id = v_sid and chapter = p_chapter
   returning plays into v_plays;

  v_old_lvl := (public._mhq_level(v_old_xp)->>'level')::int;
  v_new_lvl := (public._mhq_level(v_new_xp)->>'level')::int;

  return jsonb_build_object('ok', true, 'xpAwarded', v_xp_gain, 'goldAwarded', v_gold_gain,
    'correct', v_correct, 'total', v_n,
    'xp', v_new_xp, 'gold', v_new_gold, 'level', v_new_lvl,
    'levelUp', (v_new_lvl > v_old_lvl), 'levelInfo', public._mhq_level(v_new_xp), 'plays', v_plays);
end; $$;

-- Buy: server-authoritative gold/level/ownership checks; row-locked to stop double-spend.
-- category 'cosmetic' = per-blip accessory (on p_slot); 'food' = pharmacy/grocery.
-- soup/medicine -> the pantry (never expire); groceries -> today's TRAY (S4b,
-- expires with no refund, see _mhq_tray); 'treat' = instant gold sink, refused
-- while sick. The pharmacy (soup/medicine) stays open at EVERY sickness stage.
create or replace function public.mhq_buy_item(p_username text, p_password text, p_item text, p_slot integer default 1)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare sid uuid; itm record; st record; lvl int; stg int; v_slot int := coalesce(p_slot, 1);
        pan jsonb; cnt int; v_tray jsonb; owned jsonb; new_gold int;
begin
  sid := public._mhq_auth(p_username, p_password);
  if sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  if v_slot not in (1, 2) then v_slot := 1; end if;
  perform public._mhq_ensure_blip(sid);
  select * into itm from public.shop_items where shop_items.item_id = p_item and shop_items.active;
  if not found then return jsonb_build_object('ok', false, 'error', 'no_item'); end if;
  select students.xp, students.gold, students.pantry, students.tray, students.tray_day,
         students.last_fed_day, students.care_streak
    into st from public.students where students.id = sid for update;
  stg := (public._mhq_health(st.last_fed_day, st.care_streak)->>'stage')::int;
  lvl := (public._mhq_level(st.xp)->>'level')::int;

  if itm.category = 'food' then
    if p_item = 'treat' then
      if stg >= 2 then return jsonb_build_object('ok', false, 'error', 'REFUSES_FOOD'); end if;
      if st.gold < itm.price then return jsonb_build_object('ok', false, 'error', 'gold', 'price', itm.price, 'gold', st.gold); end if;
      update public.students set gold = students.gold - itm.price where students.id = sid returning students.gold into new_gold;
      return jsonb_build_object('ok', true, 'gold', new_gold, 'treat', true);
    elsif p_item in ('soup', 'medicine') then
      -- pharmacy supplies: the PANTRY, exactly as before S4b — never expire.
      if lvl < itm.min_level then return jsonb_build_object('ok', false, 'error', 'locked', 'minLevel', itm.min_level); end if;
      if st.gold < itm.price then return jsonb_build_object('ok', false, 'error', 'gold', 'price', itm.price, 'gold', st.gold); end if;
      pan := coalesce(st.pantry, '{}'::jsonb);
      cnt := coalesce((pan->>p_item)::int, 0) + 1;
      pan := jsonb_set(pan, array[p_item], to_jsonb(cnt), true);
      update public.students set gold = students.gold - itm.price, pantry = pan where students.id = sid returning students.gold into new_gold;
      return jsonb_build_object('ok', true, 'gold', new_gold, 'pantry', pan);
    else
      -- S4b: a grocery lands on TODAY'S TRAY. A stale tray (yesterday's
      -- leftovers) is discarded first via _mhq_tray — no refund, her ruling.
      if lvl < itm.min_level then return jsonb_build_object('ok', false, 'error', 'locked', 'minLevel', itm.min_level); end if;
      if st.gold < itm.price then return jsonb_build_object('ok', false, 'error', 'gold', 'price', itm.price, 'gold', st.gold); end if;
      v_tray := public._mhq_tray(st.tray, st.tray_day);
      v_tray := jsonb_set(v_tray, array[p_item], to_jsonb(coalesce((v_tray->>p_item)::int, 0) + 1), true);
      update public.students set gold = students.gold - itm.price, tray = v_tray, tray_day = current_date
        where students.id = sid returning students.gold into new_gold;
      return jsonb_build_object('ok', true, 'gold', new_gold, 'tray', v_tray);
    end if;
  end if;

  -- Trinkets (and any future non-buyable category) are not purchasable at
  -- all. Without this guard the function falls through to the branch below
  -- for ANY non-food row, so a crafted request could "buy" a price-0
  -- trinket. S5v2 lets FURNITURE through — a bed really is bought, owned
  -- and equipped exactly like a hat — and nothing else.
  if itm.category not in ('cosmetic', 'furniture') then
    return jsonb_build_object('ok', false, 'error', 'no_item');
  end if;

  -- cosmetic accessory or furniture, on the given blip slot
  if stg >= 3 then return jsonb_build_object('ok', false, 'error', 'BLIP_TOO_SICK'); end if;
  select blips.owned_items into owned from public.blips where blips.student_id = sid and blips.slot = v_slot;
  if owned is null then return jsonb_build_object('ok', false, 'error', 'no_blip'); end if;
  if owned ? p_item then return jsonb_build_object('ok', false, 'error', 'owned'); end if;
  if lvl < itm.min_level then return jsonb_build_object('ok', false, 'error', 'locked', 'minLevel', itm.min_level); end if;
  if st.gold < itm.price then return jsonb_build_object('ok', false, 'error', 'gold', 'price', itm.price, 'gold', st.gold); end if;
  update public.blips set owned_items = blips.owned_items || to_jsonb(p_item)
    where blips.student_id = sid and blips.slot = v_slot returning blips.owned_items into owned;
  update public.students set gold = students.gold - itm.price where students.id = sid returning students.gold into new_gold;
  return jsonb_build_object('ok', true, 'gold', new_gold, 'owned', owned, 'slot', v_slot);
end; $$;

-- Equip / recolour / rename — PER BLIP (p_slot). Blocked while sick (stage>=2):
-- he won't get up to be dressed (error BLIP_TOO_SICK). Equipped items must be
-- owned by THAT blip; slots from the known set ('' = unequip); slot-1's first
-- non-BLUE colour needs xp > 0 (SL restyle: blue is the free starting colour,
-- cream is now just a normal selectable colour; the second blip may be any
-- colour at hatch); nickname is free-form (never shown publicly), trimmed,
-- max 24 chars.
--
-- ⚠️ MIRRORED FROM LIVE 2026-09-05 (audit fix day). Body below is
-- pg_get_functiondef output, verbatim. Two annotations that used to live
-- INSIDE this body, kept here so they are not lost:
--   * the equip-slot list and shop_items_slot_cat_check further up this file
--     must agree, or an equipped bed comes back 'bad_equipped' (the July bug);
--   * `wall` is an ordinary equip slot on purpose — only the CLIENT knows it
--     swaps the room's background instead of painting a layer on it.
CREATE OR REPLACE FUNCTION public.mhq_equip(p_username text, p_password text, p_equipped jsonb DEFAULT NULL::jsonb, p_colour text DEFAULT NULL::text, p_blip_name text DEFAULT NULL::text, p_slot integer DEFAULT 1)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'extensions'
AS $function$
declare sid uuid; b record; st record; bad int; nm text; v_slot int := coalesce(p_slot, 1);
begin
  sid := public._mhq_auth(p_username, p_password);
  if sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  if v_slot not in (1, 2) then v_slot := 1; end if;
  perform public._mhq_ensure_blip(sid);
  select students.last_fed_day, students.care_streak, students.xp
    into st from public.students where students.id = sid;
  if (public._mhq_health(st.last_fed_day, st.care_streak)->>'stage')::int >= 2 then
    return jsonb_build_object('ok', false, 'error', 'BLIP_TOO_SICK');
  end if;
  select blips.owned_items into b from public.blips where blips.student_id = sid and blips.slot = v_slot;
  if not found then return jsonb_build_object('ok', false, 'error', 'no_blip'); end if;

  if p_equipped is not null then
    if jsonb_typeof(p_equipped) <> 'object' then return jsonb_build_object('ok', false, 'error', 'bad_equipped'); end if;
    select count(*) into bad from jsonb_each_text(p_equipped) e(k, v)
     where k not in ('hat','ears','glasses','wings','arms','back','effects','neck',
                     'bed','desk','window','door',
                     'shelf-left','shelf-right','beanbag','wall')
        or (coalesce(v, '') <> '' and not b.owned_items ? v);
    if bad > 0 then return jsonb_build_object('ok', false, 'error', 'bad_equipped'); end if;
    update public.blips set equipped = p_equipped where blips.student_id = sid and blips.slot = v_slot;
  end if;

  if p_colour is not null then
    if p_colour not in ('blue','cream','pink','mint','sky','lilac','peach','lemon','seafoam','coral','lavender')
      then return jsonb_build_object('ok', false, 'error', 'bad_colour'); end if;
    if p_colour <> 'blue' and v_slot = 1 and st.xp <= 0
      then return jsonb_build_object('ok', false, 'error', 'colour_locked'); end if;
    update public.blips set colour = p_colour where blips.student_id = sid and blips.slot = v_slot;
  end if;

  if p_blip_name is not null then
    nm := left(btrim(p_blip_name), 24);
    if nm = '' then return jsonb_build_object('ok', false, 'error', 'bad_name'); end if;
    update public.blips set name = nm where blips.student_id = sid and blips.slot = v_slot;
  end if;

  return (select jsonb_build_object('ok', true, 'slot', v_slot, 'blip', jsonb_build_object(
    'name', blips.name, 'colour', blips.colour, 'owned', blips.owned_items, 'equipped', blips.equipped))
    from public.blips where blips.student_id = sid and blips.slot = v_slot);
end; $function$;

-- Showcase gallery: usernames only (never blip nicknames), builds + level, no scores,
-- alphabetical (deliberately NOT ranked — no rank-shaming). Returns ALL of each
-- student's blips. Blocked for the VIEWER while they are critical (stage 3).
create or replace function public.mhq_gallery(p_username text, p_password text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare sid uuid; g jsonb; my_stg int; st record;
begin
  sid := public._mhq_auth(p_username, p_password);
  if sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  perform public._mhq_ensure_blip(sid);
  select last_fed_day, care_streak into st from public.students where id = sid;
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
  ) t;
  return jsonb_build_object('ok', true, 'gallery', g);
end; $$;

create or replace function public.mhq_log_struggle(p_username text, p_password text, p_concept text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare sid uuid;
begin
  sid := public._mhq_auth(p_username, p_password);
  if sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  insert into public.struggles (student_id, concept, count, last_ts) values (sid, p_concept, 1, now())
  on conflict (student_id, concept) do update set count = public.struggles.count + 1, last_ts = now();
  return jsonb_build_object('ok', true);
end; $$;

-- ============================================================
--  ADMIN RPC  (every function checks the admin password)
-- ============================================================
create or replace function public.mhq_admin_login(p_admin_password text)
returns jsonb language sql security definer set search_path = public, extensions as $$
  select jsonb_build_object('ok', public._mhq_admin_ok(p_admin_password));
$$;

-- ⚠️ MIRRORED FROM LIVE 2026-09-05 (audit fix day). The from-scratch copy
-- that used to sit here predated Phase 3 and was missing the `assignment`
-- field admin.js actually reads — the gap its own header warned about. The
-- body below is pg_get_functiondef output from live, verbatim, so this file
-- now rebuilds the real admin payload: rows, quests, struggles, term flags,
-- the live assignment, and the per-chapter dice totals.
CREATE OR REPLACE FUNCTION public.mhq_admin_data(p_admin_password text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'extensions'
AS $function$
declare v_rows jsonb; v_qs jsonb; v_strug jsonb; v_term_on boolean; v_term_since text;
        v_asg record; v_assignment jsonb := null; v_dice jsonb;
begin
  if not public._mhq_admin_ok(p_admin_password) then
    return jsonb_build_object('ok', false, 'error', 'auth');
  end if;

  select coalesce(jsonb_agg(jsonb_build_object(
      'id', s.id, 'name', s.display_name, 'username', s.username,
      'hasPassword', (s.password is not null),       -- never the hash
      'lastActive', s.last_active_at,
      'totalXp', coalesce((select sum(p.total_xp) from public.progress p where p.student_id = s.id), 0),
      'health', public._mhq_health(s.last_fed_day, s.care_streak),
      'growthStage', (select public._mhq_growth(b.feed_count) from public.blips b where b.student_id = s.id and b.slot = 1),
      'blipCount', (select count(*) from public.blips b where b.student_id = s.id),
      'quests', coalesce((select jsonb_object_agg(p.quest_id, jsonb_build_object(
                  'best_score', p.best_score, 'attempts', p.attempts, 'passed', p.passed,
                  'last_played_at', p.last_played_at)) from public.progress p where p.student_id = s.id), '{}'::jsonb)
    ) order by s.display_name), '[]'::jsonb)
  into v_rows from public.students s;

  select coalesce(jsonb_agg(jsonb_build_object('quest_id', quests.quest_id, 'is_open', quests.is_open)
                            order by quests.sort), '[]'::jsonb)
  into v_qs from public.quests;

  select coalesce(jsonb_agg(j order by (j->>'count')::int desc), '[]'::jsonb) into v_strug
  from (select jsonb_build_object('concept', concept, 'count', sum(count),
                                  'students', count(distinct student_id)) j
        from public.struggles group by concept) t;

  select coalesce((app_config.value = 'true'), false) into v_term_on
    from public.app_config where app_config.key = 'term_running';
  select app_config.value into v_term_since
    from public.app_config where app_config.key = 'term_on_since';

  select * into v_asg from public.assignments where assignments.active limit 1;
  if found then
    v_assignment := jsonb_build_object(
      'questId', v_asg.quest_id, 'note', v_asg.note,
      'assignedOn', v_asg.assigned_on, 'dueOn', v_asg.due_on,
      'doneCount', (select count(*) from public.box_grants
                     where box_grants.assignment_id = v_asg.id));
  end if;

  -- DICE-PLAN.md, session 0b: per-CHAPTER total across the whole class.
  select coalesce(jsonb_object_agg(chapter, total_plays), '{}'::jsonb) into v_dice
    from (select chapter, sum(plays) as total_plays from public.dice_plays group by chapter) t;

  return jsonb_build_object('ok', true, 'rows', v_rows, 'quests', v_qs, 'struggles', v_strug,
    'inactiveDays', 7, 'termRunning', coalesce(v_term_on, false), 'termOnSince', v_term_since,
    'assignment', v_assignment, 'dicePlays', v_dice);
end; $function$;

-- Term toggle. Turning ON resets term_on_since = today, which forgives all
-- accrued sickness (the holiday-proof pause + forgiveness mechanism).
create or replace function public.mhq_admin_set_term(p_admin_password text, p_running boolean)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
begin
  if not public._mhq_admin_ok(p_admin_password) then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  insert into public.app_config (key, value) values ('term_running', case when p_running then 'true' else 'false' end)
    on conflict (key) do update set value = excluded.value;
  if p_running then
    insert into public.app_config (key, value) values ('term_on_since', current_date::text)
      on conflict (key) do update set value = excluded.value;
  end if;
  return jsonb_build_object('ok', true, 'termRunning', p_running,
    'termOnSince', (select value from public.app_config where key = 'term_on_since'));
end; $$;

create or replace function public.mhq_admin_set_quest_open(p_admin_password text, p_quest text, p_open boolean)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
begin
  if not public._mhq_admin_ok(p_admin_password) then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  update public.quests set is_open = p_open where quest_id = p_quest;
  return jsonb_build_object('ok', true);
end; $$;

-- reset = clear the password; the learner sets a new one on next login (progress kept)
create or replace function public.mhq_admin_reset_password(p_admin_password text, p_id uuid)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
begin
  if not public._mhq_admin_ok(p_admin_password) then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  update public.students set password = null where id = p_id;
  return jsonb_build_object('ok', true);
end; $$;

-- Mid-year arrival, or any learner added by hand (roster login, 2026-08-21).
-- Same admin-password gate as every other mhq_admin_* function. Inserts a
-- NON-hidden row with a NULL password, so the new name appears in the
-- picker as "new" immediately. p_cq_name is optional — a learner who never
-- played Circle Quest simply has no bridge link.
create or replace function public.mhq_admin_add_student(
  p_admin_password text, p_display_name text, p_username text, p_cq_name text default null)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare uname text := lower(trim(p_username)); new_id uuid;
begin
  if not public._mhq_admin_ok(p_admin_password) then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  if length(uname) < 3 then return jsonb_build_object('ok', false, 'error', 'username_short'); end if;
  if uname !~ '^[a-z0-9_.]+$' then return jsonb_build_object('ok', false, 'error', 'username_chars'); end if;
  if length(coalesce(trim(p_display_name),'')) < 1 then return jsonb_build_object('ok', false, 'error', 'no_name'); end if;
  if exists (select 1 from public.students where username = uname) then
    return jsonb_build_object('ok', false, 'error', 'username_taken');
  end if;
  insert into public.students (username, display_name, cq_name, password)
  values (uname, trim(p_display_name), nullif(trim(coalesce(p_cq_name, '')), ''), null)
  returning id into new_id;
  return jsonb_build_object('ok', true, 'id', new_id, 'username', uname);
end; $$;

create or replace function public.mhq_admin_remove_student(p_admin_password text, p_id uuid)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
begin
  if not public._mhq_admin_ok(p_admin_password) then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  delete from public.students where id = p_id;
  return jsonb_build_object('ok', true);
end; $$;

-- reset scores = wipe progress + struggles + lifetime XP but KEEP the account.
-- The learner keeps gold, owned/equipped items, colour and nickname — resets
-- should never confiscate a kid's blob.
create or replace function public.mhq_admin_reset_progress(p_admin_password text, p_id uuid)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
begin
  if not public._mhq_admin_ok(p_admin_password) then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  delete from public.progress  where student_id = p_id;
  delete from public.struggles where student_id = p_id;
  update public.students set xp = 0 where id = p_id;
  return jsonb_build_object('ok', true);
end; $$;

create or replace function public.mhq_admin_resolve_struggle(p_admin_password text, p_concept text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
begin
  if not public._mhq_admin_ok(p_admin_password) then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  delete from public.struggles where concept = p_concept;
  return jsonb_build_object('ok', true);
end; $$;

-- ============================================================
--  EXAM FOCUS INFRASTRUCTURE (session C, 2026-08-21) — see
--  migration-exam-focus.sql for the full design note, the total_parts
--  judgement call, and why mhq_get_state is deliberately untouched.
--  Body below is that migration's, byte-for-byte.
-- ============================================================
create or replace function public.mhq_exam_state(p_username text, p_password text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_sid uuid; v_progress jsonb;
begin
  v_sid := public._mhq_auth(p_username, p_password);
  if v_sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;

  select coalesce(jsonb_object_agg(question_id, jsonb_build_object(
            'partsOpened', parts_opened, 'completed', completed, 'completedAt', completed_at)), '{}'::jsonb)
    into v_progress from public.exam_progress where student_id = v_sid;

  return jsonb_build_object('ok', true, 'progress', v_progress);
end; $$;

-- ⚠️ MIRRORED FROM LIVE 2026-09-05 (audit fix day). The copy that used to
-- sit here still paid the OLD exam reward (75 XP / 10 gold); live and
-- js/config.js have both said 50 XP / 5 gold since
-- migration-exam-xp-50.sql. Body below is pg_get_functiondef, verbatim.
CREATE OR REPLACE FUNCTION public.mhq_exam_open_part(p_username text, p_password text, p_question_id text, p_part_id text, p_total_parts integer)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'extensions'
AS $function$
declare v_sid uuid; v_row record; v_parts jsonb; v_total int;
        v_now_completed boolean := false;
        v_xp_gain int := 0; v_gold_gain int := 0;
        v_old_xp int; v_new_xp int; v_new_gold int; v_old_lvl int; v_new_lvl int;
begin
  v_sid := public._mhq_auth(p_username, p_password);
  if v_sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  if p_question_id is null or p_question_id = '' or p_part_id is null or p_part_id = '' then
    return jsonb_build_object('ok', false, 'error', 'bad_request');
  end if;
  v_total := greatest(1, least(coalesce(p_total_parts, 1), 40));

  insert into public.exam_progress (student_id, question_id, parts_opened, updated_at)
  values (v_sid, p_question_id, '[]'::jsonb, now())
  on conflict (student_id, question_id) do nothing;

  select * into v_row from public.exam_progress
   where student_id = v_sid and question_id = p_question_id for update;

  if v_row.completed then
    return jsonb_build_object('ok', true, 'partsOpened', v_row.parts_opened,
      'completed', true, 'justCompleted', false, 'xpAwarded', 0, 'goldAwarded', 0);
  end if;

  v_parts := v_row.parts_opened;
  if not (v_parts @> to_jsonb(p_part_id)) then
    v_parts := v_parts || to_jsonb(p_part_id);
  end if;

  v_now_completed := (jsonb_array_length(v_parts) >= v_total);

  if v_now_completed then
    v_xp_gain := 50;    -- EXAM.xpPerQuestion
    v_gold_gain := 5;   -- EXAM.goldPerQuestion
  end if;

  update public.exam_progress
     set parts_opened = v_parts, completed = v_now_completed,
         completed_at = case when v_now_completed then now() else completed_at end,
         updated_at = now()
   where student_id = v_sid and question_id = p_question_id;

  if v_xp_gain > 0 or v_gold_gain > 0 then
    select xp into v_old_xp from public.students where id = v_sid for update;
    update public.students
       set xp = xp + v_xp_gain, gold = gold + v_gold_gain, last_active_at = now()
     where id = v_sid
     returning xp, gold into v_new_xp, v_new_gold;
    v_old_lvl := (public._mhq_level(v_old_xp)->>'level')::int;
    v_new_lvl := (public._mhq_level(v_new_xp)->>'level')::int;
  else
    select xp, gold into v_new_xp, v_new_gold from public.students where id = v_sid;
    v_old_lvl := (public._mhq_level(v_new_xp)->>'level')::int;
    v_new_lvl := v_old_lvl;
    update public.students set last_active_at = now() where id = v_sid;
  end if;

  return jsonb_build_object('ok', true, 'partsOpened', v_parts,
    'completed', v_now_completed, 'justCompleted', v_now_completed,
    'xpAwarded', v_xp_gain, 'goldAwarded', v_gold_gain,
    'xp', v_new_xp, 'gold', v_new_gold, 'level', v_new_lvl,
    'levelUp', (v_new_lvl > v_old_lvl), 'levelInfo', public._mhq_level(v_new_xp));
end; $function$;

-- ============================================================
--  💬 FEEDBACK + 📄 PAPERS  (FEEDBACK-PAPERS-BRIEF.md, 2026-08-24)
--  MIRROR of supabase/migration-feedback-papers.sql. Read that file's
--  header for the reasoning — especially the anonymity rule, which is a
--  promise made to a learner and not a display flag.
--
--  ⚠️ THE BUCKET IS NOT CREATED HERE. `insert into storage.buckets` lives
--  in the migration only: this is the from-scratch PUBLIC schema, and
--  storage is a Supabase-managed schema. On a fresh project, run the
--  migration after this file.
-- ============================================================
create table if not exists public.feedback (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  -- NULL for an anonymous note, and NULL for a note whose author has
  -- since been removed from the roster. Both are the same row shape.
  student_id   uuid references public.students(id) on delete set null,
  display_name text,                       -- snapshot at send time; NULL when anonymous
  context      text,                       -- "play:gt5" / "exam:…" / "hub" — never a person
  body         text not null,              -- capped at 1000 chars by the RPC below
  -- the visible text of the question that was on the screen when the 💬
  -- sheet was opened (migration-feedback-snapshot.sql, 2026-09-03). Every
  -- question in this app is generated fresh, so without this a note saying
  -- "this one is wrong" points at something that no longer exists. Stored
  -- for anonymous notes too: it is CONTENT, not identity, exactly as
  -- `context` is. NULL is ordinary — the hub has no question to snap.
  snapshot     text,                       -- capped at 2000 chars by the RPC below
  read_at      timestamptz,
  -- 📥 INBOX (migration-feedback-inbox.sql, 2026-10-04): her answer to the
  -- note. One outcome per note; a later action replaces the earlier one.
  -- `reply` is ALWAYS NULL on an anonymous row (nobody could read it).
  -- `seen_at` goes back to NULL on every new outcome, so the dot returns.
  status       text not null default 'open',
  reply        text,                       -- capped at 1000 chars by the RPC below
  replied_at   timestamptz,                -- when the current outcome was set
  seen_at      timestamptz,                -- when the learner opened the inbox after it
  constraint feedback_status_check check (status in ('open', 'replied', 'fixed', 'addressed'))
);
create index if not exists feedback_created_idx on public.feedback (created_at desc);

create table if not exists public.papers (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  chapter      text,                       -- topic grouping; NULL/'General' both fine
  storage_path text not null,              -- key inside the PRIVATE `papers` bucket
  size_bytes   bigint,
  sort         int not null default 0,
  created_at   timestamptz not null default now()
);
create index if not exists papers_sort_idx on public.papers (chapter, sort, created_at);

alter table public.feedback enable row level security;
alter table public.papers   enable row level security;
revoke all on public.feedback, public.papers from anon, authenticated;
-- the two edge functions read/write `papers` with the service role
grant select, insert, delete on public.papers to service_role;

-- ⚠️ SIX arguments since migration-feedback-snapshot.sql (2026-09-03).
-- On a live database that already had the five-argument version, adding an
-- argument creates an OVERLOAD rather than a replacement — that migration
-- drops the old signature first. On a FRESH project this file is the only
-- definition, so there is nothing to drop here.
create or replace function public.mhq_send_feedback(p_username text, p_password text,
                                                    p_body text, p_anon boolean,
                                                    p_context text, p_snapshot text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_sid uuid; v_body text; v_ctx text; v_snap text; v_name text; v_anon boolean;
begin
  -- ALWAYS authenticate, anonymous or not: anonymity is about what the row
  -- keeps, never about who may post.
  v_sid := public._mhq_auth(p_username, p_password);
  if v_sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;

  v_body := nullif(btrim(coalesce(p_body, '')), '');
  if v_body is null then return jsonb_build_object('ok', false, 'error', 'empty'); end if;
  v_body := left(v_body, 1000);
  v_ctx := left(nullif(btrim(coalesce(p_context, '')), ''), 120);
  -- the question that was on the screen, capped the same defensive way
  v_snap := left(nullif(btrim(coalesce(p_snapshot, '')), ''), 2000);

  v_anon := coalesce(p_anon, false);
  if not v_anon then
    select display_name into v_name from public.students where id = v_sid;
  end if;

  insert into public.feedback (student_id, display_name, context, body, snapshot)
  values (case when v_anon then null else v_sid end,
          case when v_anon then null else v_name end,
          v_ctx, v_body, v_snap);

  update public.students set last_active_at = now() where id = v_sid;
  return jsonb_build_object('ok', true);
end; $$;

create or replace function public.mhq_admin_feedback(p_admin_password text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_rows jsonb; v_unread int;
begin
  if not public._mhq_admin_ok(p_admin_password) then
    return jsonb_build_object('ok', false, 'error', 'auth');
  end if;

  select coalesce(jsonb_agg(r order by r_created desc), '[]'::jsonb), count(*) filter (where r_read is null)
    into v_rows, v_unread
  from (
    select jsonb_build_object(
             'id', f.id,
             'name', coalesce(f.display_name, 'Anonymous'),
             'anon', (f.display_name is null),
             'context', f.context,
             'snapshot', f.snapshot,
             'body', f.body,
             'createdAt', f.created_at,
             'readAt', f.read_at,
             'status', f.status,
             'reply', f.reply,
             'repliedAt', f.replied_at,
             'seenAt', f.seen_at,
             'canReply', (f.student_id is not null)) as r,
           f.created_at as r_created,
           f.read_at    as r_read
      from public.feedback f
     order by f.created_at desc
     limit 500) t;

  return jsonb_build_object('ok', true, 'rows', v_rows, 'unread', v_unread);
end; $$;

create or replace function public.mhq_admin_feedback_read(p_admin_password text,
                                                          p_id uuid, p_read boolean)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
begin
  if not public._mhq_admin_ok(p_admin_password) then
    return jsonb_build_object('ok', false, 'error', 'auth');
  end if;
  update public.feedback
     set read_at = case when coalesce(p_read, true) then now() else null end
   where id = p_id;
  return jsonb_build_object('ok', true);
end; $$;

-- ============================================================
--  📥 INBOX (INBOX-PLAN.md, 2026-10-04)
--  MIRROR of supabase/migration-feedback-inbox.sql §3, §5, §6. Read that
--  file's header for the reasoning. ⚠️ An anonymous row never gets reply
--  text, and `replied` on it is refused ('anon'): the anonymity promise.
--  mhq_inbox never returns snapshot and never another learner's row.
-- ============================================================
create or replace function public.mhq_admin_feedback_reply(p_admin_password text, p_id uuid,
                                                           p_status text, p_reply text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_found boolean := false; v_sid uuid; v_reply text;
begin
  if not public._mhq_admin_ok(p_admin_password) then
    return jsonb_build_object('ok', false, 'error', 'auth');
  end if;

  if p_status is null or p_status not in ('open', 'replied', 'fixed', 'addressed') then
    return jsonb_build_object('ok', false, 'error', 'status');
  end if;

  select true, f.student_id into v_found, v_sid
    from public.feedback f where f.id = p_id;
  if not coalesce(v_found, false) then
    return jsonb_build_object('ok', false, 'error', 'missing');
  end if;

  if p_status = 'open' then
    update public.feedback
       set status = 'open', reply = null, replied_at = null, seen_at = null
     where id = p_id;
    return jsonb_build_object('ok', true);
  end if;

  v_reply := left(nullif(btrim(coalesce(p_reply, ''), E' \t\r\n'), ''), 1000);

  if p_status = 'replied' then
    if v_sid is null then return jsonb_build_object('ok', false, 'error', 'anon'); end if;
    if v_reply is null then return jsonb_build_object('ok', false, 'error', 'empty'); end if;
  end if;

  -- the anonymity promise: nobody can read text on an anonymous row, so
  -- none is kept there.
  if v_sid is null then v_reply := null; end if;

  update public.feedback
     set status     = p_status,
         reply      = v_reply,
         replied_at = now(),
         seen_at    = null,
         read_at    = coalesce(read_at, now())
   where id = p_id;

  return jsonb_build_object('ok', true);
end; $$;

create or replace function public.mhq_inbox(p_username text, p_password text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_sid uuid; v_rows jsonb; v_unseen int;
begin
  v_sid := public._mhq_auth(p_username, p_password);
  if v_sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;

  select coalesce(jsonb_agg(r order by r_at desc nulls last, r_created desc), '[]'::jsonb),
         count(*) filter (where r_seen is null)
    into v_rows, v_unseen
  from (
    select jsonb_build_object(
             'id', f.id,
             'body', f.body,
             'context', f.context,
             'createdAt', f.created_at,
             'status', f.status,
             'reply', f.reply,
             'repliedAt', f.replied_at,
             'seenAt', f.seen_at) as r,
           f.replied_at as r_at,
           f.created_at as r_created,
           f.seen_at    as r_seen
      from public.feedback f
     where f.student_id = v_sid
       and f.status <> 'open'
     order by f.replied_at desc nulls last, f.created_at desc
     limit 50) t;

  return jsonb_build_object('ok', true, 'unseen', v_unseen, 'rows', v_rows);
end; $$;

create or replace function public.mhq_inbox_seen(p_username text, p_password text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_sid uuid; v_n int;
begin
  v_sid := public._mhq_auth(p_username, p_password);
  if v_sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;

  update public.feedback
     set seen_at = now()
   where student_id = v_sid
     and status <> 'open'
     and seen_at is null;
  get diagnostics v_n = row_count;

  return jsonb_build_object('ok', true, 'seen', v_n);
end; $$;

create or replace function public.mhq_list_papers(p_username text, p_password text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_sid uuid; v_rows jsonb;
begin
  v_sid := public._mhq_auth(p_username, p_password);
  if v_sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  update public.students set last_active_at = now() where id = v_sid;

  select coalesce(jsonb_agg(jsonb_build_object(
           'id', p.id, 'title', p.title,
           'chapter', coalesce(p.chapter, 'General'),
           'sizeBytes', p.size_bytes, 'sort', p.sort,
           'createdAt', p.created_at)
         order by coalesce(p.chapter, 'General'), p.sort, p.created_at), '[]'::jsonb)
    into v_rows from public.papers p;

  return jsonb_build_object('ok', true, 'papers', v_rows);
end; $$;

-- ============================================================
--  📈 FUN FUNCTIONS MOUNT  (FUNFUN-PART2-BRIEF.md, 2026-08-23)
--  MIRROR of supabase/migration-funfun.sql — that migration was APPLIED
--  TO LIVE on 2026-08-23 but this mirror was skipped at ship time and
--  folded in on 2026-08-24 (the header's "a schema change goes in TWO
--  places" rule, caught late again). Read the migration's header for the
--  full design note: the payout is recomputed server-side from `answered`
--  alone, the pass bar is graph-quest's 0.7 (not blipwork's 0.8), and
--  mhq_get_state / mhq_admin_data are DELIBERATELY untouched — Fun
--  Functions gets its own four RPCs instead.
--
--  ⚠️ The migration's §0 dependency guard is NOT copied here: it checks
--  that _mhq_auth / _mhq_admin_ok / _mhq_level / _mhq_dice_xp already
--  exist, and in this file all four are defined above.
-- ============================================================

-- `best` is a FRACTION 0..1, not a raw score count. graph-quest's own
-- localStorage backend stores the raw count and renders "best/total";
-- blipwork's tile renders a PERCENT (brief D7), and a fraction is the
-- only thing that stays meaningful when a later play deals a different
-- number of items. `total` is the item count of the MOST RECENT play,
-- mirroring what graph-quest's saveResult() stores.
create table if not exists public.funfun_progress (
  student_id  uuid not null references public.students(id) on delete cascade,
  quest_id    text not null,
  best        numeric not null default 0,     -- 0..1 fraction of the round scored
  total       int     not null default 0,     -- items in the most recent play
  plays       int     not null default 0,
  done        boolean not null default false, -- has ever scored >= 0.7
  -- { skillId: true, … } — which round KINDS this learner has actually
  -- been SHOWN in this quest. Only qE opts into dealEachKindFirst, but
  -- the column is generic; js/funfun/mount.js threads it back in as
  -- profile.met[questId]. Never question content, only ids.
  met_kinds   jsonb not null default '{}'::jsonb,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  primary key (student_id, quest_id)
);
create index if not exists funfun_progress_student_idx on public.funfun_progress (student_id);

alter table public.funfun_progress enable row level security;
revoke all on public.funfun_progress from anon, authenticated;

-- The FIFTEEN quest ids — the allow-list, in ONE place. Read out of
-- js/funfun/quests/*.js in js/funfun/quests/index.js's QUESTS order,
-- never guessed. A 16th quest upstream needs this array AND the tile
-- strip — the array is what refuses an unknown id.
create or replace function public._mhq_funfun_quests()
returns text[] language sql immutable set search_path = '' as $$
  select array['q1','q1b','qB','q2','q3','q5','q6','qL','qG','qT','qE','qK','qI','qF','q7']::text[];
$$;

-- The profile payload, built once and returned by all three learner RPCs
-- so the client always gets the same shape back (js/mount.js's
-- host.profile() contract). INTERNAL: revoked below; it takes a student
-- id, not a password, and must never be callable directly.
create or replace function public._mhq_funfun_profile(p_sid uuid)
-- NOT marked STABLE on purpose: mhq_funfun_met and mhq_submit_funfun both
-- write and then call this to hand the fresh profile back, and a volatile
-- function is unambiguously reading what the same transaction just wrote.
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_quests jsonb; v_met jsonb; v_xp int;
begin
  select coalesce(jsonb_object_agg(quest_id, jsonb_build_object(
            'best', best, 'total', total, 'plays', plays, 'done', done)), '{}'::jsonb)
    into v_quests from public.funfun_progress where student_id = p_sid;

  -- only quests that HAVE met kinds, so the payload stays small; the
  -- mount reads (profile.met || {})[questId] || {} either way.
  select coalesce(jsonb_object_agg(quest_id, met_kinds), '{}'::jsonb)
    into v_met from public.funfun_progress
   where student_id = p_sid and met_kinds <> '{}'::jsonb;

  select xp into v_xp from public.students where id = p_sid;

  return jsonb_build_object('ok', true, 'xp', coalesce(v_xp, 0),
                            'quests', v_quests, 'met', v_met);
end; $$;

-- mhq_funfun_state — the learner's whole Fun Functions profile. Called on
-- entering the Functions chapter (to draw the tiles) and by the play
-- screen's host.profile().
create or replace function public.mhq_funfun_state(p_username text, p_password text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_sid uuid;
begin
  v_sid := public._mhq_auth(p_username, p_password);
  if v_sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  update public.students set last_active_at = now() where id = v_sid;
  return public._mhq_funfun_profile(v_sid);
end; $$;

-- mhq_funfun_met — folds one skill id into met_kinds and hands the fresh
-- profile back (host.markMet's contract). Idempotent. Only qE's
-- dealEachKindFirst calls it, but nothing here is qE-specific. Pays
-- NOTHING and can never pay anything — being shown a round is not an
-- achievement, and this RPC touches no xp/gold column.
create or replace function public.mhq_funfun_met(p_username text, p_password text,
                                                p_quest_id text, p_skill_id text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_sid uuid; v_skill text;
begin
  v_sid := public._mhq_auth(p_username, p_password);
  if v_sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;

  if p_quest_id is null or not (p_quest_id = any(public._mhq_funfun_quests())) then
    return jsonb_build_object('ok', false, 'error', 'bad_round');
  end if;
  v_skill := nullif(btrim(coalesce(p_skill_id, '')), '');
  if v_skill is null or length(v_skill) > 64 then
    return jsonb_build_object('ok', false, 'error', 'bad_round');
  end if;

  insert into public.funfun_progress (student_id, quest_id, met_kinds)
  values (v_sid, p_quest_id, jsonb_build_object(v_skill, true))
  on conflict (student_id, quest_id) do update
    set met_kinds = public.funfun_progress.met_kinds || jsonb_build_object(v_skill, true),
        updated_at = now();

  return public._mhq_funfun_profile(v_sid);
end; $$;

-- mhq_submit_funfun — pays out one finished quest. Takes NO xp and NO
-- score from the client: it is handed `answered`, the per-item outcome
-- record, and recomputes everything (the dice's "the client never names
-- an amount" rule). XP rides the EXISTING _mhq_dice_xp economy, clamped
-- to 1000 then quartered on a repeat — clamp first, THEN quarter, the
-- exact order mhq_submit_quest uses. Row-locked (the double-submit rule,
-- same as every gold/XP write in this schema).
create or replace function public.mhq_submit_funfun(p_username text, p_password text,
                                                    p_quest_id text, p_answered jsonb)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_sid uuid; v_row record; v_n int; v_i int; v_elem jsonb; v_outcome text;
        v_bools jsonb := '[]'::jsonb; v_score numeric := 0; v_frac numeric;
        v_passed boolean; v_already boolean; v_xp_gain int; v_gold_gain int := 10;
        v_old_xp int; v_new_xp int; v_new_gold int; v_old_lvl int; v_new_lvl int;
        v_best numeric; v_plays int;
begin
  v_sid := public._mhq_auth(p_username, p_password);
  if v_sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;

  -- ---- validation (brief D3) ----
  if p_quest_id is null or not (p_quest_id = any(public._mhq_funfun_quests())) then
    return jsonb_build_object('ok', false, 'error', 'bad_round');
  end if;
  if p_answered is null or jsonb_typeof(p_answered) <> 'array' then
    return jsonb_build_object('ok', false, 'error', 'bad_round');
  end if;
  v_n := jsonb_array_length(p_answered);
  if v_n < 1 or v_n > 40 then
    return jsonb_build_object('ok', false, 'error', 'bad_round');
  end if;
  for v_i in 0 .. v_n - 1 loop
    if jsonb_typeof(p_answered->v_i) <> 'object' then
      return jsonb_build_object('ok', false, 'error', 'bad_round');
    end if;
  end loop;

  -- ---- the round, scored from `answered` alone ----
  for v_i in 0 .. v_n - 1 loop
    v_elem := p_answered->v_i;
    v_outcome := v_elem->>'outcome';
    -- coalesce: a record with no `outcome` key at all yields NULL here, and a
    -- jsonb null in the array would reach _mhq_dice_xp as NULL. It already
    -- treats that as "not correct", but say it out loud rather than lean on it.
    v_bools := v_bools || to_jsonb(coalesce(v_outcome in ('full', 'hinted', 'half'), false));
    v_score := v_score + case v_outcome
                           when 'full'   then 1
                           when 'hinted' then 1
                           when 'half'   then 0.5
                           else 0
                         end;
  end loop;
  v_passed := (v_score / v_n >= 0.7);   -- graph-quest js/play.js PASS, not blipwork's 0.8
  -- `best` is rounded to 4 decimals so this and js/local-backend.js's mirror
  -- store the SAME number. Unrounded, Postgres numeric division would give
  -- ~20 decimals and JavaScript a 64-bit double — two values that agree on
  -- screen but never byte-for-byte. The pass test above deliberately uses the
  -- UNROUNDED fraction, so rounding can never tip a round over the bar.
  v_frac := round(v_score / v_n, 4);

  -- ---- lock (create the row first so FOR UPDATE always has one) ----
  insert into public.funfun_progress (student_id, quest_id)
  values (v_sid, p_quest_id)
  on conflict (student_id, quest_id) do nothing;

  select * into v_row from public.funfun_progress
   where student_id = v_sid and quest_id = p_quest_id for update;
  v_already := coalesce(v_row.done, false);

  -- ---- the payout ----
  -- clamp first, THEN quarter it — the exact order mhq_submit_quest uses.
  v_xp_gain := greatest(0, least(coalesce(public._mhq_dice_xp(v_bools), 0), 1000));
  if v_already then v_xp_gain := round(v_xp_gain * 0.25)::int; end if;

  select xp into v_old_xp from public.students where id = v_sid for update;
  update public.students
     set xp = xp + v_xp_gain, gold = gold + v_gold_gain, last_active_at = now()
   where id = v_sid
   returning xp, gold into v_new_xp, v_new_gold;

  update public.funfun_progress
     set best  = greatest(best, v_frac),
         total = v_n,
         plays = plays + 1,
         done  = done or v_passed,
         updated_at = now()
   where student_id = v_sid and quest_id = p_quest_id
   returning best, plays into v_best, v_plays;

  v_old_lvl := (public._mhq_level(v_old_xp)->>'level')::int;
  v_new_lvl := (public._mhq_level(v_new_xp)->>'level')::int;

  return jsonb_build_object('ok', true,
    'xpAwarded', v_xp_gain, 'goldAwarded', v_gold_gain,
    -- `correct` is the SCORE, so a half-credit item contributes 0.5 —
    -- the results card renders "correct / total" and half credit is a
    -- real outcome in this game (a right answer on the second chance).
    'correct', v_score, 'total', v_n,
    'passed', v_passed, 'alreadyDone', v_already,
    'xp', v_new_xp, 'gold', v_new_gold, 'level', v_new_lvl,
    'levelUp', (v_new_lvl > v_old_lvl), 'levelInfo', public._mhq_level(v_new_xp),
    'best', v_best, 'plays', v_plays);
end; $$;

-- mhq_admin_funfun — the dashboard chip (brief D10): class-total plays
-- per quest id, nothing per student. Deliberately its own RPC rather
-- than a new field on mhq_admin_data (D3).
create or replace function public.mhq_admin_funfun(p_admin_password text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare v_plays jsonb;
begin
  if not public._mhq_admin_ok(p_admin_password) then
    return jsonb_build_object('ok', false, 'error', 'auth');
  end if;
  -- `plays > 0` matters: mhq_funfun_met creates a row the moment a round
  -- KIND is shown, so a quest someone opened and walked out of would
  -- otherwise report a 0 and light the chip for nothing.
  select coalesce(jsonb_object_agg(quest_id, total_plays), '{}'::jsonb) into v_plays
    from (select quest_id, sum(plays) as total_plays
            from public.funfun_progress where plays > 0 group by quest_id) t;
  return jsonb_build_object('ok', true, 'plays', v_plays);
end; $$;

-- The two internals — revoked from PUBLIC as well as anon and
-- authenticated. _mhq_funfun_profile takes a student id and no password;
-- it must never be reachable from the browser. The four callable RPCs
-- are granted to anon/authenticated in the main GRANTS block below.
revoke execute on function public._mhq_funfun_profile(uuid) from public, anon, authenticated;
revoke execute on function public._mhq_funfun_quests() from public, anon, authenticated;

-- ============================================================
--  MIRRORED FROM LIVE 2026-09-05 (audit fix day)
--  Seven functions that were live but had never been written into this
--  file: they only existed in their own migration-*.sql. Every body
--  below is pg_get_functiondef output from the live project, verbatim.
--
--  ⚠️ THIS FILE STILL DOES NOT CREATE FOUR OF THE TABLES THEY USE:
--  public.assignments, public.box_grants, public.loot_table and
--  public.push_subscriptions. They live in migration-phase3.sql and
--  migration-push-homework.sql. A from-scratch rebuild therefore needs
--  those two migrations run as well. Pre-existing gap, noted here on
--  2026-09-05 rather than silently fixed.
-- ============================================================

-- Weighted random pick from the loot table for one box kind.
-- Internal: already sealed to postgres + service_role on live.
CREATE OR REPLACE FUNCTION public._mhq_roll_loot(p_box text)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'extensions'
AS $function$
declare v_total int; v_pick int; v_acc int := 0; v_row record;
begin
  select coalesce(sum(loot_table.weight), 0) into v_total
    from public.loot_table where loot_table.active and loot_table.box = p_box;
  if v_total <= 0 then return null; end if;
  v_pick := floor(random() * v_total)::int + 1;
  for v_row in select * from public.loot_table
                where loot_table.active and loot_table.box = p_box
                order by loot_table.sort, loot_table.id loop
    v_acc := v_acc + v_row.weight;
    if v_pick <= v_acc then return v_row.id; end if;
  end loop;
  return null;
end; $function$;

-- Open one treasure box. Milestone (mystery) boxes are spent first, then
-- the ordinary homework ones. A cosmetic the learner already owns falls
-- back to gold, so a box is never a dud.
CREATE OR REPLACE FUNCTION public.mhq_open_box(p_username text, p_password text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'extensions'
AS $function$
declare v_sid uuid; v_st record; v_loot record; v_loot_id text;
        v_kind text; v_item text; v_amount int; v_is_new boolean := false;
        v_level int; v_owned jsonb; v_pantry jsonb; v_gold int;
        v_blips jsonb; v_pending int; v_total int;
        v_box text := 'assignment'; v_ms int := null;
        v_mystery jsonb; v_trinkets jsonb;
begin
  v_sid := public._mhq_auth(p_username, p_password);
  if v_sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  perform public._mhq_ensure_blip(v_sid);

  select students.boxes_pending, students.gold, students.xp, students.pantry,
         students.milestone_boxes, students.trinkets
    into v_st from public.students where students.id = v_sid for update;

  v_mystery  := coalesce(v_st.milestone_boxes, '[]'::jsonb);
  v_trinkets := coalesce(v_st.trinkets, '[]'::jsonb);

  if jsonb_array_length(v_mystery) > 0 then
    v_box := 'milestone';
    v_ms  := (v_mystery->>0)::int;
  elsif coalesce(v_st.boxes_pending, 0) < 1 then
    return jsonb_build_object('ok', false, 'error', 'no_box');
  end if;

  v_level  := (public._mhq_level(v_st.xp)->>'level')::int;
  v_pantry := coalesce(v_st.pantry, '{}'::jsonb);
  v_gold   := v_st.gold;

  v_loot_id := public._mhq_roll_loot(v_box);
  if v_loot_id is null then return jsonb_build_object('ok', false, 'error', 'no_loot_table'); end if;
  select * into v_loot from public.loot_table where loot_table.id = v_loot_id;

  v_kind := v_loot.kind;
  v_item := v_loot.item_id;
  if v_box = 'milestone' and v_kind = 'gold' then
    v_amount := v_loot.amount_min * v_ms;
  else
    v_amount := v_loot.amount_min + floor(random() * (v_loot.amount_max - v_loot.amount_min + 1))::int;
  end if;

  if v_kind = 'cosmetic' then
    select coalesce(blips.owned_items, '[]'::jsonb) into v_owned
      from public.blips where blips.student_id = v_sid and blips.slot = 1;

    select shop_items.item_id into v_item
      from public.shop_items
     where shop_items.active
       and shop_items.category = 'cosmetic'
       and (case when v_box = 'milestone' then shop_items.price >= 120
                 else shop_items.min_level <= v_level end)
       and not (coalesce(v_owned, '[]'::jsonb) ? shop_items.item_id)
     order by random()
     limit 1;

    if v_item is null then
      v_kind := 'gold'; v_item := null;
      v_amount := case when v_box = 'milestone' then 10 * v_ms else 20 end;
    else
      v_is_new := true;
      update public.blips
         set owned_items = coalesce(blips.owned_items, '[]'::jsonb) || to_jsonb(v_item)
       where blips.student_id = v_sid and blips.slot = 1;
      v_amount := 1;
    end if;

  elsif v_kind = 'trinket' then
    select shop_items.item_id into v_item
      from public.shop_items
     where shop_items.active
       and shop_items.category = 'trinket'
       and not (v_trinkets ? shop_items.item_id)
     order by random()
     limit 1;

    if v_item is null then
      v_kind := 'gold'; v_item := null; v_amount := 10 * coalesce(v_ms, 1);
    else
      v_is_new := true;
      v_trinkets := v_trinkets || to_jsonb(v_item);
      v_amount := 1;
    end if;
  end if;

  if v_kind = 'gold' then
    v_gold := v_gold + v_amount;
  elsif v_kind = 'food' then
    v_pantry := jsonb_set(v_pantry, array[v_item],
                  to_jsonb(coalesce((v_pantry->>v_item)::int, 0) + v_amount), true);
  end if;

  if v_box = 'milestone' then v_mystery := v_mystery - 0; end if;

  update public.students
     set boxes_pending   = case when v_box = 'milestone'
                                then students.boxes_pending
                                else students.boxes_pending - 1 end,
         milestone_boxes = v_mystery,
         trinkets        = v_trinkets,
         gold            = v_gold,
         pantry          = v_pantry,
         last_active_at  = now()
   where students.id = v_sid
   returning students.boxes_pending into v_pending;

  v_total := coalesce(v_pending, 0) + jsonb_array_length(v_mystery);

  select coalesce(jsonb_agg(jsonb_build_object(
            'slot', blips.slot, 'name', blips.name, 'colour', blips.colour,
            'feedCount', blips.feed_count,
            'growthStage', public._mhq_growth(blips.feed_count),
            'owned', blips.owned_items, 'equipped', blips.equipped) order by blips.slot), '[]'::jsonb)
    into v_blips from public.blips where blips.student_id = v_sid;

  return jsonb_build_object('ok', true,
    'loot', jsonb_build_object('kind', v_kind, 'id', v_item, 'amount', v_amount, 'isNew', v_is_new),
    'boxKind', v_box, 'milestone', v_ms,
    'boxes', jsonb_build_object('pending', v_total, 'mystery', jsonb_array_length(v_mystery)),
    'gold', v_gold, 'pantry', v_pantry, 'trinkets', v_trinkets, 'blips', v_blips);
end; $function$;

-- Set the one live homework assignment. Only an OPEN quest may be set,
-- and setting a new one retires the previous one.
CREATE OR REPLACE FUNCTION public.mhq_admin_set_assignment(p_admin_password text, p_quest_id text, p_due date, p_note text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'extensions'
AS $function$
declare v_is_open boolean; v_row public.assignments;
begin
  if not public._mhq_admin_ok(p_admin_password) then
    return jsonb_build_object('ok', false, 'error', 'auth');
  end if;

  select quests.is_open into v_is_open from public.quests where quests.quest_id = p_quest_id;
  if v_is_open is null then return jsonb_build_object('ok', false, 'error', 'unknown_quest'); end if;
  if not v_is_open  then return jsonb_build_object('ok', false, 'error', 'quest_closed'); end if;

  update public.assignments set active = false where assignments.active;

  insert into public.assignments (quest_id, note, due_on)
  values (p_quest_id, nullif(btrim(coalesce(p_note, '')), ''), p_due)
  returning * into v_row;

  return jsonb_build_object('ok', true, 'assignment', jsonb_build_object(
    'questId', v_row.quest_id, 'note', v_row.note,
    'assignedOn', v_row.assigned_on, 'dueOn', v_row.due_on));
end; $function$;

-- Retire the live assignment without setting a new one.
CREATE OR REPLACE FUNCTION public.mhq_admin_clear_assignment(p_admin_password text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'extensions'
AS $function$
begin
  if not public._mhq_admin_ok(p_admin_password) then
    return jsonb_build_object('ok', false, 'error', 'auth');
  end if;
  update public.assignments set active = false where assignments.active;
  return jsonb_build_object('ok', true);
end; $function$;

-- The push-notification headline that rides along with the assignment.
CREATE OR REPLACE FUNCTION public.mhq_admin_set_announce(p_admin_password text, p_title text, p_chapter text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'extensions'
AS $function$
declare v_n int;
begin
  if not public._mhq_admin_ok(p_admin_password) then
    return jsonb_build_object('ok', false, 'error', 'auth');
  end if;

  update public.assignments
     set announce_title   = nullif(btrim(coalesce(p_title, '')), ''),
         announce_chapter = nullif(btrim(coalesce(p_chapter, '')), '')
   where assignments.active;
  get diagnostics v_n = row_count;

  return jsonb_build_object('ok', true, 'updated', v_n > 0);
end; $function$;

-- Web-push subscribe / unsubscribe. Keyed on the browser's endpoint, so
-- re-subscribing on the same device updates rather than duplicates.
CREATE OR REPLACE FUNCTION public.mhq_push_subscribe(p_username text, p_password text, p_sub jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'extensions'
AS $function$
declare v_sid uuid; v_endpoint text;
begin
  v_sid := public._mhq_auth(p_username, p_password);
  if v_sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  v_endpoint := p_sub->>'endpoint';
  if v_endpoint is null or v_endpoint = '' then
    return jsonb_build_object('ok', false, 'error', 'bad_subscription');
  end if;

  insert into public.push_subscriptions (student_id, endpoint, sub)
  values (v_sid, v_endpoint, p_sub)
  on conflict (endpoint) do update
    set student_id = excluded.student_id, sub = excluded.sub;

  return jsonb_build_object('ok', true);
end; $function$;

CREATE OR REPLACE FUNCTION public.mhq_push_unsubscribe(p_username text, p_password text, p_endpoint text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'extensions'
AS $function$
declare v_sid uuid;
begin
  v_sid := public._mhq_auth(p_username, p_password);
  if v_sid is null then return jsonb_build_object('ok', false, 'error', 'auth'); end if;
  delete from public.push_subscriptions
    where student_id = v_sid and push_subscriptions.endpoint = p_endpoint;
  return jsonb_build_object('ok', true);
end; $function$;

-- Six of the seven are called from the browser with the publishable key
-- (admin.html signs in with a password, exactly like mhq_admin_data).
-- _mhq_roll_loot is internal and stays sealed.
grant execute on function
  public.mhq_open_box(text, text),
  public.mhq_admin_set_assignment(text, text, date, text),
  public.mhq_admin_clear_assignment(text),
  public.mhq_admin_set_announce(text, text, text),
  public.mhq_push_subscribe(text, text, jsonb),
  public.mhq_push_unsubscribe(text, text, text)
to anon, authenticated;
revoke execute on function public._mhq_roll_loot(text) from public, anon, authenticated;
grant  execute on function public._mhq_roll_loot(text) to service_role;


-- The two SERVICE-ROLE-ONLY wrappers the edge functions call. _mhq_auth and
-- _mhq_admin_ok are revoked from PUBLIC, and service_role inherits PUBLIC's
-- grants — so it has no execute on either. These two exist so neither of
-- those has to be loosened. Granted to service_role and NOTHING else (see
-- the grants block below).
create or replace function public.mhq_auth_ok(p_username text, p_password text)
returns uuid language sql stable security definer set search_path = public, extensions as $$
  select public._mhq_auth(p_username, p_password);
$$;

create or replace function public.mhq_admin_ok_rpc(p_admin_password text)
returns boolean language sql stable security definer set search_path = public, extensions as $$
  select public._mhq_admin_ok(p_admin_password);
$$;

-- ============================================================
--  GRANTS — the publishable/anon key may only EXECUTE the API
-- ============================================================
grant execute on function
  public.mhq_list_students(),
  public.mhq_first_login(text, text),
  public.mhq_login(text, text),
  public.mhq_set_password(text, text),
  public.mhq_get_state(text, text),
  public.mhq_submit_quest(text, text, text, numeric, int, int, int),
  public.mhq_log_struggle(text, text, text),
  public.mhq_buy_item(text, text, text, integer),
  public.mhq_equip(text, text, jsonb, text, text, integer),
  public.mhq_gallery(text, text),
  public.mhq_feed(text, text),
  public.mhq_eat_food(text, text, text),
  public.mhq_care(text, text),
  public.mhq_claim_second_blip(text, text, text, text),
  public.mhq_admin_login(text),
  public.mhq_admin_data(text),
  public.mhq_admin_set_quest_open(text, text, boolean),
  public.mhq_admin_set_term(text, boolean),
  public.mhq_admin_reset_password(text, uuid),
  public.mhq_admin_remove_student(text, uuid),
  public.mhq_admin_reset_progress(text, uuid),
  public.mhq_admin_resolve_struggle(text, text),
  public.mhq_admin_add_student(text, text, text, text),
  -- DICE-PLAN.md, session 0b
  public.mhq_dice_save(text, text, text, jsonb),
  public.mhq_submit_dice(text, text, text),
  -- EXAM-FOCUS-PLAN.md, session C
  public.mhq_exam_state(text, text),
  public.mhq_exam_open_part(text, text, text, text, integer),
  -- FEEDBACK-PAPERS-BRIEF.md, 2026-08-24
  -- (six args since migration-feedback-snapshot.sql, 2026-09-03)
  public.mhq_send_feedback(text, text, text, boolean, text, text),
  public.mhq_admin_feedback(text),
  public.mhq_admin_feedback_read(text, uuid, boolean),
  -- INBOX-PLAN.md, 2026-10-04 (migration-feedback-inbox.sql)
  public.mhq_admin_feedback_reply(text, uuid, text, text),
  public.mhq_inbox(text, text),
  public.mhq_inbox_seen(text, text),
  public.mhq_list_papers(text, text),
  -- FUNFUN-PART2-BRIEF.md, 2026-08-23 (mhq_admin_funfun goes to anon too:
  -- admin.html signs in with the publishable key and a password, exactly
  -- like mhq_admin_data)
  public.mhq_funfun_state(text, text),
  public.mhq_funfun_met(text, text, text, text),
  public.mhq_submit_funfun(text, text, text, jsonb),
  public.mhq_admin_funfun(text)
to anon, authenticated;

-- ⚠️ SERVICE-ROLE ONLY. A publishable-key caller must get a permission
-- error from these two, never a uuid or a boolean.
revoke execute on function public.mhq_auth_ok(text, text) from public, anon, authenticated;
grant  execute on function public.mhq_auth_ok(text, text) to service_role;
revoke execute on function public.mhq_admin_ok_rpc(text) from public, anon, authenticated;
grant  execute on function public.mhq_admin_ok_rpc(text) to service_role;

-- ============================================================
--  🔒 AUDIT 2026-09-05 SEAL — supabase/migration-audit-2026-09-05.sql
--
--  Ten internal helpers, sealed to postgres + service_role, the same ACL
--  mhq_auth_ok and mhq_admin_ok_rpc have. None is ever called from a
--  phone; each one is plumbing behind a real API call.
--
--  ⚠️ THE service_role GRANTS ARE LOAD-BEARING. service_role inherits
--  PUBLIC's rights, so revoking from PUBLIC takes them away from the
--  server too. The `send-push` edge function calls _mhq_is_qual_day()
--  and _mhq_health(date, integer) as service_role: without the two
--  grants below the 07:00 and 17:00 pushes die silently.
-- ============================================================
revoke execute on function public._mhq_admin_ok(text)            from public, anon, authenticated;
revoke execute on function public._mhq_auth(text, text)          from public, anon, authenticated;
revoke execute on function public._mhq_ensure_blip(uuid)         from public, anon, authenticated;
revoke execute on function public._mhq_health(date, integer)     from public, anon, authenticated;
revoke execute on function public._mhq_is_qual_day()             from public, anon, authenticated;
revoke execute on function public._mhq_tray(jsonb, date)         from public, anon, authenticated;
revoke execute on function public._mhq_dice_xp(jsonb)            from public, anon, authenticated;
revoke execute on function public._mhq_growth(integer)           from public, anon, authenticated;
revoke execute on function public._mhq_level(integer)            from public, anon, authenticated;
revoke execute on function public.exam_name_key(text)            from public, anon, authenticated;

grant execute on function public._mhq_admin_ok(text)             to service_role;
grant execute on function public._mhq_auth(text, text)           to service_role;
grant execute on function public._mhq_ensure_blip(uuid)          to service_role;
grant execute on function public._mhq_health(date, integer)      to service_role;  -- ⚠️ send-push
grant execute on function public._mhq_is_qual_day()              to service_role;  -- ⚠️ send-push
grant execute on function public._mhq_tray(jsonb, date)          to service_role;
grant execute on function public._mhq_dice_xp(jsonb)             to service_role;
grant execute on function public._mhq_growth(integer)            to service_role;
grant execute on function public._mhq_level(integer)             to service_role;
grant execute on function public.exam_name_key(text)             to service_role;

-- shop_items again. Line 319 above already revokes it, but
-- migration-store-expansion.sql re-created the table and Postgres handed
-- the default anon/authenticated grants straight back.
-- ⚠️ RULE: any migration that drops or re-creates a table MUST re-run
-- that table's revoke, or the table silently reopens to the public key.
revoke all on table public.shop_items from anon, authenticated;

-- ============================================================
--  FUNCTIONS THAT LIVE IN THIS DATABASE BUT **NOT** IN THIS FILE,
--  ON PURPOSE. Catalogued from live pg_proc on 2026-09-05 so the next
--  audit does not hunt for them. TWELVE in total.
--
--  ELEVEN exam_* RPCs belong to the separate sept2024 check-in site, not
--  to Blipwork. They share this database; nothing in this repo calls
--  them. Exact live signatures:
--    exam_flag_set(text, text, text, integer)
--    exam_flags_mine(text, text)
--    exam_flags_set_many(text, text, jsonb)
--    exam_name_key(text)              <-- the one helper the seal above locks
--    exam_note_mine(text, text)
--    exam_note_set(text, text, text)
--    exam_question_list(text)
--    exam_teacher_flags(text)
--    exam_teacher_learners(text)
--    exam_teacher_notes(text)
--    exam_teacher_summary(text)
--
--  Plus ONE pinger:
--    keepalive()                      -- the daily anti-auto-pause ping
--
--  Sealing exam_name_key does not break that site. Its five callers
--  (exam_flag_set, exam_flags_mine, exam_flags_set_many, exam_note_mine,
--  exam_note_set) are all SECURITY DEFINER owned by postgres, so they
--  run as the owner and reach the helper regardless. Proved live in a
--  rolled-back transaction on 2026-09-05: with the seal applied, anon's
--  direct execute on exam_name_key = false while exam_note_mine still
--  returned its row.
--
--  Their definitions live with the site that owns them. Do not add them
--  here, and do not delete them from live.
-- ============================================================


-- ============================================================
--  SEED — quests (q1–q3 open) + admin password (default 'admin').
--  No learner roster here (public repo — never real names). The teacher
--  seeds the real roster separately (mhq_admin_add_student, or a bulk
--  insert) — see supabase/seed-private.sql for the shape. CHANGE the admin
--  password via seed-private.sql too.
-- ============================================================
insert into public.quests (quest_id, chapter, is_open, sort) values
  ('q1','stats',true ,1), ('q2','stats',true ,2), ('q3','stats',true ,3),
  ('q4','stats',false,4), ('q5','stats',false,5), ('q6','stats',false,6),
  ('q7','stats',false,7), ('q8','stats',false,8),
  ('f1','finance',false, 9), ('f2','finance',false,10), ('f3','finance',false,11),
  ('f4','finance',false,12), ('f5','finance',false,13), ('f6','finance',false,14),
  ('f7','finance',false,15),
  -- f8..f13 (2026-10-10/11): live sorts 94..99
  ('f8','finance',false,94), ('f9','finance',false,95), ('f10','finance',false,96),
  ('f11','finance',false,97), ('f12','finance',false,98), ('f13','finance',false,99),
  ('p1','prob',false,16), ('p2','prob',false,17), ('p3','prob',false,18),
  ('p4','prob',false,19), ('p5','prob',false,20), ('p6','prob',false,21),
  ('p7','prob',false,22),
  ('t1','trig',false,23), ('t2','trig',false,24), ('t3','trig',false,25),
  ('t4','trig',false,26), ('t5','trig',false,27), ('t6','trig',false,28),
  ('t7','trig',false,29),
  ('m1','meas',false,30), ('m2','meas',false,31), ('m3','meas',false,32),
  ('m4','meas',false,33), ('m6','meas',false,34), ('m5','meas',false,35),
  ('fn1','func',false,36), ('fn2','func',false,37), ('fn3','func',false,38),
  ('fn4','func',false,39), ('fn5','func',false,40), ('fn6','func',false,41),
  ('fn7','func',false,42),
  ('tg1','tgraph',false,43), ('tg2','tgraph',false,44), ('tg3','tgraph',false,45),
  ('tg4','tgraph',false,46), ('tg5','tgraph',false,47), ('tg6','tgraph',false,48),
  ('tg7','tgraph',false,49),
  ('ag1','analytical',false,50), ('ag2','analytical',false,51), ('ag3','analytical',false,52),
  ('ag4','analytical',false,53), ('ag5','analytical',false,54), ('ag6','analytical',false,55),
  ('ag7','analytical',false,56),
  ('np1','pat',false,57), ('np2','pat',false,58), ('np3','pat',false,59),
  ('np4','pat',false,60), ('np5','pat',false,61), ('np6','pat',false,62),
  ('np7','pat',false,63),
  ('es1','exp',false,64), ('es2','exp',false,65), ('es3','exp',false,66),
  ('es4','exp',false,67), ('es5','exp',false,68), ('es6','exp',false,69),
  ('es7','exp',false,70), ('es8','exp',false,71),
  ('eq1','eqn',false,72), ('eq2','eqn',false,73), ('eq3','eqn',false,74),
  ('eq4','eqn',false,75), ('eq5','eqn',false,76), ('eq6','eqn',false,77),
  ('eq7','eqn',false,78), ('eq8','eqn',false,79),
  -- eq9 (2026-08-23, her ask): sort 93 because 80–92 are gtrig — see migration-eq9-solution-count.sql
  ('eq9','eqn',false,93),
  -- General Trig (chapter gtrig) — stage 2, 2026-08-22. Seeded CLOSED like
  -- every other chapter here; supabase/migration-gtrig-quests.sql is the
  -- one that ever runs against the live database (written, not run).
  ('gt1','gtrig',false,80), ('gt2','gtrig',false,81), ('gt3','gtrig',false,82),
  ('gt4','gtrig',false,83), ('gt5','gtrig',false,86), ('gt6','gtrig',false,84),
  ('gt7','gtrig',false,85), ('gt8','gtrig',false,87), ('gt9','gtrig',false,88),
  ('gt10','gtrig',false,89), ('gt11','gtrig',false,90), ('gt12','gtrig',false,91),
  ('gt13','gtrig',false,92)
on conflict (quest_id) do nothing;

insert into public.app_config (key, value) values ('admin_password', crypt('admin', gen_salt('bf')))
on conflict (key) do nothing;

-- Phase 2: the term toggle starts OFF (no sickness accrues until the teacher
-- turns the term on; that toggle also stamps term_on_since = today).
insert into public.app_config (key, value) values ('term_running', 'false')
on conflict (key) do nothing;

-- CQ-BRIDGE-PLAN.md Part 3: diamonds-per-CQ-XP rate for mhq_credit_cq.
-- Retuning is one UPDATE, no deploy.
insert into public.app_config (key, value) values ('cq_rate', '30')
on conflict (key) do nothing;

-- ── SHOP CATALOGUE ──────────────────────────────────────────────────────────
-- ⚠️ REGENERATED FROM LIVE on 2026-08-07 (read-only query), because this block
-- had fallen three ships behind: the effects slot, the Tripo wave-2 items and
-- the neck slot were all seeded by migrations and never folded back in here. A
-- rebuild from this file would have produced a half-empty shop where equipping
-- an effect returned 'bad_equipped' — the July cape bug, pre-baked.
--
-- 54 cosmetics + 3 food = 57 rows, matching live exactly.
--
-- The five INACTIVE rows at the top are retired items (SL restyle, 2026-07-19)
-- and shadow-crown is deliberately absent (deleted by the wave-2 migration).
-- A retired row is kept so nobody who already owns one has it confiscated;
-- inactive means "not buyable", never "taken away".
--
-- item_ids match js/companion/renderer.js ACCESSORIES keys exactly (hyphenated),
-- and js/local-backend.js mirrors this list for ?local=1. verify-store.html
-- cross-checks all three — an item added on one side only is exactly the drift
-- that check exists to catch.
-- Prices/levels/sort as of migration-price-the-free-tier.sql (2026-08-21,
-- Megan's ruling 2026-08-06: "nothing may be free once the kids are
-- playing"). The eight rows that used to read price 0 / sort 1-6,70,81
-- (study-specs, beanie, ear-tufts, mitts, nub-wings, cape, light-ring,
-- bead-necklace) are real, cheap (8-15), still-cheapest-in-slot prices
-- now. `sort` is re-based per slot (100=glasses/200=hat/300=ears/
-- 400=arms/500=wings/600=back/700=effects/800=neck) so every slot tab
-- reads ascending by price — see that migration for the full rationale.
insert into public.shop_items (item_id, slot, price, min_level, active, sort, category) values
  ('round-glasses',       'glasses',   40,  1, false,   10, 'cosmetic'),
  ('cat-ears',               'ears',   60,  2, false,   20, 'cosmetic'),
  ('party-hat',               'hat',   80,  3, false,   30, 'cosmetic'),
  ('stubby-arms',            'arms',  100,  4, false,   40, 'cosmetic'),
  ('angel-wings',           'wings',  150,  6, false,   50, 'cosmetic'),
  ('study-specs',         'glasses',   10,  1, true,   100, 'cosmetic'),
  ('beanie',                  'hat',   12,  1, true,   200, 'cosmetic'),
  ('ear-tufts',              'ears',    9,  1, true,   300, 'cosmetic'),
  ('mitts',                  'arms',   13,  1, true,   400, 'cosmetic'),
  ('nub-wings',             'wings',    8,  1, true,   500, 'cosmetic'),
  ('cape',                   'back',   15,  1, true,   600, 'cosmetic'),
  ('star-shades',         'glasses',   40,  1, true,   103, 'cosmetic'),
  ('heart-eyes',          'glasses',   45,  1, true,   106, 'cosmetic'),
  ('sleepy-eyes',         'glasses',   30,  1, true,   101, 'cosmetic'),
  ('visor',               'glasses',   35,  2, true,   102, 'cosmetic'),
  ('eye-mask',            'glasses',   40,  2, true,   104, 'cosmetic'),
  ('cyber-visor',         'glasses',   65,  3, true,   113, 'cosmetic'),
  ('hud-monocle',         'glasses',   55,  2, true,   110, 'cosmetic'),
  ('headphones',             'ears',   60,  2, true,   303, 'cosmetic'),
  ('bunny-ears',             'ears',   55,  2, true,   302, 'cosmetic'),
  ('tech-antenna',           'ears',   40,  2, true,   301, 'cosmetic'),
  ('headset-cup',            'ears',   70,  3, true,   304, 'cosmetic'),
  ('data-fin',               'ears',   95,  4, true,   305, 'cosmetic'),
  ('halo',                    'hat',   80,  3, true,   207, 'cosmetic'),
  ('bolt-antenna',            'hat',   45,  2, true,   201, 'cosmetic'),
  ('horns',                   'hat',   50,  2, true,   202, 'cosmetic'),
  ('crown',                   'hat',  180,  8, true,   212, 'cosmetic'),
  ('wizard-hat',              'hat',   55,  2, true,   203, 'cosmetic'),
  ('royal-crown',             'hat',  170,  8, true,   211, 'cosmetic'),
  ('power-gloves',           'arms',  100,  4, true,   404, 'cosmetic'),
  ('boxing-gloves',          'arms',   60,  3, true,   401, 'cosmetic'),
  ('mech-gauntlet',          'arms',   70,  3, true,   402, 'cosmetic'),
  ('grapple-claw',           'arms',   85,  4, true,   403, 'cosmetic'),
  ('energy-blade',           'arms',  135,  6, true,   405, 'cosmetic'),
  ('aurora-wings',          'wings',  150,  6, true,   505, 'cosmetic'),
  ('bat-wings',             'wings',  140,  6, true,   502, 'cosmetic'),
  ('dragon-wings',          'wings',  145,  6, true,   504, 'cosmetic'),
  ('gold-wings',            'wings',  150,  6, true,   506, 'cosmetic'),
  ('drone-wings',           'wings',  140,  6, true,   503, 'cosmetic'),
  ('plasma-wings',          'wings',  155,  6, true,   508, 'cosmetic'),
  ('schoolbag',              'back',   50,  2, true,   601, 'cosmetic'),
  ('jetpack',                'back',  200, 10, true,   603, 'cosmetic'),
  ('back-sword',             'back',  130,  6, true,   602, 'cosmetic'),
  ('light-ring',          'effects',   11,  1, true,   700, 'cosmetic'),
  ('flame-ring',          'effects',   45,  2, true,   701, 'cosmetic'),
  ('spark-halo',          'effects',   90,  4, true,   702, 'cosmetic'),
  ('bead-necklace',          'neck',   14,  1, true,   800, 'cosmetic'),
  ('flower-garland',         'neck',   60,  3, true,   801, 'cosmetic'),
  ('star-chain',             'neck',   80,  4, true,   802, 'cosmetic'),
  ('heart-chain',            'neck',   95,  5, true,   803, 'cosmetic'),
  ('medal-choker',           'neck',  125,  6, true,   804, 'cosmetic'),
  ('chunky-chain',           'neck',  160,  7, true,   805, 'cosmetic')
on conflict (item_id) do nothing;

-- Phase 2: pharmacy / grocery. item_id doubles as the "kind". soup/medicine are
-- pantry consumables used by mhq_care; 'treat' is an instant paid gold sink.
-- Prices TUNABLE (soup 15 / medicine 20 / treat 8) — kept server-side.
insert into public.shop_items (item_id, slot, price, min_level, active, sort, category) values
  ('soup',                   'food',   15,  1, true,   100, 'food'),
  ('medicine',               'food',   20,  1, true,   101, 'food'),
  ('treat',                  'food',    8,  1, true,   102, 'food')
on conflict (item_id) do nothing;

-- Room build S2 (2026-08-08): the junk loot from milestone mystery boxes.
-- Price 0 and min_level 1 are bookkeeping only — a trinket is never sold and
-- never gated; it only ever arrives inside a box. Labels and (placeholder) art
-- live in js/companion/trinkets.js; js/local-backend.js mirrors this list.
insert into public.shop_items (item_id, slot, price, min_level, active, sort, category) values
  ('pen',                 'trinket',    0,  1, true,   200, 'trinket'),
  ('old-sock',            'trinket',    0,  1, true,   201, 'trinket'),
  ('smooth-rock',         'trinket',    0,  1, true,   202, 'trinket'),
  ('paper-clip',          'trinket',    0,  1, true,   203, 'trinket'),
  ('rubber-duck',         'trinket',    0,  1, true,   204, 'trinket'),
  ('broken-ruler',        'trinket',    0,  1, true,   205, 'trinket')
on conflict (item_id) do nothing;

-- Room build S3 (2026-08-08): wave-3 themed collections. Sixteen more
-- cosmetics, no new slot. See migration-wave3-collections.sql for the full
-- rationale; js/companion/collections.js is the client-side grouping that
-- gates these behind their collection's level, not this table.
-- gold-shades and butterfly-wing: repriced/relevelled by
-- migration-price-the-free-tier.sql (2026-08-21) — was 85/L20 and 95/L12
-- respectively. Both also moved out of their old collections ("gangster",
-- "girly") into "basics" in js/companion/collections.js, because those two
-- collections gate their WHOLE group behind one locked card at their own
-- (much higher) unlockLevel, which would have hidden the new, lower
-- min_level regardless of what this table says.
insert into public.shop_items (item_id, slot, price, min_level, active, sort, category) values
  ('sport-shades',  'glasses',  65,  9, true, 114, 'cosmetic'),
  ('gold-shades',   'glasses', 130,  8, true, 115, 'cosmetic'),
  ('star-eyes',     'glasses',  50,  5, true, 108, 'cosmetic'),
  ('angry-eyes',    'glasses',  45,  5, true, 107, 'cosmetic'),
  ('happy-eyes',    'glasses',  40,  5, true, 105, 'cosmetic'),
  ('lash-eyes',     'glasses',  55,  5, true, 111, 'cosmetic'),
  ('dreamy-eyes',   'glasses',  50,  5, true, 109, 'cosmetic'),
  ('wink-eyes',     'glasses',  60,  5, true, 112, 'cosmetic'),
  ('backwards-cap', 'hat',      70,  9, true, 205, 'cosmetic'),
  ('bucket-hat',    'hat',      60,  9, true, 204, 'cosmetic'),
  ('snapback',      'hat',      80, 20, true, 208, 'cosmetic'),
  ('tiara',         'hat',     130, 12, true, 210, 'cosmetic'),
  ('flower-crown',  'hat',      90, 16, true, 209, 'cosmetic'),
  ('hair-bow',      'hat',      75, 12, true, 206, 'cosmetic'),
  ('butterfly-wing','wings',    60,  4, true, 501, 'cosmetic'),
  ('fairy-wing',    'wings',   150, 16, true, 507, 'cosmetic')
on conflict (item_id) do nothing;

-- Room build S4 (2026-08-08): the grocery store — 44 more category-'food'
-- rows beside soup/medicine/treat. No new category, no new slot, no new
-- column. min_level is the tier gate and mhq_buy_item enforces it; which
-- tier a food belongs to (and therefore which locked "?" card hides it in
-- the shop) is a CLIENT grouping in js/companion/collections.js, so Megan
-- can retune a threshold without a migration. Labels and art:
-- js/companion/food.js. See supabase/migration-food-shop.sql.
--   Fresh Lv 1 · Bakery Lv 4 · Hot meals Lv 7 · Braai Lv 11 · Sweets Lv 14 · Drinks Lv 17
insert into public.shop_items (item_id, slot, price, min_level, active, sort, category) values
  ('apple',          'food',  5,  1, true, 110, 'food'),
  ('banana',         'food',  5,  1, true, 111, 'food'),
  ('grapes',         'food',  8,  1, true, 112, 'food'),
  ('naartjie',       'food',  6,  1, true, 113, 'food'),
  ('strawberry',     'food',  7,  1, true, 114, 'food'),
  ('watermelon',     'food',  9,  1, true, 115, 'food'),
  ('broccoli',       'food',  4,  1, true, 116, 'food'),
  ('carrot',         'food',  4,  1, true, 117, 'food'),
  ('green-pepper',   'food',  5,  1, true, 118, 'food'),
  ('mielie',         'food',  6,  1, true, 119, 'food'),
  ('peas',           'food',  4,  1, true, 120, 'food'),
  ('tomato',         'food',  5,  1, true, 121, 'food'),
  ('choc-cookie',    'food', 12,  4, true, 130, 'food'),
  ('croissant',      'food', 14,  4, true, 131, 'food'),
  ('doughnut',       'food', 15,  4, true, 132, 'food'),
  ('cupcake',        'food', 16,  4, true, 133, 'food'),
  ('custard-tart',   'food', 18,  4, true, 134, 'food'),
  ('koeksister',     'food', 20,  4, true, 135, 'food'),
  ('toastie',        'food', 22,  7, true, 140, 'food'),
  ('hot-dog',        'food', 24,  7, true, 141, 'food'),
  ('nuggets',        'food', 26,  7, true, 142, 'food'),
  ('spaghetti',      'food', 28,  7, true, 143, 'food'),
  ('burger',         'food', 30,  7, true, 144, 'food'),
  ('pizza',          'food', 32,  7, true, 145, 'food'),
  ('biltong',        'food', 34, 11, true, 150, 'food'),
  ('drumstick',      'food', 36, 11, true, 151, 'food'),
  ('boerewors',      'food', 38, 11, true, 152, 'food'),
  ('sosatie',        'food', 40, 11, true, 153, 'food'),
  ('lamb-chop',      'food', 44, 11, true, 154, 'food'),
  ('steak',          'food', 48, 11, true, 155, 'food'),
  ('lollipop',       'food', 18, 14, true, 160, 'food'),
  ('gummy-bear',     'food', 20, 14, true, 161, 'food'),
  ('marshmallow',    'food', 22, 14, true, 162, 'food'),
  ('jelly-beans',    'food', 24, 14, true, 163, 'food'),
  ('toffee',         'food', 26, 14, true, 164, 'food'),
  ('chocolate-bar',  'food', 30, 14, true, 165, 'food'),
  ('water-bottle',   'food', 20, 17, true, 170, 'food'),
  ('milk',           'food', 24, 17, true, 171, 'food'),
  ('juice-box',      'food', 26, 17, true, 172, 'food'),
  ('cold-drink',     'food', 28, 17, true, 173, 'food'),
  ('orange-juice',   'food', 30, 17, true, 174, 'food'),
  ('cola',           'food', 32, 17, true, 175, 'food'),
  ('hot-chocolate',  'food', 38, 17, true, 176, 'food'),
  ('milkshake',      'food', 45, 17, true, 177, 'food')
on conflict (item_id) do nothing;

-- Room build S5v2 (2026-08-08): FURNITURE — 18 category-'furniture' rows
-- across four new slots (bed/desk/window/door). Sold and equipped exactly
-- like a cosmetic; on its own category so it stays out of the cosmetic shop
-- payload and out of both treasure-box loot pools. Which COLLECTION a piece
-- belongs to (and so which locked "?" card hides it) is a CLIENT grouping in
-- js/companion/collections.js; labels, art and placement on the room shell
-- are in js/companion/furniture.js. See supabase/migration-furniture-slots.sql.
--   basic Lv 1 (free) · techy Lv 8 · princess Lv 14 · door colours Lv 1
-- ⚠️ THE DOOR COLOURS ALL SHARE ONE PICTURE (assets/companion/furniture/
-- door.png), tinted in code through the same offscreen-canvas pipeline Blip's
-- recolouring uses. Her ruling: never one PNG per colour. Nothing about that
-- is visible from here, which is exactly why it is written down here.
insert into public.shop_items (item_id, slot, price, min_level, active, sort, category) values
  ('basic-bed',       'bed',      0,  1, true, 200, 'furniture'),
  ('basic-desk',      'desk',     0,  1, true, 201, 'furniture'),
  ('city-window',     'window',   0,  1, true, 202, 'furniture'),
  ('door-white',      'door',     0,  1, true, 203, 'furniture'),
  ('techy-bed',       'bed',    150,  8, true, 210, 'furniture'),
  ('techy-desk',      'desk',   130,  8, true, 211, 'furniture'),
  ('space-window',    'window', 110,  8, true, 212, 'furniture'),
  ('princess-bed',    'bed',    180, 14, true, 220, 'furniture'),
  ('princess-desk',   'desk',   160, 14, true, 221, 'furniture'),
  ('mountain-window', 'window', 130, 14, true, 222, 'furniture'),
  ('door-mint',       'door',    10,  1, true, 230, 'furniture'),
  ('door-sky',        'door',    10,  1, true, 231, 'furniture'),
  ('door-pink',       'door',    12,  1, true, 232, 'furniture'),
  ('door-lemon',      'door',    12,  1, true, 233, 'furniture'),
  ('door-peach',      'door',    15,  1, true, 234, 'furniture'),
  ('door-lilac',      'door',    15,  1, true, 235, 'furniture'),
  ('door-coral',      'door',    18,  1, true, 236, 'furniture'),
  ('door-seafoam',    'door',    20,  1, true, 237, 'furniture')
on conflict (item_id) do nothing;

-- Room decor (2026-08-12): 23 more furniture rows — three themed SETS on the
-- existing bed/desk/window slots, plus FOUR new slots (shelf-left, shelf-right,
-- beanbag, wall). See supabase/migration-room-decor.sql for the full reasoning.
--   nerdy Lv 4 · sport Lv 11 · emo Lv 18 · shelves Lv 1/7/13/19
--   · bean bag Lv 6 · wallpaper Lv 1/5/10/16/22
-- ⚠️ SHELVES AND THE BEAN BAG HAVE NO FREE DEFAULT, unlike every slot S5v2
-- shipped: an empty shelf slot draws NOTHING (a bed you cannot remove makes
-- sense, a shelf you cannot take down does not). `shelf-wood-*` is free but is
-- not a fallback — DEFAULT_FURNITURE in js/companion/furniture.js has no entry
-- for those three slots. That rule is the client's; nothing here enforces it.
-- ⚠️ `wall` IS AN ORDINARY EQUIP SLOT THAT DRAWS NO LAYER. A wallpaper is
-- bought, owned and equipped exactly like a bed — it just REPLACES the room
-- shell instead of sitting on it, which only the client knows about.
-- ⚠️ THE `-left`/`-right` SUFFIX IS THE WALL, NOT A MIRROR FLAG: each side is
-- its own drawing, measured to that wall's rake, and they are not swappable.
insert into public.shop_items (item_id, slot, price, min_level, active, sort, category) values
  ('nerdy-bed',          'bed',          80,  4, true, 240, 'furniture'),
  ('nerdy-desk',         'desk',         70,  4, true, 241, 'furniture'),
  ('nerdy-window',       'window',       60,  4, true, 242, 'furniture'),
  ('sport-bed',          'bed',         160, 11, true, 250, 'furniture'),
  ('sport-desk',         'desk',        140, 11, true, 251, 'furniture'),
  ('sport-window',       'window',      120, 11, true, 252, 'furniture'),
  ('emo-bed',            'bed',         200, 18, true, 260, 'furniture'),
  ('emo-desk',           'desk',        175, 18, true, 261, 'furniture'),
  ('emo-window',         'window',      145, 18, true, 262, 'furniture'),
  ('shelf-wood-left',    'shelf-left',    0,  1, true, 270, 'furniture'),
  ('shelf-wood-right',   'shelf-right',   0,  1, true, 271, 'furniture'),
  ('shelf-glossy-left',  'shelf-left',   60,  7, true, 272, 'furniture'),
  ('shelf-glossy-right', 'shelf-right',  60,  7, true, 273, 'furniture'),
  ('shelf-bracket-left', 'shelf-left',   90, 13, true, 274, 'furniture'),
  ('shelf-bracket-right','shelf-right',  90, 13, true, 275, 'furniture'),
  ('shelf-panel-left',   'shelf-left',  120, 19, true, 276, 'furniture'),
  ('shelf-panel-right',  'shelf-right', 120, 19, true, 277, 'furniture'),
  ('beanbag',            'beanbag',      90,  6, true, 280, 'furniture'),
  ('wall-plain',         'wall',          0,  1, true, 290, 'furniture'),
  ('wall-cloud',         'wall',         70,  5, true, 291, 'furniture'),
  ('wall-moons',         'wall',        100, 10, true, 292, 'furniture'),
  ('wall-mountains',     'wall',        140, 16, true, 293, 'furniture'),
  ('wall-stripes',       'wall',        170, 22, true, 294, 'furniture')
on conflict (item_id) do nothing;

-- Closet designs (2026-08-12): six of Megan's Tripo closets on the EXISTING
-- `door` slot. No slot dance — `door` has been in both the constraint and
-- mhq_equip's key list since S5v2, so six new pictures are just six rows.
-- ⚠️ These do NOT break "the door colours share one picture": that ruling is
-- about COLOURS (door-mint and door-coral are one drawing tinted, and must
-- stay that way). A patterned closet is a different piece of furniture that
-- happens to share the slot. Colour -> tint. Design -> its own file.
insert into public.shop_items (item_id, slot, price, min_level, active, sort, category) values
  ('closet-nerdy',   'door',  40,  3, true, 300, 'furniture'),
  ('closet-sport',   'door',  60,  7, true, 301, 'furniture'),
  ('closet-flower',  'door',  70, 10, true, 302, 'furniture'),
  ('closet-lines',   'door',  80, 13, true, 303, 'furniture'),
  ('closet-starry',  'door', 100, 16, true, 304, 'furniture'),
  ('closet-emo',     'door', 120, 20, true, 305, 'furniture')
on conflict (item_id) do nothing;


-- ============================================================
-- ============================================================
--  Grade 12 classes (migration-gr12-classes.sql)
--  Mirror of that migration's sections A to D, 12 Dec 2026: the class
--  label (students.cohort), the play-tester flag (students.tester), the
--  Grade 12 open switch (quests.open_gr12), homework per class
--  (assignments.cohort, one active row per class), the _mhq_cohort
--  helper, the 7 changed functions and the 7 new `_for` / admin ones.
--  The migration file is the one to run; this copy is for reading.
--  As for the rest of this file, it cannot rebuild the database alone
--  (assignments is created by migration-phase3.sql, not here).
-- ============================================================
-- ============================================================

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
