/* =============================================================
   06-Functions / 02-parameters-arguments / Q10
   ============================================================= */

// ---- QUESTION ----
// In a sloppy-mode function, are the arguments object and the named parameters
// linked to each other?

// ---- EXPLANATION ----
// In non-strict (sloppy) mode, for a simple function, arguments[0] and the
// first named parameter stay perfectly in sync -- changing one changes the other.
// In strict mode this link is broken, and if the function has a default /
// rest / destructured parameter, the link is also broken (the function then
// automatically gets "unmapped arguments").
// Common bug: old code expects changing arguments[0] to update the parameter,
// then adding a default parameter silently breaks everything.
// So never write to arguments -- only read from it.

// ---- CODE ----
// SLOPPY mode, simple parameters -> linked both ways
function sloppyLink(userScore) {
  console.log("start -> userScore:", userScore, "| arguments[0]:", arguments[0]);
  userScore = 999;
  console.log("after changing userScore -> arguments[0]:", arguments[0]);
  arguments[0] = 111;
  console.log("after changing arguments[0] -> userScore:", userScore);
}
sloppyLink(50);

// STRICT mode -> link is broken
function strictNoLink(userScore) {
  "use strict";
  console.log("start -> userScore:", userScore, "| arguments[0]:", arguments[0]);
  userScore = 999;
  console.log("after changing userScore -> arguments[0]:", arguments[0]);
}
strictNoLink(50);

// Having ANY default parameter also breaks the link, even in sloppy mode
function defaultBreaksLink(userScore, bonusPoints = 0) {
  console.log("start -> userScore:", userScore, "| arguments[0]:", arguments[0]);
  userScore = 999;
  console.log("after changing userScore -> arguments[0]:", arguments[0], "| bonusPoints:", bonusPoints);
}
defaultBreaksLink(50);

// ---- OUTPUT ----
// start -> userScore: 50 | arguments[0]: 50
// after changing userScore -> arguments[0]: 999
// after changing arguments[0] -> userScore: 111
// start -> userScore: 50 | arguments[0]: 50
// after changing userScore -> arguments[0]: 50
// start -> userScore: 50 | arguments[0]: 50
// after changing userScore -> arguments[0]: 50 | bonusPoints: 0

// ---- ANSWER ----
// In sloppy mode, simple parameters and arguments[index] stay linked.
// In strict mode or with default/rest parameters, the link breaks -- don't write to arguments.
