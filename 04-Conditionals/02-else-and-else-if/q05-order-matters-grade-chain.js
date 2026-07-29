/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q05
   ============================================================= */

// ---- QUESTION ----
// Why does putting the smallest condition first in a grade `else if` chain
// give the wrong grade for every student?

// ---- BEKKHA (Bangla) ----
// Chain-e order-i sob. Jodi `score >= 50` age likho, tahole 95 paoa student-o
// oi branch-e dhuke jabe, karon 95 >= 50 true.
// Result: sobai "Pass (D)" pabe, A/B/C kokhono chhapbe na.
// Thik niyom: boro theke choto (>= 90, >= 80, >= 70, >= 50) sajaite hobe.
// Ulta thakle unreachable branch toiri hoy kintu JS kono error dey na.

// ---- CODE ----
const studentScore = 95;
console.log("studentScore =", studentScore);

console.log("--- WRONG ORDER (choto theke boro) ---");
if (studentScore >= 50) {
  console.log("Grade D (pass)");
} else if (studentScore >= 70) {
  console.log("Grade C");
} else if (studentScore >= 80) {
  console.log("Grade B");
} else if (studentScore >= 90) {
  console.log("Grade A");
} else {
  console.log("Fail");
}

console.log("--- RIGHT ORDER (boro theke choto) ---");
if (studentScore >= 90) {
  console.log("Grade A");
} else if (studentScore >= 80) {
  console.log("Grade B");
} else if (studentScore >= 70) {
  console.log("Grade C");
} else if (studentScore >= 50) {
  console.log("Grade D (pass)");
} else {
  console.log("Fail");
}

// ---- OUTPUT ----
// studentScore = 95
// --- WRONG ORDER (choto theke boro) ---
// Grade D (pass)
// --- RIGHT ORDER (boro theke choto) ---
// Grade A

// ---- UTTOR (short answer) ----
// Choto condition age dile sobai sekhanei atke jay, upor-er grade kokhono ase na.
// Number-er chain sob somoy boro theke choto order-e likhte hoy.
