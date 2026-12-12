/* ============================================================
   API LAYER — one async interface, two interchangeable backends.
   Uses Supabase when js/supabase-config.js has keys; otherwise (or
   with ?local=1) the offline LocalBackend. Same method signatures,
   so nothing else in the app changes. ?local=0 switches a device back
   to the real backend — that link is the fix if a learner's phone ever
   lands in demo mode by accident.

   `api` IS the chosen backend object, so every method a backend
   exposes is available on `api` unchanged. Surface (both backends):
     auth/quests: listStudents(cohort), firstLogin, login, setPassword,
                  getState, submitQuest, logStruggle
                  (roster login, 2026-08-21 — self sign-up is gone;
                  listStudents is the picker payload, firstLogin sets a
                  password the first time / after a teacher reset)
                  GR12 CLASSES (2026-12-12): listStudents(cohort) — "gr12"
                    lists Grade 12 (mhq_list_students_for); no argument or
                    anything else is Grade 11 and makes the OLD no-argument
                    mhq_list_students call. Rows keep exactly {username,
                    display_name, has_password}; hidden rows and play-testers
                    are in neither list.
                  getState() carries two more keys: `cohort` ("gr11"|"gr12")
                    and `tester` (bool). openQuests is that class's open list
                    (a tester gets EVERY round, closed ones too) and
                    `assignment` is that class's homework. submitQuest grants
                    the homework box only for the learner's own class.
     blip:        buyItem(u,p,item,slot=1)  — item may be a cosmetic id
                    OR a food id ('soup','medicine','treat', or any of the
                    44 groceries added in S4)
                  equip(u,p,{equipped,colour,blipName,slot=1})
                  gallery
     Phase 2:     feed(u,p), care(u,p),
                  claimSecondBlip(u,p,name,colour)
     S4 food:     eatFood(u,p,item) — consumes one grocery from the pantry
                    and counts as today's feeding. Refuses soup/medicine/
                    treat (not_edible) and an empty stash (none_left).
     Phase 3:     pushSubscribe(u,p,sub), pushUnsubscribe(u,p,endpoint),
                  openBox(u,p)
                  — the two push methods are honest no-ops on the local
                    backend: ?local=1 has no push service to talk to, so
                    they return {ok:true, local:true} and the UI stays
                    hidden. openBox is fully mirrored, as everything else is.
     CQ bridge:   collectCq(u,p) — CQ-BRIDGE-PLAN.md Part 3. Supabase calls
                  the collect-cq EDGE FUNCTION (never mhq_credit_cq/
                  mhq_cq_link directly — those are service_role-only); the
                  local backend mirrors the same watermark maths against a
                  fake per-student CQ total. {ok, paid, gold} on success,
                  {ok:false, error} on auth / not_linked / cq_down.
     admin:       adminLogin, adminData, adminSetQuestOpen,
                  adminResetPassword, adminRemoveStudent,
                  adminResetProgress, adminResolveStruggle,
                  setTerm(pw,running)  (alias: adminSetTerm),
                  adminSetAssignment(pw,questId,due,note),
                  adminClearAssignment(pw),
                  adminSetAnnounce(pw,title,chapter) — snapshots the quest's
                    display title + chapter name onto the active assignment
                    so the send-push edge function can word the "📚 New
                    homework!" notification without js/config.js,
                  announceHomework(pw,cohort) — asks send-push to tell the
                    kids now. Returns {held:true} instead of sending when it
                    is outside 07:00–19:00 SA; the 07:00 cron job delivers
                    those. `cohort` picks the class (missing = "gr11").
                  The one-class calls above (adminSetQuestOpen,
                    adminSetAssignment, adminClearAssignment, adminSetAnnounce)
                    act on Grade 11 only since GR12 CLASSES. adminData is
                    unchanged and class-blind: never take homework from it.
     classes:     (GR12 CLASSES, 2026-12-12, migration-gr12-classes.sql D;
                  every `cohort`: "gr12" is Grade 12, anything else Grade 11)
                  adminClassData(pw) — { ok, students:[{id,cohort,tester}],
                    openGr12:{questId:bool}, assignments:{gr11:obj|null,
                    gr12:obj|null}, struggles:[{cohort,concept,count,
                    students}], dicePlays:{gr11:{chapterId:n},
                    gr12:{chapterId:n}} }; assignment obj = {questId, note,
                    assignedOn, dueOn, doneCount}. Testers are left out of
                    doneCount, struggles and dicePlays.
                  adminSetQuestOpenFor(pw,quest,open,cohort) — {ok} or
                    {ok:false,error:"unknown_quest"}. gr11 flips is_open,
                    gr12 flips open_gr12.
                  adminSetAssignmentFor(pw,questId,due,note,cohort) — {ok,
                    assignment:{questId,note,assignedOn,dueOn,cohort}};
                    errors "unknown_quest" | "quest_closed" (closed for THAT
                    class). Replaces only that class's homework.
                  adminClearAssignmentFor(pw,cohort) — {ok}.
                  adminSetAnnounceFor(pw,title,chapter,cohort) — {ok,updated};
                    updated is false when that class has no homework.
                  adminSetCohort(pw,studentId,cohort) — the Move button.
                    {ok:true,moved:true,from,cohort} | {ok:true,moved:false,
                    cohort} (already there) | {ok:false,error:
                    "no_such_student"}. Only the class label changes.
                  Every admin call also answers {ok:false,error:"auth"}.
     dice:        diceSave(u,p,chapter,save) — persist/clear the in-progress
                    round blob (resume checkpoint; save may be null to clear)
                  submitDice(u,p,chapter) — pays out the round. Takes NO xp;
                    the server recomputes it from the saved answeredCorrect[]
                    (DICE-PLAN.md "never names an amount"). getState()'s
                    payload additionally carries `dice`: { [chapterId]: {
                    plays, metKinds, save } }, and adminData()'s carries
                    `dicePlays`: { [chapterId]: totalPlaysAcrossClass }.
     exam focus:  examState(u,p) — the learner's whole exam-focus progress
                    map: { [questionId]: { partsOpened, completed,
                    completedAt } }. NOT part of getState()'s payload —
                    mhq_get_state is deliberately untouched by
                    EXAM-FOCUS-PLAN.md's build (see its migration's header).
                  examOpenPart(u,p,questionId,partId,totalParts) — records
                    one part reveal, idempotently; pays a flat, server-side
                    literal reward (js/config.js EXAM block) exactly once,
                    the moment a question's every part has been opened.
                    Takes NO xp/gold amount from the client, ever.
     fun functions: funfunState(u,p) — the learner's Fun Functions profile,
                    in EXACTLY the shape graph-quest's js/mount.js documents
                    for host.profile(): { ok, xp, quests: { [questId]: {
                    best (0..1 fraction), total, plays, done } },
                    met: { [questId]: { [skillId]: true } } }. NOT part of
                    getState()'s payload — mhq_get_state is deliberately
                    untouched by the mount build (brief D3; see
                    migration-funfun.sql's header for the copy-forward
                    reason).
                  funfunMet(u,p,questId,skillId) — records that a round KIND
                    was shown; returns the fresh profile. Pays nothing.
                    Only the qE quest's deal-each-kind-first rule calls it.
                  funfunSubmit(u,p,questId,answered) — pays out one finished
                    quest. Takes NO xp and NO score: `answered` is the
                    per-item record js/funfun/play.js builds ([{ i, skillId,
                    outcome: "full"|"hinted"|"half"|"wrong"|"skipped", xp }])
                    and the server recomputes both from it (the dice's
                    "never names an amount" rule). Returns { ok, xpAwarded,
                    goldAwarded, correct, total, passed, alreadyDone, xp,
                    gold, level, levelUp, levelInfo, best, plays }.
                  adminFunfun(pw) — { ok, plays: { [questId]:
                    classTotalPlays } } for the dashboard's 📈 chip.
     feedback:    sendFeedback(u,p,body,anon,context,snapshot) — one note from the
                    💬 button. ⚠️ `anon` true means the ROW KEEPS NOTHING
                    about the sender (NULL student_id, NULL display_name),
                    not that a name is hidden — see the header of
                    supabase/migration-feedback-papers.sql. Everyone still
                    authenticates: anonymous is about what is stored, never
                    about who may post. `context` (screen + question id,
                    e.g. "play:gt5") rides along either way — a question id
                    is not a person. Returns {ok} / {ok:false,error:"auth"
                    |"empty"}.
                    `snapshot` (2026-09-03) is the TEXT OF THE QUESTION that
                    was on the screen when the sheet opened, captured by
                    js/feedback.js's snapshotQuestion() and capped at 1800
                    client-side / 2000 server-side. The questions are
                    generated fresh per learner per tap, so a note about
                    "this one" was previously unrecoverable. It rides along
                    with an anonymous note too, on the same reasoning as
                    context: a question is content, not identity.
                    ⚠️ SIX args — supabase/migration-feedback-snapshot.sql
                    must be applied BEFORE this client ships, or the RPC
                    call fails against the old 5-argument function.
                  adminFeedback(pw) — { ok, unread, rows: [{id, name (already
                    "Anonymous" when anonymous), anon, context, snapshot
                    (null on an old note or a note with no question on
                    screen), body, createdAt, readAt}] }, newest first,
                    capped at 500.
                  adminFeedbackRead(pw,id,read) — set/clear read_at.
                  Since INBOX-PLAN.md (2026-10-04) every adminFeedback row
                    also carries status ("open"|"replied"|"fixed"|
                    "addressed"), reply, repliedAt, seenAt, and canReply
                    (true when the note still points at a learner on the
                    roster; false for anonymous AND for a named note whose
                    learner was removed, the rows a reply is refused on).
     inbox:       adminFeedbackReply(pw,id,status,reply) — her one outcome
                    per note; a later one replaces the earlier. "open" is
                    Undo (clears reply/repliedAt/seenAt). "replied" needs
                    text ({ok:false,error:"empty"}) and is refused on an
                    anonymous note ({ok:false,error:"anon"}). "fixed" /
                    "addressed" take optional text, but an anonymous note
                    NEVER stores any. Any outcome sets repliedAt, clears
                    seenAt (the dot comes back) and marks the note read.
                    Other errors: "auth" | "status" | "missing".
                  inbox(u,p) — { ok, unseen, rows: [{id, body, context,
                    createdAt, status, reply, repliedAt, seenAt}] }: the
                    caller's OWN notes that have an outcome, newest outcome
                    first, max 50. Never an open note, never another
                    learner's, never the snapshot.
                  inboxSeen(u,p) — { ok, seen } stamps seenAt on the
                    caller's unseen answered notes, which clears the dot.
                  supabase/migration-feedback-inbox.sql must be applied
                    BEFORE a client that calls these ships.
     papers:      listPapers(u,p) — { ok, papers: [{id,title,chapter,
                    sizeBytes,sort,createdAt}] }. Auth-gated, and it never
                    carries the storage path.
                  paperUrl(u,p,paperId) — { ok, url, title }. NOT an RPC:
                    the `papers` bucket is PRIVATE with no storage.objects
                    policies, so the paper-url EDGE FUNCTION (service role)
                    is the only route to a byte. The url is a 60-minute
                    signed link. The local backend does NOT mirror this —
                    it returns {ok:false, error:"local"} and the tab says
                    "Papers need the internet"; faking a signed URL offline
                    would misrepresent the one thing this feature is.
                  paperAdmin(pw,action,args) — the teacher's side, through
                    the paper-admin edge function. action "list" | "upload"
                    ({title,chapter,filename,b64}) | "remove" ({paper_id}).
                    Offline, "list" answers from the stub and the other two
                    refuse with {ok:false, error:"local"}.
   ============================================================ */
import { SupabaseBackend, hasSupabase } from "./supabase.js";

/* ?local=1 pins this device to the offline backend and remembers it. The switch
   has to work in BOTH directions: ?local=0 clears it again. Without that, any
   device that ever opened a testing link would be stuck in the demo world for
   good — real progress apparently gone, nothing saving — and the only cure
   would be devtools on the learner's own phone. */
function forceLocal() {
  try {
    const q = new URLSearchParams(location.search);
    if (q.has("local")) {
      const off = ["0", "false", "off", "no"];
      const v = (q.get("local") || "1").trim().toLowerCase();
      if (off.includes(v)) { localStorage.removeItem("mhq.forceLocal"); return false; }
      localStorage.setItem("mhq.forceLocal", "1");
      return true;
    }
    return localStorage.getItem("mhq.forceLocal") === "1";
  } catch { return false; }
}

const useLocal = !hasSupabase || forceLocal();

/* THE OFFLINE DEMO BACKEND IS ONLY FETCHED WHEN IT IS THE ONE IN USE
   (fix day Build 6, 2026-09-06). js/local-backend.js is 109 KB of demo
   data and mirrored RPCs; every learner on the real app was downloading
   it and never running a line of it. `await` at the top level of a module
   is fine here: this is a plain ES-module site with no build step, and
   every importer of `api` still gets the same const binding it always
   did, fully resolved before its own body runs. */
export const api = useLocal ? (await import("./local-backend.js")).LocalBackend : SupabaseBackend;
export const BACKEND = useLocal ? "local" : "supabase";
