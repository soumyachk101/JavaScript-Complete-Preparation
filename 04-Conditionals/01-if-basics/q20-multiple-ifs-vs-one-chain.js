/* =============================================================
   04-Conditionals / 01-if-basics / Q20
   ============================================================= */

// ---- QUESTION ----
// What is the difference between writing several separate `if` statements
// and writing one if / else if chain for the same set of conditions?

// ---- EXPLANATION ----
// Writing separate `if` statements means JS checks EACH one, and even after
// one is true, it still looks at the following ones.
// So multiple blocks can run - if marks is 95, all three grade lines print.
// In an else-if chain, once the first match is found, the rest are skipped -
// only one runs.
// Use a chain when the conditions are mutually exclusive.
// Use separate ifs when each check is independent (e.g. separate validations).

// ---- CODE ----
const studentMarks = 95;
console.log("studentMarks =", studentMarks);

console.log("--- Separate ifs: all of them get checked ---");
if (studentMarks >= 40) {
  console.log("Grade: Pass");
}
if (studentMarks >= 60) {
  console.log("Grade: First Division");
}
if (studentMarks >= 90) {
  console.log("Grade: Outstanding");
}

console.log("--- One chain: stops after the first match ---");
if (studentMarks >= 90) {
  console.log("Grade: Outstanding");
} else if (studentMarks >= 60) {
  console.log("Grade: First Division");
} else if (studentMarks >= 40) {
  console.log("Grade: Pass");
}

// ---- OUTPUT ----
// studentMarks = 95
// --- Separate ifs: all of them get checked ---
// Grade: Pass
// Grade: First Division
// Grade: Outstanding
// --- One chain: stops after the first match ---
// Grade: Outstanding

// ---- ANSWER ----
// Separate ifs all run, while an else-if chain only runs the first match.
// If you want a single answer, use a chain, otherwise multiple blocks may run by mistake.
