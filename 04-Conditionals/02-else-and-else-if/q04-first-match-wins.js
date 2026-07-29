/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q04
   ============================================================= */

// ---- QUESTION ----
// In an `if / else if` chain, if two conditions are both true, which branch
// actually runs?

// ---- BEKKHA (Bangla) ----
// Chain-e sudhu PROTHOM matching branch cholé, baki gulo skip hoy.
// Ekhane score = 95, tai `score >= 90` ar `score >= 80` duitai true.
// Kintu >= 90 age ase, tai oita cholé ar chain sekhanei sesh.
// Proman korte niche alada alada `if` diye same condition abar check korlam.
// Alada if hole duitai cholé, chain hole ekta cholé.

// ---- CODE ----
const examScore = 95;
console.log("examScore =", examScore);

if (examScore >= 90) {
  console.log("Chain branch 1: grade A");
} else if (examScore >= 80) {
  console.log("Chain branch 2: grade B");
} else {
  console.log("Chain branch 3: grade C");
}

console.log("Duita condition-i true kina:", examScore >= 90, examScore >= 80);

console.log("Ekhon alada alada if diye:");
if (examScore >= 90) {
  console.log("Separate if 1 chollo");
}
if (examScore >= 80) {
  console.log("Separate if 2 chollo");
}

// ---- OUTPUT ----
// examScore = 95
// Chain branch 1: grade A
// Duita condition-i true kina: true true
// Ekhon alada alada if diye:
// Separate if 1 chollo
// Separate if 2 chollo

// ---- UTTOR (short answer) ----
// Chain-e prothom je condition true, sudhu tar block cholé, baki gulo skip.
// Alada alada if likhle kintu prottekta condition alada bhabe check hoy.
