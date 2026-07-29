/* =============================================================
   04-Conditionals / 04-ternary-operator / Q16
   ============================================================= */

// ---- QUESTION ----
// If both branches of a ternary contain function calls, are both functions
// executed or only one?

// ---- EXPLANATION ----
// Only one branch is evaluated, this is sometimes called lazy evaluation.
// If the condition is true, only the true-branch runs, the false branch isn't touched at all.
// This is why an expensive operation or a function with side effects stays safe.
// Proof: putting a console.log in each function shows exactly which one ran.

// ---- CODE ----
function loadFullReport() {
  console.log("  loadFullReport() actually ran");
  return "full report";
}

function loadShortReport() {
  console.log("  loadShortReport() actually ran");
  return "short report";
}

const isDetailedView = true;
console.log("isDetailedView =", isDetailedView);

const reportData = isDetailedView ? loadFullReport() : loadShortReport();
console.log("reportData =", reportData);

console.log("now with false:");
const otherReport = false ? loadFullReport() : loadShortReport();
console.log("otherReport =", otherReport);

// ---- OUTPUT ----
// isDetailedView = true
//   loadFullReport() actually ran
// reportData = full report
// now with false:
//   loadShortReport() actually ran
// otherReport = short report

// ---- ANSWER ----
// Only one branch is evaluated, the other branch's function call doesn't run at all.
