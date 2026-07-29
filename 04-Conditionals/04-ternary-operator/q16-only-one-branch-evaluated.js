/* =============================================================
   04-Conditionals / 04-ternary-operator / Q16
   ============================================================= */

// ---- QUESTION ----
// If both branches of a ternary contain function calls, are both functions
// executed or only one?

// ---- BEKKHA (Bangla) ----
// Sudhu ekta branch evaluate hoy, ontota lazy evaluation.
// Condition true hole sudhu true-branch cholé, false branch chhoy o hoy na.
// Ei karone expensive kaj ba side effect wala function safe thake.
// Proof: prottek function-e ekta console.log rakhle bujha jay ke chollo.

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

console.log("ekhon false diye:");
const otherReport = false ? loadFullReport() : loadShortReport();
console.log("otherReport =", otherReport);

// ---- OUTPUT ----
// isDetailedView = true
//   loadFullReport() actually ran
// reportData = full report
// ekhon false diye:
//   loadShortReport() actually ran
// otherReport = short report

// ---- UTTOR (short answer) ----
// Sudhu ek-ta branch evaluate hoy, onno branch-er function call-o hoy na.
