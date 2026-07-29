/* =============================================================
   13-Async-Promises / 01-sync-vs-async / Q03
   ============================================================= */

// ---- QUESTION ----
// In what order do nested function calls start and finish?

// ---- EXPLANATION ----
// The stack is last-in, first-out. The call that started last is on top, so it
// is the first one to finish. Outer functions start first but end last, which
// is why logs come out in a mirrored pattern: start A, start B, start C, end C,
// end B, end A. The trap is reading the "end" logs as if they followed the
// same order as the "start" logs.

// ---- CODE ----
function innermostStep() {
  console.log("start innermostStep");
  console.log("end   innermostStep");
}

function middleStep() {
  console.log("start middleStep");
  innermostStep();
  console.log("end   middleStep");
}

function outerStep() {
  console.log("start outerStep");
  middleStep();
  console.log("end   outerStep");
}

outerStep();

const finishOrder = ["innermostStep", "middleStep", "outerStep"];
console.log("finish order (last in, first out):", finishOrder.join(" -> "));

// ---- OUTPUT ----
// start outerStep
// start middleStep
// start innermostStep
// end   innermostStep
// end   middleStep
// end   outerStep
// finish order (last in, first out): innermostStep -> middleStep -> outerStep

// ---- ANSWER ----
// Calls finish in reverse order of starting: the deepest function returns
// first, and the outermost one returns last.
