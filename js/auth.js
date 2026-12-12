/* ============================================================
   ROSTER LOGIN (2026-08-21, CQ-BRIDGE-PLAN.md Part 1) — ported from Circle
   Quest's js/auth.js picker (READ-ONLY reference: circle-geometry-game/
   js/auth.js), restyled to Blipwork's Solo Leveling theme using the CSS
   classes already authored for this in css/styles.css (.login-search,
   .login-list, .login-name, .newtag) rather than inventing new ones.

   The teacher seeds the roster; there is no sign-up any more. A learner
   scrolls/searches to their name, then either sets a password (first time,
   or after a teacher reset — same screen, mhq_first_login) or enters it
   (mhq_login, unchanged). Once picked, the client uses that student's
   USERNAME for every subsequent call exactly as before — sessions, sync,
   admin are all untouched (CQ-BRIDGE-PLAN.md: "None of that changes").
   ============================================================ */
import { api } from "./api.js";
import { setSession } from "./session.js";
import { el, clear, pwToggle } from "./ui.js";

const errMsg = c => ({
  wrong_password: "That password isn’t right. Try again, or ask your teacher to reset it.",
  no_such_user: "Couldn’t find that name any more — ask your teacher.",
  too_short: "Use at least 4 characters for your password.",
  already_set: "Looks like a password is already set for that name — enter it instead.",
})[c] || "Something went wrong. Try again.";

/* Session-1 review rider (2026-08-21): the roster migration hides Megan's
   two test accounts from the picker (students.hidden = true), and a teacher
   on a fresh device has no `mhq.session` in localStorage to fall back on —
   so there is otherwise NO path into a hidden account. ?u=1 renders the
   classic username+password form instead, reachable by URL only (no link
   or hint anywhere in the UI). Composes with ?local=1 (?local=1&u=1) since
   each query param is read independently, same as api.js's forceLocal(). */
function wantsClassicLogin() {
  try { return new URLSearchParams(location.search).get("u") === "1"; }
  catch { return false; }
}

/* ============================================================
   WHICH CLASS IS THIS? (GR12 CLASSES, 2026-12-12, GR12-SETUP-SPEC.md R6)
   Copied in spirit from Circle Quest's js/auth.js (phase21). Grade 11 keeps
   the plain link; Grade 12 learners get ?class=gr12, and that choice is
   REMEMBERED in localStorage (key mhq.class), because the installed app
   opens the plain start URL. The link wins and is remembered; else the
   remembered value; else gr11. Anything unrecognised means gr11.

   This decides ONE thing only: which names the picker offers (and the small
   line in the login head). After login, everything reads the learner's own
   row on the server, so a wrong or missing ?class= can never put a learner
   on the other class's layout.
   ============================================================ */
const CLASS_KEY = "mhq.class";

export function cohortFromSearch(search) {
  try {
    const raw = new URLSearchParams(search || "").get("class");
    const v = String(raw || "").trim().toLowerCase();
    return v === "gr12" ? "gr12" : (v === "gr11" ? "gr11" : null);
  } catch { return null; }
}

export function currentCohort() {
  const fromLink = cohortFromSearch(typeof location === "undefined" ? "" : location.search);
  if (fromLink) {
    try { localStorage.setItem(CLASS_KEY, fromLink); } catch { /* private mode */ }
    return fromLink;
  }
  try {
    const saved = localStorage.getItem(CLASS_KEY);
    if (saved === "gr12" || saved === "gr11") return saved;
  } catch { /* private mode */ }
  return "gr11";
}

/* The small line under the name list swaps the class: it remembers the new
   class and rewrites ?class= in the address so a reload keeps it. Circle
   Quest also swaps its install file here; Blipwork has one manifest, so
   that step is left out. */
export function switchCohort(to) {
  const want = to === "gr12" ? "gr12" : "gr11";
  try { localStorage.setItem(CLASS_KEY, want); } catch { /* private mode */ }
  try {
    const u = new URL(location.href);
    u.searchParams.set("class", want);
    history.replaceState(history.state, "", u);
  } catch { /* the remembered value above still carries it */ }
  return want;
}

const headText = cohort => cohort === "gr12" ? "Grade 12 · homework" : "Grade 11 · homework";

export async function renderLogin(app, host) {
  clear(host);
  let cohort = currentCohort();
  const wrap = el("div", "login");
  wrap.innerHTML = `<div class="login-head"><div class="login-logo"><img src="assets/companion/blip-base-blue.webp" alt=""></div><div><h1>Blipwork</h1><p class="muted small">${headText(cohort)}</p></div></div>`;
  const headLine = wrap.querySelector(".login-head p");
  const body = el("div", "login-body");
  wrap.appendChild(body);
  host.appendChild(wrap);

  async function finishLogin(username, password, err, btn) {
    setSession(username, password);
    const ok = await app.refresh();
    if (!ok) { err.hidden = false; err.textContent = "Something went wrong. Try again."; btn.disabled = false; return; }
    // Room build §1 (her ruling): login lands in Blip's room, not the hub.
    app.go("blip");
  }

  function renderClassicLogin() {
    clear(body);
    body.appendChild(el("p", "login-prompt", "Log in"));
    const u = el("input", "login-input"); u.type = "text"; u.autocomplete = "off"; u.autocapitalize = "off";
    u.placeholder = "Username";
    body.appendChild(u);
    const p = el("input", "login-input"); p.type = "password"; p.autocomplete = "off";
    p.placeholder = "Password";
    body.appendChild(pwToggle(p));
    const err = el("p", "login-err"); err.hidden = true; body.appendChild(err);
    const btn = el("button", "btn primary big", "Log in");
    body.appendChild(btn);

    function showErr(m) { err.hidden = false; err.textContent = m; }

    async function submit() {
      const username = u.value.trim();
      const pw = p.value;
      if (!username || !pw) return showErr("Enter your username and password.");
      err.hidden = true; btn.disabled = true;
      try {
        const r = await api.login(username, pw);
        // R9: a row with no password yet (the play-tester's first login, or
        // after a teacher reset) answers needsReset: let them choose one.
        if (!r.ok && r.needsReset) return chooseClassicPassword(username);
        if (!r.ok) { btn.disabled = false; return showErr(errMsg(r.error || "wrong_password")); }
        return finishLogin(username, pw, err, btn);
      } catch { btn.disabled = false; showErr("Can’t reach the server."); }
    }
    btn.addEventListener("click", submit);
    [u, p].forEach(inp => inp.addEventListener("keydown", e => { if (e.key === "Enter") submit(); }));
    setTimeout(() => u.focus(), 50);
  }

  /* GR12 CLASSES R9 (2026-12-12): the classic form's first login. Calls the
     EXISTING api.setPassword (it only works while the row's password is
     empty), then the same finishLogin path a normal login takes. Same
     4-character rule and copy as the picker's first login. Passwords are
     NOT trimmed here, because the classic form's normal login sends the
     password exactly as typed. */
  function chooseClassicPassword(username) {
    clear(body);
    const back = el("button", "link-btn back", "← Back");
    back.addEventListener("click", renderClassicLogin);
    body.appendChild(back);
    body.appendChild(el("p", "login-prompt", username));
    body.appendChild(el("p", "muted small", "Choose a password (4+ characters)."));
    const p1 = el("input", "login-input"); p1.type = "password"; p1.autocomplete = "off";
    p1.placeholder = "New password";
    body.appendChild(pwToggle(p1));
    const p2 = el("input", "login-input"); p2.type = "password"; p2.autocomplete = "off";
    p2.placeholder = "Confirm password";
    body.appendChild(pwToggle(p2));
    const err = el("p", "login-err"); err.hidden = true; body.appendChild(err);
    const btn = el("button", "btn primary big", "Start");
    body.appendChild(btn);

    function showErr(m) { err.hidden = false; err.textContent = m; }

    async function submit() {
      const pw = p1.value;
      if (pw.length < 4) return showErr(errMsg("too_short"));
      if (pw !== p2.value) return showErr("The two passwords don’t match.");
      err.hidden = true; btn.disabled = true;
      try {
        const r = await api.setPassword(username, pw);
        if (!r.ok) { btn.disabled = false; return showErr(errMsg(r.error)); }
        return finishLogin(username, pw, err, btn);
      } catch { btn.disabled = false; showErr("Can’t reach the server."); }
    }
    btn.addEventListener("click", submit);
    [p1, p2].forEach(inp => inp.addEventListener("keydown", e => { if (e.key === "Enter") submit(); }));
    setTimeout(() => p1.focus(), 50);
  }

  if (wantsClassicLogin()) return renderClassicLogin();

  let students = [];
  try { students = await api.listStudents(cohort); }
  catch { body.appendChild(el("p", "login-err", "Can’t reach the server.")); return; }

  /* The small line under the name list (HER ANSWER 1, 12 Dec 2026): it names
     the OTHER class. Tapping it swaps the class, then redraws the list. */
  async function swapClass() {
    cohort = switchCohort(cohort === "gr12" ? "gr11" : "gr12");
    if (headLine) headLine.textContent = headText(cohort);
    try { students = await api.listStudents(cohort); }
    catch { clear(body); body.appendChild(el("p", "login-err", "Can’t reach the server.")); return; }
    pickName();
  }

  function pickName() {
    clear(body);
    body.appendChild(el("p", "login-prompt", "Who’s playing?"));
    const search = el("input", "login-search");
    search.type = "text";
    search.placeholder = "Search your name…";
    search.autocomplete = "off";
    search.autocapitalize = "off";
    body.appendChild(search);
    const list = el("div", "login-list");
    body.appendChild(list);
    const swap = el("button", "login-swap", cohort === "gr12" ? "Grade 11 learner? Tap here" : "Grade 12 learner? Tap here");
    swap.type = "button";
    swap.addEventListener("click", () => { swap.disabled = true; swapClass(); });
    body.appendChild(swap);

    function draw(filter) {
      clear(list);
      const f = (filter || "").trim().toLowerCase();
      students
        .filter(s => s.display_name.toLowerCase().includes(f))
        .forEach(s => {
          const b = el("button", "login-name");
          b.appendChild(document.createTextNode(s.display_name));
          if (!s.has_password) b.appendChild(el("span", "newtag", "new"));
          b.addEventListener("click", () => askPassword(s));
          list.appendChild(b);
        });
      if (!list.children.length) list.appendChild(el("p", "muted small", "No names match — check the spelling, or ask your teacher."));
    }
    search.addEventListener("input", () => draw(search.value));
    draw("");
    setTimeout(() => search.focus(), 50);
  }

  function askPassword(student) {
    clear(body);
    const isFirst = !student.has_password;
    const back = el("button", "link-btn back", "← Back");
    back.addEventListener("click", pickName);
    body.appendChild(back);
    body.appendChild(el("p", "login-prompt", student.display_name));
    body.appendChild(el("p", "muted small", isFirst ? "Choose a password (4+ characters)." : "Enter your password."));

    const p1 = el("input", "login-input"); p1.type = "password"; p1.autocomplete = "off";
    p1.placeholder = isFirst ? "New password" : "Password";
    body.appendChild(pwToggle(p1));
    let p2 = null;
    if (isFirst) {
      p2 = el("input", "login-input"); p2.type = "password"; p2.autocomplete = "off";
      p2.placeholder = "Confirm password";
      body.appendChild(pwToggle(p2));
    }

    const err = el("p", "login-err"); err.hidden = true; body.appendChild(err);
    const btn = el("button", "btn primary big", isFirst ? "Start" : "Log in");
    body.appendChild(btn);

    function showErr(m) { err.hidden = false; err.textContent = m; }

    async function submit() {
      const pw = p1.value.trim();
      if (isFirst) {
        if (pw.length < 4) return showErr(errMsg("too_short"));
        if (pw !== p2.value.trim()) return showErr("The two passwords don’t match.");
      } else if (!pw) {
        return showErr("Enter your password.");
      }
      err.hidden = true; btn.disabled = true;
      try {
        if (isFirst) {
          const r = await api.firstLogin(student.display_name, pw);
          if (!r.ok) {
            btn.disabled = false;
            // Race: someone else set this name's password between the list
            // loading and this submit (e.g. two tabs). Re-render as the
            // "enter your password" screen instead of a dead end.
            if (r.error === "already_set") { student.has_password = true; return askPassword(student); }
            return showErr(errMsg(r.error));
          }
          return finishLogin(r.username, pw, err, btn);
        } else {
          const r = await api.login(student.username, pw);
          if (!r.ok) { btn.disabled = false; return showErr(errMsg(r.error || "wrong_password")); }
          return finishLogin(student.username, pw, err, btn);
        }
      } catch { btn.disabled = false; showErr("Can’t reach the server."); }
    }
    btn.addEventListener("click", submit);
    [p1, p2].forEach(inp => inp && inp.addEventListener("keydown", e => { if (e.key === "Enter") submit(); }));
    setTimeout(() => p1.focus(), 50);
  }

  pickName();
}
