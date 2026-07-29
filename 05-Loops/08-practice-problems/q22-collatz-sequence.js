/* =============================================================
   05-Loops / 08-practice-problems / Q22
   ============================================================= */

// ---- QUESTION ----
// Print the Collatz sequence for a number until it reaches 1.

// ---- BEKKHA (Bangla) ----
// Niyom: jor hole 2 diye bhag, bejor hole 3n + 1. Sob number-i shesh
// porjonto 1-e ashe (proman nei, kintu ekhono keu counter-example paini).
// Ei kaj-e while loop perfect, karon koto step lagbe ta AGE theke jana
// jay na. Trap: safety counter na dile, kono bhul condition-e infinite
// loop hoye jete pare.

// ---- CODE ----
let currentNumber = 6;
const sequenceList = [currentNumber];
let stepCount = 0;

while (currentNumber !== 1 && stepCount < 1000) {
  currentNumber = currentNumber % 2 === 0 ? currentNumber / 2 : 3 * currentNumber + 1;
  sequenceList.push(currentNumber);
  stepCount++;
}

console.log("Sequence:", sequenceList.join(" -> "));
console.log("Koto step laglo:", stepCount);

// ---- OUTPUT ----
// Sequence: 6 -> 3 -> 10 -> 5 -> 16 -> 8 -> 4 -> 2 -> 1
// Koto step laglo: 8

// ---- UTTOR (short answer) ----
// Jor -> n/2, bejor -> 3n+1; step ognito tai while loop, sathe safety counter.
