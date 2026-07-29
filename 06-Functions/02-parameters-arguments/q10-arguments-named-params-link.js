/* =============================================================
   06-Functions / 02-parameters-arguments / Q10
   ============================================================= */

// ---- QUESTION ----
// In a sloppy-mode function, are the arguments object and the named parameters
// linked to each other?

// ---- BEKKHA (Bangla) ----
// Non-strict (sloppy) mode e simple function e arguments[0] ar prothom named
// parameter ekdom sync thake -- ekta change korle onnyota o change hoye jay.
// Strict mode e ei link kete jay, ar jodi function e default / rest /
// destructured parameter thake tahole o link thake na (tokhon function ta
// automatic "unmapped arguments" pay).
// Common bug: purono code e arguments[0] change kore parameter change korar asha
// kora, tarpor ekta default parameter add korar por sob chup chap bhenge jawa.
// Tai kokhono arguments ke likhte jeo na -- shudhu porte paro.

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

// ---- UTTOR (short answer) ----
// Sloppy mode e simple parameter ar arguments[index] ekdom linked thake.
// Strict mode ba default/rest parameter thakle link kete jay -- tai arguments e likhbe na.
