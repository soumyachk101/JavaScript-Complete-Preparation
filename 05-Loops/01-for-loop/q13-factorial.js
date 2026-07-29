/* =============================================================
   05-Loops / 01-for-loop / Q13
   ============================================================= */

// ---- QUESTION ----
// Calculate the factorial of a number (5! = 5 x 4 x 3 x 2 x 1) using a for loop.

// ---- BEKKHA (Bangla) ----
// Sum-er khetre accumulator 0 theke shuru hoy, kintu GUN-er khetre 1 theke.
// 0 theke shuru korle sob gun kore 0 hoye jabe — ei bhul-ta khub common.

// ---- CODE ----
function factorial(inputNumber) {
  let result = 1;                 // 0 noy!

  for (let multiplier = 2; multiplier <= inputNumber; multiplier++) {
    result = result * multiplier;
  }

  return result;
}

console.log("5! =", factorial(5));
console.log("0! =", factorial(0));   // 1 (definition onujayi)

// ---- OUTPUT ----
// 5! = 120
// 0! = 1

// ---- UTTOR (short answer) ----
// result = 1 theke shuru koro, tarpor prottek bar multiply koro.
