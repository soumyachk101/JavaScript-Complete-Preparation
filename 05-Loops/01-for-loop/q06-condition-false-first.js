/* =============================================================
   05-Loops / 01-for-loop / Q06
   ============================================================= */

// ---- QUESTION ----
// What happens if the loop condition is already false on the first check?

// ---- BEKKHA (Bangla) ----
// Body ek bar-o cholé na. for loop ke "pre-test loop" bole — age check, pore
// kaj. (do-while ulto: age kaj, pore check.)

// ---- CODE ----
let executionCount = 0;

for (let index = 10; index < 5; index++) {
  executionCount++;
  console.log("eta kokhono print hobe na");
}

console.log("body koy bar chollo:", executionCount);

// ---- OUTPUT ----
// body koy bar chollo: 0

// ---- UTTOR (short answer) ----
// Ek bar-o cholé na — for loop age condition check kore.
