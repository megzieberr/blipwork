/* ============================================================
   DEBUG BUTTON, PLAY-TESTERS ONLY. TEMPORARY (Janko, 25 Dec 2026).
   ------------------------------------------------------------
   One tap answers the step on screen with the right answer, so a
   round can be checked without typing every sum. It presses the
   real keys and the real option, so marking runs as it always does.
   js/play.js loads this file only when the server says the login is
   a play-tester (state.tester): a learner never downloads it.
   TO REMOVE: delete this file and the "DEBUG BUTTON" block in
   js/play.js, bump CACHE in sw.js.
   ============================================================ */
import { el } from "./ui.js";

/* what is being answered now: the open step of a steps problem, or the
   question itself. null when it is done, or not a keypad / tap question. */
function current(root, q) {
  if (q.type !== "steps") {
    const box = root.querySelector(".q-input");
    return box && (q.type === "calc" || q.type === "mc") ? { kind: q.type, spec: q, box } : null;
  }
  const w = [...root.querySelectorAll(".q-step")].find(n => n.dataset.state !== "done");
  const spec = w && q.steps[+w.dataset.index];
  return spec && (spec.kind === "calc" || spec.kind === "mc") ? { kind: spec.kind, spec, box: w } : null;
}

function answer({ kind, spec, box }) {
  if (kind === "mc") {
    const btn = box.querySelectorAll(".q-options .opt")[spec.options.findIndex(o => o.correct)];
    if (btn) btn.click();
    return;
  }
  const keys = [...box.querySelectorAll(".kgrid .key")];
  const press = (label) => { const k = keys.find(b => b.textContent === label); if (k) k.click(); };
  for (let i = 0; i < 12; i++) press("⌫");              // clear what was typed
  const v = spec.dp == null ? spec.expected : Number(spec.expected.toFixed(spec.dp));
  for (const ch of String(Math.abs(v)).replace(".", ",")) press(ch);
  if (v < 0) press("±");
  const submit = box.querySelector(".key.submit");
  if (submit) submit.click();
}

export function mountDebugSkip(host, q) {
  const root = host.querySelector(".q"), row = root && root.querySelector(".help-row");
  if (!row || root.querySelector(".debug-skip") || !current(root, q)) return;
  const btn = el("button", "btn ghost small debug-skip", "🐞 Debug: right answer");
  btn.type = "button";
  btn.style.cssText = "display:block;width:100%;margin-top:9px";
  btn.addEventListener("click", () => {
    const now = current(root, q);
    if (now) answer(now);
    if (!current(root, q) || !root.querySelector(".feedback").hidden) btn.remove();
    else btn.scrollIntoView({ block: "nearest" });       // stays under the thumb for the next step
  });
  row.after(btn);
}
