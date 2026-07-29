/* =============================================================
   04-Conditionals / 01-if-basics / Q20
   ============================================================= */

// ---- QUESTION ----
// What is the difference between writing several separate `if` statements
// and writing one if / else if chain for the same set of conditions?

// ---- BEKKHA (Bangla) ----
// Alada alada if lekhle JS PROTTEK ta check kore, ekta true holeo pore-r gulo dekhe.
// Tai ekadhik block cholé jete pare - marks 95 hole tinta grade i chhape.
// else if chain-e prothom match pawar por-ei baki gulo skip hoy - matro ekta cholé.
// Jokhon condition gulo poroshpor-bahir (mutually exclusive), tokhon chain use koro.
// Jokhon protita check swadhin (jemon alada alada validation), tokhon alada if thik.

// ---- CODE ----
const studentMarks = 95;
console.log("studentMarks =", studentMarks);

console.log("--- Alada alada if: sob ta check hoy ---");
if (studentMarks >= 40) {
  console.log("Grade: Pass");
}
if (studentMarks >= 60) {
  console.log("Grade: First Division");
}
if (studentMarks >= 90) {
  console.log("Grade: Outstanding");
}

console.log("--- Ek chain: prothom match-er por thame ---");
if (studentMarks >= 90) {
  console.log("Grade: Outstanding");
} else if (studentMarks >= 60) {
  console.log("Grade: First Division");
} else if (studentMarks >= 40) {
  console.log("Grade: Pass");
}

// ---- OUTPUT ----
// studentMarks = 95
// --- Alada alada if: sob ta check hoy ---
// Grade: Pass
// Grade: First Division
// Grade: Outstanding
// --- Ek chain: prothom match-er por thame ---
// Grade: Outstanding

// ---- UTTOR (short answer) ----
// Alada if gulo sob cholé, else if chain-e sudhu prothom match ta cholé.
// Ekta i uttor chaile chain lekho, na hole bhul kore multiple block chole jabe.
