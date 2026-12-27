/* ============================================================
   QUESTION COMPONENTS + reactive help
   ------------------------------------------------------------
   mountQuestion(host, q, handlers) renders ONE question of any
   supported type, runs the interaction, and on the first commit:
     • reveals correct/wrong inline
     • on a wrong answer shows the worked CAPS solution
     • offers "Continue →" (correct) or "Try a similar one →" (wrong)
   Help is reactive only: a "Hint" nudge (requestable) and an
   "I'm lost" concept card (always available). Mastery loop and XP
   live in play.js, driven by the handlers below.

   handlers = { onResult(isCorrect, chosen), onContinue(), onSibling(), onLost() }

   q.type: "mc" | "reason" | "yesno" | "calc" | "tap" | "calcdo"
         | "steps" | "tapcross"                (General Trig, 2026-08-22)

   Two additions that any type can use (General Trig, 2026-08-22):
     q.reveal      — [html, html, …] teaching frames shown between the
                     prompt and the input; the input stays HIDDEN until
                     the last frame is up (q.revealMode "stack"|"replace")
     q.revealAfter — the same frames, held back until the answer is in:
                     they land inside the feedback panel. Added
                     2026-09-04 for the two recall cards that used to
                     print their own answer on the card above the
                     options (gtrig build-report finding F1). A card
                     that asks "which word is quadrant ④?" can now show
                     the wheel with the corners blank, and give the
                     filled-in wheel back as the confirmation.
     q.type "steps"— one question made of ordered sub-steps, each of
                     which is one existing input. See mountSteps() below.

   Stage 4 (2026-08-22) adds two things to `steps`, both additive:
     step.graph    — ANY engine spec, drawn INSIDE that step's wrapper
                     the moment the step is reached. This is how gt8
                     "draws the triangle after the quadrant pick": the
                     sketch cannot appear before the learner has
                     decided which quadrant it lives in. A `tapside`
                     step taps the NEAREST PRECEDING graph in the
                     chain, falling back to q.graph.
     step.kind
       "mcmulti"   — options that TOGGLE, plus a "Submit ✓" button;
                     `correct` is a sorted array of option indices.
                     gt13 uses it: "pick every denominator", which is
                     one answer made of several picks, not several
                     questions.

   f8 (2026-10-11, the jug round) adds two more, both additive:
     step.graphAfter — a diagram for a step's FEEDBACK side, drawn under
                     the step only once it is answered (the "?" in its
                     ring after "T0 or the end?", never before it).
     an mc step's option.note / option.why — the kind of thing the
                     option is: a pill on the tapped option (and on all
                     of them once the step is done), and the sentence a
                     miss on it shows in the step's hint box.

   f12 (2026-10-11, Build the timeline) adds one, additive:
     step.graphWide — draw this step's graph (and its graphAfter) at the
                     full card width, the size a question-level graph is
                     drawn. A step graph is capped at 280 px for gt8's
                     triangles; a timeline drawn that small loses the
                     label air its engine guarantees at a 360-px phone
                     (PHONE_360), and f12's pictures must read at the size
                     of the f13 timeline they build up to.

   f12 play-test (2026-10-11, her note: "only keep the paragraph and
   timeline the whole time") adds two QUESTION-level flags, both opt-in,
   both off by default (every other steps round renders as before):
     q.stepGraphPinned — every step.graph (and a step's graphAfter) is
                     drawn into ONE host, div.q-graph.q-step-graph.pinned,
                     right above the steps list, instead of inside its own
                     step. Each new picture REPLACES the one there (its
                     caption too); a step with no picture leaves it alone;
                     the host is born with the first picture. liveSvg /
                     liveSpec follow the pinned picture.
     q.collapseSteps — a step that is done folds to ONE line: its
                     question line (the prompt with its muted span dropped,
                     the last line of what is left), the ✓ mark, and the
                     answer that was taken. Everything else in the step
                     (options, pads, hint box, its own graph) is hidden by
                     CSS (.q-steps.collapse > .q-step.collapsed), never
                     removed: shoot_round.py and the harnesses read the DOM.
                     The line is a record, never a verdict.

   Grade 12 step problems (24 Dec 2026) add two STEP-level keys, both opt-in;
   a steps question where no step has `hints` behaves exactly as before:
     step.hints    — [html, …], 1 to 4 small hints for THIS step. The one
                     Hint button under the question then always serves the
                     step on screen: one hint per tap, in the step's own hint
                     box, and the count starts over at every new step. Opening
                     a hint is never a miss. A miss opens the next unopened
                     hint; when all are open it says so, calmly. A step without
                     `hints` in such a question uses its `hint` as a list of
                     one. (Not for kind "sketchfill", which writes its own
                     hint per side.)
                     The full question also stays at the top of the screen
                     (css .q-stay), and each new step is scrolled into view
                     whole, Submit key included.
     step.took     — what the folded line shows as the answer of a calc step
                     ("d = 1,5"), instead of the bare number at step.dp places.
   ============================================================ */
import { el, clear, xbarHtml, fracHtml, formulaHtml } from "./ui.js";

/* learner-HTML formatter for the question being mounted: x̄ fix always;
   stacked fractions when the quest asks for them (General Trig —
   q.stackFractions, set by play.js from the quest def). Module-level so
   mountSteps/mountReveal share it. */
let fmt = xbarHtml;
/* The worked-solution steps worth printing under "Answer: …". _shared.js's
   mc() gives every question a DEFAULT solution of [{ s: <the answer> }], so
   a pure-recall question used to print its answer twice — "Answer: X" and
   then X again as a lone step (the dice build's Finance session, 2026-08-23,
   crop finance-r0-01-r.png; app-wide, static play included). A single
   reason-less step whose text is just the answer is dropped; real working
   (2+ steps, a reason, or a different sentence) is untouched. */
const plain = x => String(x == null ? "" : x).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
function solSteps(q) {
  const sol = Array.isArray(q.solution) ? q.solution : [];
  if (sol.length === 1 && !sol[0].r && q.answerLabel != null && plain(sol[0].s) === plain(q.answerLabel)) return [];
  return sol;
}
import { renderGraph, computeBox } from "./engine/stats-graph.js";
import { renderTimeline, computeTimeline } from "./engine/timeline-graph.js";
import { renderVenn, computeVenn } from "./engine/venn-graph.js";
import { renderTree, computeTree } from "./engine/tree-graph.js";
import { renderTriangle, computeTriangle } from "./engine/triangle-graph.js";
import { renderSolid, computeSolid } from "./engine/solid-graph.js";
import { renderFunction } from "./engine/function-graph.js";
import { renderTrig, computeTrig } from "./engine/trig-graph.js";
import { renderAnalytic, computeAnalytic } from "./engine/analytical-graph.js";
import { renderPattern, computePattern } from "./engine/pattern-graph.js";
import { renderQuadTri, computeQuadTri } from "./engine/quadrant-triangle.js";
import { renderCircles } from "./engine/circle-chain.js";
import { renderRelation } from "./engine/relation-graph.js";
import { mountKeypad } from "./keypad.js";
import { mountTapcross, mountDoubleTick } from "./tapcross.js";
import { mountTokenpad, SLOT } from "./tokenpad.js";
import { checkStep } from "./steps-check.js";
import { mountCalculator } from "./calculator.js";
import { answerCorrect, fmtComma } from "./check.js";

const SVGNS = "http://www.w3.org/2000/svg";
function svgEl(tag, attrs) { const e = document.createElementNS(SVGNS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; }

/* ONE place that turns an engine spec into SVG markup. Lifted out of
   mountQuestion() (2026-08-22, stage 4) unchanged, so a `steps` sub-step
   carrying its own `graph` draws through exactly the same switch the
   question-level graph does — one renderer, no second list to keep in
   step with the engines. */
function renderSpec(spec) {
  return spec.type === "timeline" ? renderTimeline(spec) :
         spec.type === "venn"     ? renderVenn(spec) :
         spec.type === "tree"     ? renderTree(spec) :
         spec.type === "triangle" ? renderTriangle(spec) :
         spec.type === "solid"    ? renderSolid(spec) :
         spec.type === "function" ? renderFunction(spec) :
         spec.type === "trigg"    ? renderTrig(spec) :
         spec.type === "analytic" ? renderAnalytic(spec) :
         spec.type === "pattern"  ? renderPattern(spec) :
         spec.type === "quadtri"  ? renderQuadTri(spec) :
         spec.type === "circles"  ? renderCircles(spec) :
         spec.type === "relation" ? renderRelation(spec) :
         renderGraph(spec);
}

/* A growing list of small hints inside one hint box, one per open(). Shared by
   q.hints (the whole question) and step.hints (one step): same numbering, same
   button text. open() returns the new line, or null when all are showing. */
function hintStepper(box, btn, hints) {
  box.classList.add("hint-stepped");
  box.innerHTML = "";
  const tag = el("span", "tag", "HINT");
  const list = el("ol", "hint-steps");
  box.appendChild(tag); box.appendChild(list);
  let shown = 0;
  btn.disabled = false;
  btn.textContent = "💡 Hint";
  return {
    open() {
      if (shown >= hints.length) return null;
      const li = el("li", null, fmt(hints[shown]));
      list.appendChild(li);
      shown++;
      box.hidden = false;
      tag.textContent = `HINT ${shown} of ${hints.length}`;
      if (shown < hints.length) btn.textContent = `💡 Next hint ${shown + 1}/${hints.length}`;
      else { btn.textContent = "💡 All hints shown"; btn.disabled = true; }
      return li;
    },
  };
}
/* Step problems: the full question stays at the top while the steps scroll
   (css .q-stay, position: sticky). The mark above it says when it is really
   stuck: only then does it get a background, so it never looks like a box at
   rest. Same observer idea as play.js's floating calculator button. */
function keepQuestionInView(root) {
  const ask = root.querySelector(".q-prompt");
  if (!ask) return;
  root.classList.add("q-stay");
  if (!("IntersectionObserver" in window)) { ask.classList.add("stuck"); return; }
  const mark = el("div", "q-stay-mark");
  root.insertBefore(mark, ask);
  const io = new IntersectionObserver(([e]) => {
    if (!mark.isConnected) { io.disconnect(); return; }
    ask.classList.toggle("stuck", !e.isIntersecting && e.boundingClientRect.top < 0);
  });
  io.observe(mark);
}
const realHints = (hints) => (Array.isArray(hints) ? hints.filter(h => h != null && String(h).trim()) : []);

export function mountQuestion(host, q, handlers = {}) {
  // formulaHtml is now UNIVERSAL (her /go ruling, 2026-08-22 morning: "one
  // general no-wrap rule for expressions, applied everywhere") — every
  // question gets it. fracHtml (proper stacked fractions) stays opt-in per
  // quest via q.stackFractions, unchanged.
  // fracHtml (proper stacked fractions) is now UNIVERSAL too (WHOLE-APP
  // SWEEP, her ruling 2026-08-23: "all the fractions are proper fractions"
  // in every round) — q.stackFractions is kept as a no-op flag for history.
  fmt = (x => formulaHtml(fracHtml(xbarHtml(x))));
  clear(host);
  const root = el("div", "q");
  if (q.prompt) root.appendChild(el("p", "q-prompt", fmt(q.prompt)));

  // diagram / graph (stats charts or a finance timeline)
  let svgNode = null;
  if (q.graph) {
    const gw = el("div", "q-graph");
    const svg = renderSpec(q.graph);
    gw.innerHTML = svg + (q.graphCap ? `<div class="cap">${fmt(q.graphCap)}</div>` : "");
    svgNode = gw.querySelector("svg");
    root.appendChild(gw);
  }
  // multiple graphs side by side (e.g. comparing two box plots)
  if (Array.isArray(q.graphs) && q.graphs.length) {
    const row = el("div", "q-graphs");
    q.graphs.forEach(g => {
      const pane = el("div", "gpane");
      pane.innerHTML = (g.label ? `<div class="glabel">${g.label}</div>` : "") + renderGraph(g.spec || g);
      row.appendChild(pane);
    });
    root.appendChild(row);
  }

  const inputHost = el("div", "q-input");
  // teaching frames (q.reveal) sit between the prompt/diagram and the
  // input, and keep the input hidden until the last one is showing
  mountReveal(root, q, inputHost);
  root.appendChild(inputHost);

  // hint + I'm lost
  const hintBox = el("div", "hint-box"); hintBox.hidden = true;
  const helpRow = el("div", "help-row");
  const hintBtn = el("button", "btn ghost small", "💡 Hint");
  /* STEP-BY-STEP HINTS (Grade 12 rounds, 21 Dec 2026; additive, opt-in):
     q.hints = [step, step, …] opens ONE small step per tap, numbered, in
     a list that grows ("💡 Next hint 2/6"), so a learner takes only as
     much help as they need. A question without q.hints (every Grade 11
     round) keeps the single hint box exactly as before. */
  const hintSteps = realHints(q.hints);
  /* step.hints (header): the button belongs to the step on screen. mountSteps
     points stepHelp.open at that step's list each time a step is drawn. */
  const stepHelp = q.type === "steps" && (q.steps || []).some(s => realHints(s.hints).length)
    ? { btn: hintBtn, open: null } : null;
  if (stepHelp) {
    keepQuestionInView(root);
    hintBtn.addEventListener("click", () => stepHelp.open && stepHelp.open());
  } else if (hintSteps.length) {
    const stepper = hintStepper(hintBox, hintBtn, hintSteps);
    hintBtn.addEventListener("click", () => stepper.open());
  } else {
    hintBox.innerHTML = `<span class="tag">HINT</span>${fmt(q.hint) || "Work through the method step by step."}`;
    hintBtn.addEventListener("click", () => { hintBox.hidden = false; hintBtn.disabled = true; });
  }
  const lostBtn = el("button", "btn ghost small hbtn-lost", "🆘 I’m lost");
  lostBtn.addEventListener("click", () => handlers.onLost && handlers.onLost());
  helpRow.appendChild(hintBtn); helpRow.appendChild(lostBtn);

  const feedback = el("div", "feedback"); feedback.hidden = true;

  let answered = false;
  // soft === true: a steps chain that got to the end after a retry — scored as
  // not-clean (first answer counts) but shown calmly, never the red block
  // (her ruling 2026-08-22: "I actually skrikked when it turned red").
  function commit(isCorrect, chosen, soft = false) {
    if (answered) return;
    answered = true;
    handlers.onResult && handlers.onResult(isCorrect, chosen);

    hintBtn.style.display = "none";                 // hide hint once answered (kept the I'm-lost button)
    feedback.hidden = false;
    feedback.classList.add(isCorrect ? "good" : soft ? "soft" : "bad");
    let html = `<div class="fb-head">${isCorrect ? "✓ Correct!" : soft ? "Got there — one step needed a second go" : "✗ Not quite"}</div>`
      + (soft ? `<div class="fb-sub muted small">Let's do a similar one to lock it in.</div>` : "");
    if (q.answerLabel != null) html += `<div class="fb-answer"><b>Answer:</b> ${fmt(q.answerLabel)}</div>`;
    if (!isCorrect && solSteps(q).length) {
      html += `<div class="sol">` + solSteps(q).map(s =>
        `<div class="sol-step"><span class="s">${fmt(s.s)}</span>${s.r ? `<span class="r">${fmt(s.r)}</span>` : ""}</div>`).join("") + `</div>`;
    }
    // the CONFIRMING frames (q.revealAfter) — the same card q.reveal would
    // have shown before the input, kept back until the answer is in. Right
    // or wrong, the learner leaves the question holding the picture.
    // (named confirmFrames, not `confirm` — never shadow a window global
    // next to a template literal; that is how gt3 once printed [object Window])
    const confirmFrames = (Array.isArray(q.revealAfter) ? q.revealAfter : [])
      .filter(f => f != null && String(f).trim());
    if (confirmFrames.length) {
      html += `<div class="q-reveal q-reveal-after" style="margin:12px 0 0">`
        + confirmFrames.map(f => `<div class="reveal-frame">${fmt(f)}</div>`).join("") + `</div>`;
    }
    feedback.innerHTML = html;
    const foot = el("div", "fb-foot");
    const next = el("button", "btn primary", isCorrect ? "Continue →" : "Try a similar one →");
    next.addEventListener("click", () => (isCorrect ? handlers.onContinue : handlers.onSibling)());
    foot.appendChild(next);
    feedback.appendChild(foot);
    next.focus();
  }

  // ---- per-type input ----
  if (q.type === "mc" || q.type === "reason") {
    const opts = el("div", "q-options" + (q.layout === "grid2" ? " grid2" : ""));
    q.options.forEach((o, idx) => {
      const b = el("button", "opt", fmt(o.label));
      b.addEventListener("click", () => {
        if (answered) return;
        [...opts.children].forEach((x, i) => {
          x.disabled = true; if (q.options[i].correct) x.classList.add("is-correct");
          // f11 (2026-10-10): an option may carry a note (its car count, "2 cars"),
          // shown on EVERY button once the answer is in, right or wrong
          if (q.options[i].note != null) x.insertAdjacentHTML("beforeend", ` <span class="opt-note">${fmt(q.options[i].note)}</span>`);
        });
        b.classList.add(o.correct ? "is-correct" : "is-wrong");
        commit(!!o.correct, o.label);
      });
      opts.appendChild(b);
    });
    inputHost.appendChild(opts);
  }

  else if (q.type === "yesno") {
    const opts = el("div", "q-options yesno");
    [["Yes", true], ["No", false]].forEach(([label, val]) => {
      const b = el("button", "opt big", label);
      b.addEventListener("click", () => {
        if (answered) return;
        const ok = (val === !!q.yes);
        [...opts.children].forEach(x => x.disabled = true);
        b.classList.add(ok ? "is-correct" : "is-wrong");
        commit(ok, label);
      });
      opts.appendChild(b);
    });
    inputHost.appendChild(opts);
  }

  else if (q.type === "calc") {
    const kp = mountKeypad(inputHost, {
      unit: q.unit || "", allowNeg: !!q.allowNeg,
      onSubmit: (v) => {
        if (answered) return;
        if (!Number.isFinite(v)) return;          // ignore empty submit
        kp.disable();
        commit(answerCorrect(v, q.expected, { dp: q.dp, tol: q.tol }), fmtComma(v, q.dp));
      },
    });
  }

  // hands-on calculator task: the learner works the embedded Casio, then taps
  // "Check my answer". Correct → ✓ Continue. Wrong → a "Not quite" panel with
  // [Try again] (same task, fresh calculator) and [Show me the steps] → retry.
  else if (q.type === "calcdo") {
    if (q.task) inputHost.appendChild(el("p", "q-task", fmt(q.task)));
    const calcBox = el("div", "q-calc");
    inputHost.appendChild(calcBox);
    const checkRow = el("div", "q-check");
    const checkBtn = el("button", "btn primary big", "Check my answer");
    checkRow.appendChild(checkBtn);
    inputHost.appendChild(checkRow);

    const flags = { cleared: false, enteredStat: false, lastStat: null };
    const ms = a => a.slice().sort((x, y) => x - y).join(",");
    const calcApi = mountCalculator(calcBox, {
      setup: q.setup,
      onEvent(type, p) {
        if (type === "clear") flags.cleared = true;
        else if (type === "statMode") flags.enteredStat = true;
        else if (type === "stat") flags.lastStat = p;       // last value the learner computed (tok + value)
      },
    });

    function goalMet() {
      const g = q.goal, s = calcApi.state();
      if (g.type === "clear")    return flags.cleared;
      if (g.type === "freq")     return s.freqOn === !!g.on;
      if (g.type === "statMode") return flags.enteredStat || s.mode === "STAT";
      if (g.type === "data")     return ms(s.data.map(d => d.x)) === ms(g.expect);
      if (g.type === "stat") {
        const tol = g.tol == null ? 1e-6 : g.tol;
        return !!(flags.lastStat && flags.lastStat.tok === g.tok && flags.lastStat.value != null && Math.abs(flags.lastStat.value - g.value) <= tol);
      }
      return false;
    }
    const lockCalc = () => { calcBox.classList.add("locked"); checkBtn.disabled = true; hintBtn.style.display = "none"; };

    checkBtn.addEventListener("click", () => {
      if (answered) return;
      if (goalMet()) { lockCalc(); checkRow.remove(); commit(true, "calcdo"); return; }
      // wrong: lock this attempt (a retry re-mounts a fresh question), show the two-option panel
      answered = true;
      lockCalc();
      handlers.onWrong && handlers.onWrong();
      feedback.hidden = false; feedback.classList.add("bad");
      feedback.innerHTML = `<div class="fb-head">✗ Not quite</div><div class="fb-sub muted small">Have another go, or let me show you the steps.</div>`;
      const foot = el("div", "fb-foot");
      const again = el("button", "btn primary", "Try again");
      again.addEventListener("click", () => handlers.onRetry && handlers.onRetry());
      const show = el("button", "btn ghost", "Show me the steps");
      show.addEventListener("click", () => {
        show.remove();
        handlers.onSteps && handlers.onSteps();
        let html = "";
        if (q.answerLabel != null) html += `<div class="fb-answer"><b>Answer:</b> ${fmt(q.answerLabel)}</div>`;
        if (solSteps(q).length)
          html += `<div class="sol">` + solSteps(q).map(s => `<div class="sol-step"><span class="s">${fmt(s.s)}</span>${s.r ? `<span class="r">${fmt(s.r)}</span>` : ""}</div>`).join("") + `</div>`;
        feedback.insertBefore(el("div", "", html), foot);
      });
      foot.appendChild(again); foot.appendChild(show);
      feedback.appendChild(foot);
      again.focus();
    });
  }

  // ---- General Trig: a question made of ordered sub-steps ----
  else if (q.type === "steps") {
    mountSteps(inputHost, root, q, commit, svgNode, stepHelp);
  }

  // ---- General Trig: her quadrant cross, on its own ----
  else if (q.type === "tapcross") {
    if (q.tapHint) inputHost.appendChild(el("p", "q-tap-hint", fmt(q.tapHint)));
    const tc = mountTapcross(inputHost, {
      single: !!q.single, noRef: !!q.noRef, labels: !!q.labels,
      onSubmit(val) {
        if (answered) return;
        if (Array.isArray(val) && !val.length) return;      // nothing ticked yet — not an answer
        const ok = checkStep({ kind: "tapcross", correct: q.correct, alsoAccept: q.alsoAccept }, val);
        tc.disable();
        tc.reveal(Array.isArray(q.correct) ? q.correct : []);
        commit(ok, Array.isArray(val) ? val.join(",") : String(val));
      },
    });
  }

  else if (q.type === "tap" && svgNode && q.graph && q.graph.type === "quadtri") {
    if (q.tapHint) inputHost.appendChild(el("p", "q-tap-hint", fmt(q.tapHint)));
    addQuadTriHits(svgNode, computeQuadTri(q.graph), q.tap, (id) => {
      if (answered) return;
      commit(id === q.tap.correctId, id);
    });
  }

  else if (q.type === "tap" && svgNode && q.graph && q.graph.type === "timeline") {
    if (q.tapHint) inputHost.appendChild(el("p", "q-tap-hint", fmt(q.tapHint)));
    // f8 (2026-10-10): a spec with tapLabels is tapped on its AMOUNT labels
    // (two amounts can share one T); every other timeline keeps f4's tick bands
    const addHits = q.graph.tapLabels ? addTimelineLabelHits : addTimelineHits;
    addHits(svgNode, computeTimeline(q.graph), q.tap, (id) => {
      if (answered) return;
      commit(id === q.tap.correctId, id);
    });
  }

  else if (q.type === "tap" && svgNode && q.graph && q.graph.type === "venn") {
    if (q.tapHint) inputHost.appendChild(el("p", "q-tap-hint", fmt(q.tapHint)));
    addVennHits(svgNode, computeVenn(q.graph), q.tap, (id) => {
      if (answered) return;
      commit(id === q.tap.correctId, id);
    });
  }

  else if (q.type === "tap" && svgNode && q.graph && q.graph.type === "tree") {
    if (q.tapHint) inputHost.appendChild(el("p", "q-tap-hint", fmt(q.tapHint)));
    addTreeHits(svgNode, computeTree(q.graph), q.tap, (id) => {
      if (answered) return;
      commit(id === q.tap.correctId, id);
    });
  }

  else if (q.type === "tap" && svgNode && q.graph && q.graph.type === "triangle") {
    if (q.tapHint) inputHost.appendChild(el("p", "q-tap-hint", fmt(q.tapHint)));
    addTriangleHits(svgNode, computeTriangle(q.graph), q.tap, (id) => {
      if (answered) return;
      commit(id === q.tap.correctId, id);
    });
  }

  else if (q.type === "tap" && svgNode && q.graph && q.graph.type === "trigg") {
    if (q.tapHint) inputHost.appendChild(el("p", "q-tap-hint", fmt(q.tapHint)));
    addTrigHits(svgNode, computeTrig(q.graph), q.graph, q.tap, (id) => {
      if (answered) return;
      commit(id === q.tap.correctId, id);
    });
  }

  else if (q.type === "tap" && svgNode && q.graph && q.graph.type === "analytic") {
    if (q.tapHint) inputHost.appendChild(el("p", "q-tap-hint", fmt(q.tapHint)));
    addAnalyticHits(svgNode, computeAnalytic(q.graph), q.graph, q.tap, (id) => {
      if (answered) return;
      commit(id === q.tap.correctId, id);
    });
  }

  else if (q.type === "tap" && svgNode && q.graph && q.graph.type === "pattern") {
    if (q.tapHint) inputHost.appendChild(el("p", "q-tap-hint", fmt(q.tapHint)));
    addPatternHits(svgNode, computePattern(q.graph), q.tap, (id) => {
      if (answered) return;
      commit(id === q.tap.correctId, id);
    });
  }

  else if (q.type === "tap" && svgNode) {
    if (q.tapHint) inputHost.appendChild(el("p", "q-tap-hint", fmt(q.tapHint)));
    addBoxHits(svgNode, computeBox(q.graph), q.tap, (id) => {
      if (answered) return;
      commit(id === q.tap.correctId, id);
    });
  }

  root.appendChild(hintBox);
  root.appendChild(helpRow);
  root.appendChild(feedback);
  host.appendChild(root);
}


/* ------------------------------------------------------------
   REVEAL FRAMES  (q.reveal)
   ------------------------------------------------------------
   Her discovery rounds build an idea one beat at a time — the point
   rotating round the circle (round 1), the O-A-H table written in HER
   order (round 3). Each beat is a plain HTML frame (so a frame can
   hold an inline SVG); a "Next ▸" button walks them.

   The input is HIDDEN until the last frame is showing, which is the
   whole reason this lives here and not in a quest file: a learner
   can't answer a discovery question before the discovery has
   happened. "stack" (default) leaves the earlier frames on screen;
   "replace" swaps them.
   ------------------------------------------------------------ */
function mountReveal(root, q, inputHost) {
  const frames = Array.isArray(q.reveal) ? q.reveal.filter(f => f != null) : null;
  if (!frames || !frames.length) return null;
  const mode = q.revealMode === "replace" ? "replace" : "stack";

  const box = el("div", "q-reveal");
  box.dataset.mode = mode;
  root.appendChild(box);

  const nextBtn = el("button", "btn ghost small reveal-next", "Next \u25b8");
  nextBtn.type = "button";
  let shown = -1;

  function show(i) {
    if (mode === "replace") clear(box);
    const f = el("div", "reveal-frame", fmt(frames[i]));
    f.dataset.frame = String(i);
    box.appendChild(f);
    shown = i;
    box.dataset.frame = String(i);
    if (i >= frames.length - 1) { nextBtn.remove(); inputHost.hidden = false; }
  }
  nextBtn.addEventListener("click", () => { if (shown < frames.length - 1) show(shown + 1); });

  inputHost.hidden = frames.length > 1;
  show(0);
  if (frames.length > 1) root.appendChild(nextBtn);
  return box;
}

/* ------------------------------------------------------------
   STEPS  (q.type === "steps")
   ------------------------------------------------------------
   One question, several ordered sub-steps, each of which is one
   input the app already has (mc / tapcross / calc / tokenpad /
   tapside). This is her round-4/5/7/8/12/13 shape: pick the sign →
   pick the ratio → type the value.

   The rule that matters — FIRST ANSWER COUNTS. A step's first
   answer decides that step: right locks it and opens the next one;
   wrong shows THAT step's hint, flips the question to "not clean",
   and lets the learner retry the same step as often as they like.
   Retries are practice — they never change the verdict, and they
   never call onResult. Only the last step's success commits, with
   `clean` deciding ✓ Correct or ✗ Not quite (which is what shows
   her full solution + "Try a similar one").

   The harness reads the state off the DOM:
     .q[data-step]         index of the step now being answered
     .q[data-clean]        "1" while no step has been missed
     .q-step[data-kind]    the input this step uses
     .q-step[data-state]   "active" | "retry" | "done"
   ------------------------------------------------------------ */
function mountSteps(host, root, q, commit, svgNode, stepHelp = null) {
  const list = Array.isArray(q.steps) ? q.steps : [];
  /* f12 play-test (2026-10-11): the two opt-in flags (header). Both false
     for every other steps round, so every branch below that reads them
     falls through to the old code unchanged. */
  const pinned = q.stepGraphPinned === true, collapse = q.collapseSteps === true;
  const all = el("div", "q-steps" + (collapse ? " collapse" : ""));
  host.appendChild(all);

  let clean = true, idx = 0;
  root.dataset.step = "0";
  root.dataset.clean = "1";
  /* the sketch a `tapside` step taps: the NEAREST PRECEDING step graph,
     or the question-level one. Both are tracked as the chain unfolds,
     so gt8 (triangle drawn by step 2) and gt10 (triangle drawn above
     the whole chain) go through the same code. */
  let liveSvg = svgNode, liveSpec = q.graph || null;
  if (!list.length) return;

  /* q.stepGraphPinned: ONE picture host under the paragraph, above the
     steps list, born with the first picture (f12's step 1 has none). A new
     picture REPLACES what is there, caption and width included. */
  let pin = null;
  function pinPicture(spec, cap, wide) {
    if (!pin) { pin = el("div", ""); host.insertBefore(pin, all); }
    pin.className = "q-graph q-step-graph pinned" + (wide ? " wide" : "");
    pin.innerHTML = renderSpec(spec) + (cap ? `<div class="cap">${fmt(cap)}</div>` : "");
    liveSvg = pin.querySelector("svg");
    liveSpec = spec;
  }

  /* q.collapseSteps: the answer a done step took, as a learner reads it.
     mc → the tapped option's label (the right one); tokenpad → the chips
     placed, joined by the pad's thin space, inside their frame words when
     the pad is a frame ("8% p.a. then 12% p.a."); calc → the expected value
     with its unit. Any other kind has no one-line answer: the line is the
     question and its ✓. */
  function takenAnswer(step, given) {
    const k = step.kind;
    if (k === "mc") {
      const o = (step.options || [])[given] || (step.options || []).find(x => x.correct);
      return o ? String(o.label) : "";
    }
    if (k === "mcmulti") return (step.correct || []).map(j => ((step.options || [])[j] || {}).label).filter(x => x != null).join(", ");
    if (k === "tokenpad") {
      const raw = String(given != null ? given : step.expected != null ? step.expected : "");
      if (!Array.isArray(step.frame) || !Array.isArray(step.keys)) return raw;
      const toks = raw.split(" ").filter(x => x !== "");   // U+2009, the pad's thin space (literal, as js/tokenpad.js writes it)
      let t = 0;
      return step.frame.map(f => (f === SLOT ? (toks[t++] || "") : f)).join(" ");
    }
    if (k === "calc" && step.took != null) return String(step.took);
    if (k === "calc") return step.expected == null ? "" : fmtComma(step.expected, step.dp != null ? step.dp : null) + (step.unit ? ` ${step.unit}` : "");
    return "";
  }
  /* the question line: the prompt as drawn, its muted span(s) dropped, cut at
     its <br>s, the LAST line with words in it ("R3 000 deposit: which T?",
     not the "Where does each coin go?" header above it) */
  function questionLine(step) {
    const t = document.createElement("div");
    t.innerHTML = fmt(step.prompt || "");
    t.querySelectorAll(".muted").forEach(n => n.remove());
    const lines = [[]];
    [...t.childNodes].forEach(n => (n.nodeName === "BR" ? lines.push([]) : lines[lines.length - 1].push(n)));
    const keep = lines.filter(g => g.some(n => n.textContent.trim())).pop() || [];
    const out = el("span", "q-step-q");
    keep.forEach(n => out.appendChild(n));
    return out;
  }
  function collapseStep(step, w, badge, given) {
    const line = el("div", "q-step-line");
    line.appendChild(questionLine(step));
    const took = el("span", "q-step-took");      // the ✓ and the answer wrap as ONE piece
    took.appendChild(badge);
    const ans = takenAnswer(step, given);
    if (ans) {
      const pill = el("span", "q-step-ans", fmt(ans));
      if (step.kind === "mc" && pill.textContent.trim().length > 20) pill.classList.add("long");   // a sentence, not a number: it can wrap
      took.appendChild(pill);
    }
    line.appendChild(took);
    w.insertBefore(line, w.firstChild);
    w.classList.add("collapsed");
  }

  function miss(w, hintBox, why) {
    clean = false;
    root.dataset.clean = "0";
    w.dataset.state = "retry";
    w.dataset.retried = "1";
    hintBox.hidden = false;
    if (stepHelp) stepMiss(hintBox, why);
  }

  /* ---- step.hints (header): the hints of the step on screen ---- */
  let stepper = null;
  function mountStepHints(step, hintBox) {
    const own = realHints(step.hints);
    stepper = hintStepper(hintBox, stepHelp.btn, own.length ? own : [step.hint || "Work this step the way you were taught."]);
    const mine = stepper;
    stepHelp.open = () => showWhole(mine.open());
  }
  /* A miss opens the next hint. With every hint already open there is nothing
     new to open, so the line on top says what to do: a miss must never look
     like nothing happened. */
  function stepMiss(hintBox, why) {
    const li = stepper.open();
    let note = hintBox.querySelector(".step-miss");
    if (!note) { note = el("p", "step-miss"); hintBox.insertBefore(note, hintBox.firstChild); }
    note.innerHTML = (why ? `${fmt(why)} ` : "Not yet. ")
      + (li ? "This hint can help you:" : "All the hints are open. Read them again, then try once more.");
    showWhole(li || note);
  }
  /* Scroll just far enough to show all of a new step (its Submit key too), a
     new hint under the keypad, or the verdict; not at all when it is showing
     already. The question stays at the top (.q-stay), so "showing" starts
     below it. Too tall to fit: its top goes right under the question. */
  function showWhole(node) {
    if (!node || typeof node.getBoundingClientRect !== "function") return;
    const r = node.getBoundingClientRect(), vh = window.innerHeight || 0;
    const ask = root.querySelector(".q-prompt"), top = (ask ? ask.getBoundingClientRect().height : 0) + 8;
    let by = Math.max(0, r.bottom - (vh - 30));
    if (r.top - by < top) by = r.top - top;
    if (by) window.scrollTo(0, window.scrollY + by);
  }

  /* Bring a newly-revealed step into view (her phone, 2026-08-27: "nothing
     happened after I clicked submit and it took me a minute to realize I need
     to scroll down"). A steps question with a diagram is easily taller than a
     phone screen, so the next step is born below the fold and Submit looks
     broken — the worst possible reading, because the learner just answered
     correctly.

     Only scrolls when it actually needs to: a step already sitting in view is
     left alone, since an unasked-for jump is as disorientating as a missing
     one. Respects prefers-reduced-motion.

     `keep` (q.stepGraphPinned only, f12 2026-10-11): the pinned picture. A new
     step that is wholly on screen is left alone. Otherwise, when the picture's
     top AND the whole new step fit on the screen together, the scroll stops
     with the picture at the top, so the learner answers with the timeline in
     view (her note: "keep the paragraph and timeline the whole time"). When
     they do not fit, the usual rule below. */
  function bringIntoView(node, keep) {
    if (!node || typeof node.getBoundingClientRect !== "function") return;
    const TOP_GAP = 84;            // leaves the previous step's ✓ peeking above
    const r = node.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight || 0;
    let y = null;
    if (keep && typeof keep.getBoundingClientRect === "function") {
      const k = keep.getBoundingClientRect();
      if (r.top >= 0 && r.bottom <= vh) return;        // the whole step is showing
      if (r.bottom - (k.top - 8) <= vh) y = Math.max(0, window.scrollY + k.top - 8);
    }
    if (y == null) {
      if (r.top >= 0 && r.top <= vh - 160) return;      // enough of it is showing already
      y = Math.max(0, window.scrollY + r.top - TOP_GAP);
    }
    const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const from = window.scrollY;
    try { window.scrollTo({ top: y, behavior: still ? "auto" : "smooth" }); }
    catch { window.scrollTo(0, y); }                  // older engines: no options object
    /* ⚠️ NEVER TRUST THE SMOOTH SCROLL. It is animation-driven, and there are
       real environments where it silently does nothing — this project's own
       preview pane is one (requestAnimationFrame does not run there). A scroll
       that quietly fails to happen IS the bug this function exists to fix, so
       check shortly after and jump instead if nothing moved. */
    if (!still) setTimeout(() => {
      if (Math.abs(window.scrollY - from) < 2) window.scrollTo(0, y);
    }, 350);
  }

  /* `given` is the answer the step's input just took (an mc option index, the
     token pad's raw string); only q.collapseSteps reads it */
  function settle(i, w, given) {
    w.dataset.state = "done";
    const badge = el("span", "q-step-mark" + (w.dataset.retried === "1" ? " retried" : ""),
      w.dataset.retried === "1" ? "✓ after a retry" : "✓");   // soft, never a red cross (her ruling)
    if (collapse) collapseStep(list[i] || {}, w, badge, given);   // the ✓ rides in the one line
    else (w.querySelector(".q-step-prompt") || w).appendChild(badge);
    /* f8 (2026-10-11, the jug round): a step may carry a diagram for its
       FEEDBACK side, step.graphAfter, drawn under the step only once it is
       answered. f8's "Does the jug sit at T0 or at the end?" draws the
       timeline with the "?" in its ring AFTER the learner has said where the
       jug sits: step.graph would have drawn it with the question, and handed
       the answer over. Drawn through the same renderSpec as every graph. */
    const st = list[i] || {};
    if (st.graphAfter && pinned) pinPicture(st.graphAfter, st.graphAfterCap, st.graphWide);   // f12: the finished timeline, in the one host
    else if (st.graphAfter) {
      const ga = el("div", "q-graph q-step-graph q-step-after" + (st.graphWide ? " wide" : ""));
      ga.innerHTML = renderSpec(st.graphAfter) + (st.graphAfterCap ? `<div class="cap">${fmt(st.graphAfterCap)}</div>` : "");
      w.appendChild(ga);
    }
    if (i >= list.length - 1) {
      root.dataset.step = String(list.length);
      commit(clean, "steps", !clean);            // not clean → the SOFT verdict, not the red one
      /* the caller paints the verdict into .feedback during commit(); one tick
         later it has a height, so it can be scrolled to. Same reasoning as the
         step scroll — finishing the chain must never look like nothing
         happened either. */
      setTimeout(() => (stepHelp ? showWhole : bringIntoView)(root.querySelector(".feedback")), 0);
    } else {
      idx = i + 1;
      root.dataset.step = String(idx);
      renderStep(idx);
    }
  }

  function renderStep(i) {
    const step = list[i] || {};
    const w = el("div", "q-step");
    w.dataset.kind = step.kind || "";
    w.dataset.state = "active";
    w.dataset.index = String(i);
    w.appendChild(el("p", "q-step-prompt", fmt(step.prompt || "")));
    /* a step may carry its own diagram — it appears the moment the step
       is reached, never before (gt8: no triangle until the quadrant is
       picked, which is the whole teaching point) */
    if (step.graph && pinned) pinPicture(step.graph, step.graphCap, step.graphWide);   // f12: replaces the picture above the steps
    else if (step.graph) {
      const sg = el("div", "q-graph q-step-graph" + (step.graphWide ? " wide" : ""));
      sg.innerHTML = renderSpec(step.graph) + (step.graphCap ? `<div class="cap">${fmt(step.graphCap)}</div>` : "");
      w.appendChild(sg);
      liveSvg = sg.querySelector("svg");
      liveSpec = step.graph;
    }
    const shost = el("div", "q-step-input");
    w.appendChild(shost);
    const hintBox = el("div", "hint-box step-hint");
    hintBox.hidden = true;
    hintBox.innerHTML = `<span class="tag">HINT</span>${fmt(step.hint) || "Work this step the way you were taught."}`;
    w.appendChild(hintBox);
    if (stepHelp) mountStepHints(step, hintBox);
    all.appendChild(w);
    mountStepInput(step, i, w, shost, hintBox);
    /* NOT on step 0: the question has only just opened and the diagram above
       is the thing to read first. Scrolling on mount would hide it. */
    if (i > 0 && stepHelp) showWhole(w);
    else if (i > 0) bringIntoView(w, pinned ? pin : null);
  }

  function mountStepInput(step, i, w, shost, hintBox) {
    const busy = () => w.dataset.state === "done";

    if (step.kind === "mc") {
      const opts = el("div", "q-options" + (step.layout === "grid2" ? " grid2" : ""));
      /* f8 (2026-10-11, the jug round): an option may carry
           note — a short pill naming what KIND of thing it is ("a coin: in"),
                  the f11 .opt-note, added to the tapped option at once when
                  it is a miss, and to every option once the step is done;
           why  — the sentence a miss on THIS option shows in the step's hint
                  box ("That is a coin: money going in on its day."), ahead
                  of the step's own hint. Her rule: a wrong tap always says
                  which kind of thing was tapped, never just "no". */
      const noteOn = (x, o2) => {
        if (o2 && o2.note != null && !x.querySelector(".opt-note")) x.insertAdjacentHTML("beforeend", ` <span class="opt-note">${fmt(o2.note)}</span>`);
      };
      (step.options || []).forEach((o, oi) => {
        const b = el("button", "opt", fmt(o.label));
        b.addEventListener("click", () => {
          if (busy() || b.disabled) return;
          if (checkStep(step, oi)) {
            [...opts.children].forEach((x, k) => {
              x.disabled = true;
              if ((step.options[k] || {}).correct) x.classList.add("is-correct");
              noteOn(x, step.options[k]);
            });
            settle(i, w, oi);
          } else {
            // a wrong option greys out and STAYS out; the rest are still live
            b.disabled = true;
            b.classList.add("is-wrong");
            noteOn(b, o);
            if (stepHelp) { miss(w, hintBox, o.why); return; }
            hintBox.innerHTML = `<span class="tag">HINT</span>${o.why ? `${fmt(o.why)} ` : ""}${fmt(step.hint) || "Work this step the way you were taught."}`;
            miss(w, hintBox);
          }
        });
        opts.appendChild(b);
      });
      shost.appendChild(opts);
      return;
    }

    /* MULTI-PICK (gt13, "which expressions must we look at?"). One
       answer built from several taps, so nothing is marked until the
       learner presses Submit — a half-finished list is not a wrong
       answer, it is an unfinished one. */
    if (step.kind === "mcmulti") {
      const opts = el("div", "q-options mcmulti" + (step.layout === "grid2" ? " grid2" : ""));
      const on = new Set();
      const buttons = [];
      (step.options || []).forEach((o, oi) => {
        const b = el("button", "opt", fmt(o.label));
        b.dataset.idx = String(oi);
        b.addEventListener("click", () => {
          if (busy() || b.disabled) return;
          if (on.has(oi)) { on.delete(oi); b.classList.remove("is-on"); }
          else { on.add(oi); b.classList.add("is-on"); }
          submit.disabled = on.size === 0;
        });
        opts.appendChild(b);
        buttons.push(b);
      });
      shost.appendChild(opts);
      const submit = el("button", "btn primary mcmulti-submit", "Submit ✓");
      submit.type = "button";
      submit.disabled = true;
      submit.addEventListener("click", () => {
        if (busy() || submit.disabled) return;
        const chosen = [...on].sort((a, b2) => a - b2);
        if (checkStep(step, chosen)) {
          buttons.forEach((b, k) => {
            b.disabled = true;
            if ((step.correct || []).includes(k)) b.classList.add("is-correct");
          });
          submit.remove();
          settle(i, w);
        } else {
          // a wrong list clears, exactly like a wrong set of ticks on the cross
          on.clear();
          buttons.forEach(b => b.classList.remove("is-on"));
          submit.disabled = true;
          miss(w, hintBox);
        }
      });
      shost.appendChild(submit);
      return;
    }

    // her round-8 move: MAKE the two ticks (sign, interval), then tap the overlap
    if (step.kind === "doubletick") {
      // pass/finalPrompt strings reach the DOM straight from tapcross.js's
      // own innerHTML (it has no fmt of its own) — run them through fmt
      // here, at the one call site, same as every other q.*/step.* string
      const dt = mountDoubleTick(shost, {
        passes: (step.passes || []).map(p => ({ ...p, prompt: fmt(p.prompt) })),
        finalPrompt: fmt(step.finalPrompt), correct: step.correct,
        onMiss() { if (!busy()) miss(w, hintBox); },
        onSubmit(q) { if (busy()) return; if (checkStep(step, q)) { dt.disable(); settle(i, w); } },
      });
      return;
    }

    // her round-8 "USE the diagram": ONE keypad; each typed side is written onto
    // the sketch and the prompt moves to the next side; the pad goes away at the
    // end and the finished sketch stays for the ratio questions below it.
    if (step.kind === "sketchfill") {
      w.classList.add("q-sketchfill");
      const spec = JSON.parse(JSON.stringify(step.graph));
      spec.labels = { ...(spec.labels || {}) };
      const gbox = w.querySelector(".q-step-graph") || el("div", "q-step-graph");
      if (!gbox.parentNode) shost.appendChild(gbox);
      const draw = () => { gbox.innerHTML = renderSpec(spec); };
      draw();
      const fp = el("p", "sf-prompt", ""); shost.appendChild(fp);
      const padHost = el("div", "sf-pad"); shost.appendChild(padHost);
      const typed = {};
      let k = 0;
      let kp = null;
      const ask = () => {
        const f = step.fields[k];
        fp.innerHTML = fmt(f.prompt || `${f.key} = ?`);
        hintBox.innerHTML = `<span class="tag">HINT</span>${fmt(f.hint || step.hint) || ""}`;
        if (kp) { padHost.innerHTML = ""; }
        kp = mountKeypad(padHost, {
          unit: "", allowNeg: f.allowNeg !== false,
          onSubmit(v) {
            if (busy()) return;
            if (!Number.isFinite(v)) return;
            const ok = answerCorrect(v, f.expected, { dp: f.dp, tol: f.tol });
            if (!ok) { miss(w, hintBox); kp.clear(); return; }
            typed[f.key] = v;
            spec.labels[f.key] = (v < 0 ? "−" : "") + String(Math.abs(v)).replace(".", ",");   // onto the sketch
            draw();
            k += 1;
            if (k < step.fields.length) { hintBox.hidden = true; ask(); }
            else { padHost.remove(); fp.remove(); settle(i, w); }
          },
        });
      };
      ask();
      return;
    }

    if (step.kind === "tapcross") {
      const tc = mountTapcross(shost, {
        single: !!step.single, noRef: !!step.noRef, labels: !!step.labels,
        onSubmit(val) {
          if (busy()) return;
          // Submit with nothing ticked is an UNFINISHED answer, not a wrong
          // one — same rule the number pad already uses for an empty display
          if (Array.isArray(val) && !val.length) return;
          if (checkStep(step, val)) {
            tc.disable();
            tc.reveal(Array.isArray(step.correct) ? step.correct : []);
            settle(i, w);
          } else {
            miss(w, hintBox);
            tc.reset();                       // the ticks clear, ready for another go
          }
        },
      });
      return;
    }

    if (step.kind === "calc") {
      const kp = mountKeypad(shost, {
        unit: step.unit || "", allowNeg: !!step.allowNeg,
        maxDigits: step.maxDigits,          // undefined keeps the keypad's 6 (finance f12 asks for 9)
        onSubmit(v) {
          if (busy()) return;
          if (!Number.isFinite(v)) return;     // ignore an empty submit, same as a plain calc
          if (checkStep(step, v)) { kp.disable(); settle(i, w); }
          else { miss(w, hintBox); kp.clear(); }
        },
      });
      return;
    }

    if (step.kind === "tokenpad") {
      /* `keys` + `frame` turn the pad into the fill-the-equation builder
         (t2's sine-rule set-up, 2026-08-27). Absent, it is the original
         free-form reduction-formula pad the gtrig rounds use \u2014 same kind,
         same marking, so nothing in checkStep had to learn a new word. */
      const tp = mountTokenpad(shost, {
        sym: step.sym || "\u03b8",
        keys: step.keys || null,
        frame: step.frame || null,
        onSubmit(raw) {
          if (busy()) return;
          if (!raw) return;                    // ignore an empty submit
          if (checkStep(step, raw)) { tp.disable(); settle(i, w, raw); }
          else { miss(w, hintBox); tp.clear(); }
        },
      });
      return;
    }

    if (step.kind === "tapside") {
      // the nearest preceding sketch in the chain (a step's own graph),
      // falling back to the question-level one
      const tapSvg = liveSvg, tapSpec = liveSpec;
      if (!tapSvg || !tapSpec || tapSpec.type !== "quadtri") return;
      shost.appendChild(el("p", "q-tap-hint", fmt(step.tapHint || "Tap that side on the sketch.")));
      const geo = computeQuadTri(tapSpec);
      // a previous tapside step's hot-spots are cleared before this one
      // adds its own, so two chained taps can never leave stale targets
      // (or a stale "here was the answer" glow) stacked on one sketch
      tapSvg.querySelectorAll(".hit").forEach(h => h.remove());
      let lastWrong = null;
      addQuadTriHits(tapSvg, geo, { targets: step.targets }, (id, node) => {
        if (busy()) return;
        if (lastWrong) { lastWrong.classList.remove("show-wrong"); lastWrong = null; }
        if (checkStep(step, id)) {
          tapSvg.querySelectorAll(".hit").forEach(h => h.remove());
          // her p36 ③ habit: the value the learner just placed is WRITTEN
          // onto that side, so the sketch fills in as the chain runs
          if (step.placeLabel) placeSideLabel(tapSvg, geo, String(step.correct), step.placeLabel);
          settle(i, w);
        } else {
          node.classList.add("show-wrong");
          lastWrong = node;
          miss(w, hintBox);
        }
      }, { lock: false });
    }
  }

  renderStep(0);
}

/* ------------------------------------------------------------
   Write a value onto one side of a quadrant triangle, pushed
   OUTWARD from the triangle's centre so it never lies across the
   line it labels. Used by `tapside` steps that place the 1 and the
   t on her short-cut triangle (METHODS-trig J1/J2, p36).
   ------------------------------------------------------------ */
function placeSideLabel(svg, geo, sideId, text) {
  const sp = geo.sideMids[sideId];
  if (!sp) return;
  const cx = (geo.O.x + geo.F.x + geo.T.x) / 3, cy = (geo.O.y + geo.F.y + geo.T.y) / 3;
  const dx = sp.x - cx, dy = sp.y - cy, d = Math.hypot(dx, dy) || 1;
  const n = svgEl("text", {
    class: "qt-slab qt-placed", x: (sp.x + (dx / d) * 16).toFixed(1), y: (sp.y + (dy / d) * 16).toFixed(1),
    "text-anchor": "middle", "dominant-baseline": "middle",
  });
  n.textContent = text;
  svg.appendChild(n);
}

/* ------------------------------------------------------------
   Tappable sides of a quadrant triangle. Hot-spots at the three
   side midpoints, ids "adj" (the x-leg), "opp" (the y-leg) and
   "hyp" — the a / o / h she labels on p28. Positions come straight
   from the engine, so a target is always ON the side it names.
   opts.lock === false leaves the hits live after a tap (the steps
   type marks per step and wants a retry to be possible).
   ------------------------------------------------------------ */
function addQuadTriHits(svg, geo, tap, onPick, opts = {}) {
  const lock = opts.lock !== false;
  const targets = (tap && tap.targets) || ["opp", "adj", "hyp"];
  targets.forEach(id => {
    const sp = geo.sideMids[id];
    if (!sp) return;
    const node = svgEl("circle", { cx: sp.x, cy: sp.y, r: 18, class: "hit", "data-id": id });
    node.addEventListener("click", () => {
      if (node.classList.contains("locked")) return;
      if (lock) {
        svg.querySelectorAll(".hit").forEach(h => {
          h.classList.add("locked");
          if (h.dataset.id === tap.correctId) h.classList.add("show-correct");
        });
        if (id !== tap.correctId) node.classList.add("show-wrong");
      }
      onPick(id, node);
    });
    svg.appendChild(node);
  });
}

/* ------------------------------------------------------------
   Tappable regions over a box-and-whisker plot, positioned from
   the engine's resolved geometry. Regions: whiskerL (lowest 25%),
   box (the IQR), median, whiskerR (highest 25%).
   ------------------------------------------------------------ */
function addBoxHits(svg, geo, tap, onPick) {
  const { px, cy, bh, cap } = geo;
  const regions = {
    whiskerL: { x: px.min, w: px.q1 - px.min, h: cap, shape: "rect" },
    box:      { x: px.q1, w: px.q3 - px.q1, h: bh, shape: "rect" },
    median:   { x: px.med - 9, w: 18, h: bh, shape: "rect" },
    whiskerR: { x: px.q3, w: px.max - px.q3, h: cap, shape: "rect" },
  };
  const ids = tap.targets || ["whiskerL", "box", "median", "whiskerR"];
  // draw box/whiskers first, median last so it sits on top of the overlapping box
  ["whiskerL", "whiskerR", "box", "median"].filter(id => ids.includes(id)).forEach(id => {
    const r = regions[id];
    const node = svgEl("rect", { x: r.x, y: cy - r.h, width: Math.max(r.w, 1), height: r.h * 2, rx: 3, class: "hit", "data-shape": "fill", "data-id": id });
    node.addEventListener("click", () => {
      if (node.classList.contains("locked")) return;
      svg.querySelectorAll(".hit").forEach(n => {
        n.classList.add("locked");
        if (n.dataset.id === tap.correctId) n.classList.add("show-correct");
      });
      if (id !== tap.correctId) node.classList.add("show-wrong");
      onPick(id);
    });
    svg.appendChild(node);
  });
}

/* ------------------------------------------------------------
   Tappable nodes over a finance timeline. Each node T(t) gets a
   clickable band; id is the node index t. correctId is the node
   the question asks for (e.g. where the amount ends up).
   ------------------------------------------------------------ */
function addTimelineHits(svg, geo, tap, onPick) {
  const targets = tap.targets || geo.nodes.map(n => n.t);
  const half = geo.nodes.length > 1 ? (geo.nodes[1].x - geo.nodes[0].x) / 2 : 14;
  const top = 8, bot = geo.cy + 26;
  geo.nodes.filter(n => targets.includes(n.t)).forEach(n => {
    const node = svgEl("rect", { x: n.x - half + 2, y: top, width: Math.max(half * 2 - 4, 10), height: bot - top, rx: 6, class: "hit tl-hit", "data-id": String(n.t) });
    node.addEventListener("click", () => {
      if (node.classList.contains("locked")) return;
      svg.querySelectorAll(".hit").forEach(h => {
        h.classList.add("locked");
        if (Number(h.dataset.id) === tap.correctId) h.classList.add("show-correct");
      });
      if (n.t !== tap.correctId) node.classList.add("show-wrong");
      onPick(n.t);
    });
    svg.appendChild(node);
  });
}

/* ------------------------------------------------------------
   Tappable AMOUNT labels over a finance timeline (f8, 2026-10-10:
   "tap the total"). Two amounts can sit on one T, so the target is
   the money label, not the tick. Each label's hit box comes straight
   from the engine (geo.labels[k].hit), the same boxes verifyTimeline
   and verify-finance.html measure; id is the spec entry's `id`.
   ------------------------------------------------------------ */
function addTimelineLabelHits(svg, geo, tap, onPick) {
  const targets = tap.targets || geo.labels.map(lb => lb.id);
  geo.labels.filter(lb => lb.hit && targets.includes(lb.id)).forEach(lb => {
    const b = lb.hit;
    const node = svgEl("rect", { x: b.x, y: b.y, width: b.w, height: b.h, rx: 6, class: "hit tl-hit tl-lab-hit", "data-id": lb.id, role: "button", "aria-label": `${lb.text} at T${lb.t}` });
    node.addEventListener("click", () => {
      if (node.classList.contains("locked")) return;
      svg.querySelectorAll(".hit").forEach(h => {
        h.classList.add("locked");
        if (h.dataset.id === tap.correctId) h.classList.add("show-correct");
      });
      if (lb.id !== tap.correctId) node.classList.add("show-wrong");
      onPick(lb.id);
    });
    svg.appendChild(node);
  });
}

/* ------------------------------------------------------------
   Tappable Venn regions. Each region gets a circular hot-spot at
   the region's label anchor (verify guarantees that anchor is
   inside the correct region, so a tap is unambiguous). id = region.
   ------------------------------------------------------------ */
function addVennHits(svg, geo, tap, onPick) {
  const targets = tap.targets || (geo.one ? ["inside", "out"] : ["onlyA", "inter", "onlyB", "outside"]);
  const R = 22;
  targets.forEach(id => {
    const a = geo.anchors[id];
    if (!a) return;
    const node = svgEl("circle", { cx: a.x, cy: a.y, r: R, class: "hit", "data-id": id });
    node.addEventListener("click", () => {
      if (node.classList.contains("locked")) return;
      svg.querySelectorAll(".hit").forEach(h => {
        h.classList.add("locked");
        if (h.dataset.id === tap.correctId) h.classList.add("show-correct");
      });
      if (id !== tap.correctId) node.classList.add("show-wrong");
      onPick(id);
    });
    svg.appendChild(node);
  });
}

/* ------------------------------------------------------------
   Tappable triangle parts. mode "vertex": a hot-spot on each named
   vertex (id = vertex name). mode "side": a hot-spot at each side's
   midpoint (id = "AB" style, from the outline order). Geometry comes
   straight from the engine so the tap target is always on the shape.
   ------------------------------------------------------------ */
function addTriangleHits(svg, geo, tap, onPick) {
  const mode = tap.mode || "vertex";
  const spots = [];
  if (mode === "vertex") {
    (tap.targets || geo.poly).forEach(id => { if (geo.P[id]) spots.push({ id, x: geo.P[id].x, y: geo.P[id].y }); });
  } else {
    (tap.targets || Object.keys(geo.sideMids)).forEach(id => { if (geo.sideMids[id]) spots.push({ id, x: geo.sideMids[id].x, y: geo.sideMids[id].y }); });
  }
  spots.forEach(sp => {
    const node = svgEl("circle", { cx: sp.x, cy: sp.y, r: 18, class: "hit", "data-id": sp.id });
    node.addEventListener("click", () => {
      if (node.classList.contains("locked")) return;
      svg.querySelectorAll(".hit").forEach(h => {
        h.classList.add("locked");
        if (h.dataset.id === tap.correctId) h.classList.add("show-correct");
      });
      if (sp.id !== tap.correctId) node.classList.add("show-wrong");
      onPick(sp.id);
    });
    svg.appendChild(node);
  });
}

/* ------------------------------------------------------------
   Tappable points on a trig graph. Each marked point that carries
   an id (peak / trough / intersection / decoy) gets a circular
   hot-spot at its exact (X,Y) pixel; id is matched to correctId.
   ------------------------------------------------------------ */
function addTrigHits(svg, geo, spec, tap, onPick) {
  const targets = tap.targets || (spec.points || []).map(p => p.id).filter(x => x != null);
  (spec.points || []).forEach(p => {
    if (p.id == null || !targets.includes(p.id)) return;
    const node = svgEl("circle", { cx: geo.X(p.x), cy: geo.Y(p.y), r: 16, class: "hit", "data-id": String(p.id) });
    node.addEventListener("click", () => {
      if (node.classList.contains("locked")) return;
      svg.querySelectorAll(".hit").forEach(h => {
        h.classList.add("locked");
        if (h.dataset.id === String(tap.correctId)) h.classList.add("show-correct");
      });
      if (p.id !== tap.correctId) node.classList.add("show-wrong");
      onPick(p.id);
    });
    svg.appendChild(node);
  });
}

/* ------------------------------------------------------------
   Tappable tree leaves. Each leaf (one full outcome path) gets a
   clickable row band; id is the leaf index.
   ------------------------------------------------------------ */
/* ------------------------------------------------------------
   Tappable analytical-geometry parts. mode "point": a hot-spot on
   each plotted point (id = point.id). mode "seg": a hot-spot at the
   midpoint of each segment/line (id = seg.id). Pixel positions come
   straight from the engine transform so the target is always on the
   shape, even for a clipped full line.
   ------------------------------------------------------------ */
function addAnalyticHits(svg, geo, spec, tap, onPick) {
  const { X, Y } = geo;
  const spots = [];
  if ((tap.mode || "point") === "point") {
    (spec.points || []).forEach(p => {
      if (p.id == null || (tap.targets && !tap.targets.includes(p.id))) return;
      spots.push({ id: p.id, x: X(p.x), y: Y(p.y) });
    });
  } else {
    // place the hot-spot PART-WAY along the segment (0.62), not at its midpoint:
    // several lines can share a midpoint (e.g. all through the origin), but a point
    // along each one stays distinct because their directions differ.
    (spec.segs || []).forEach(sg => {
      if (sg.id == null || (tap.targets && !tap.targets.includes(sg.id))) return;
      const t = 0.62;
      spots.push({ id: sg.id, x: X(sg.a.x + (sg.b.x - sg.a.x) * t), y: Y(sg.a.y + (sg.b.y - sg.a.y) * t) });
    });
  }
  spots.forEach(sp => {
    const node = svgEl("circle", { cx: sp.x, cy: sp.y, r: 18, class: "hit", "data-id": String(sp.id) });
    node.addEventListener("click", () => {
      if (node.classList.contains("locked")) return;
      svg.querySelectorAll(".hit").forEach(h => {
        h.classList.add("locked");
        if (h.dataset.id === String(tap.correctId)) h.classList.add("show-correct");
      });
      if (sp.id !== tap.correctId) node.classList.add("show-wrong");
      onPick(sp.id);
    });
    svg.appendChild(node);
  });
}

/* ------------------------------------------------------------
   Tappable cells of a difference pyramid. Each target cell id
   ("t0", "d1_2", "d2_0", …) gets a hot-spot at its centre, sized
   to the cell. correctId is matched exactly.
   ------------------------------------------------------------ */
function addPatternHits(svg, geo, tap, onPick) {
  const targets = tap.targets || geo.cells.map((c) => c.id);
  geo.cells.filter((c) => targets.includes(c.id)).forEach((c) => {
    const node = svgEl("rect", { x: c.cx - c.w / 2 - 3, y: c.cy - c.h / 2 - 3, width: c.w + 6, height: c.h + 6, rx: 9, class: "hit", "data-id": c.id });
    node.addEventListener("click", () => {
      if (node.classList.contains("locked")) return;
      svg.querySelectorAll(".hit").forEach((h) => {
        h.classList.add("locked");
        if (h.dataset.id === tap.correctId) h.classList.add("show-correct");
      });
      if (c.id !== tap.correctId) node.classList.add("show-wrong");
      onPick(c.id);
    });
    svg.appendChild(node);
  });
}

function addTreeHits(svg, geo, tap, onPick) {
  const targets = tap.targets || geo.leaves.map((_, i) => i);
  const h = geo.rowH;
  geo.leaves.forEach((lf, i) => {
    if (!targets.includes(i)) return;
    const node = svgEl("rect", { x: lf.x - 14, y: lf.y - h / 2 + 2, width: geo.W - (lf.x - 14) - 4, height: h - 4, rx: 6, class: "hit", "data-id": String(i) });
    node.addEventListener("click", () => {
      if (node.classList.contains("locked")) return;
      svg.querySelectorAll(".hit").forEach(hh => {
        hh.classList.add("locked");
        if (Number(hh.dataset.id) === tap.correctId) hh.classList.add("show-correct");
      });
      if (i !== tap.correctId) node.classList.add("show-wrong");
      onPick(i);
    });
    svg.appendChild(node);
  });
}
