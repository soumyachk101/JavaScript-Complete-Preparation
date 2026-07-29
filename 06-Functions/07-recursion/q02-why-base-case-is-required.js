/* =============================================================
   06-Functions / 07-recursion / Q02
   ============================================================= */

// ---- QUESTION ----
// Why is a base case required, and what happens when the recursion steps right past it?

// ---- BEKKHA (Bangla) ----
// Base case na thakle ba base case miss hole recursion infinite hoye jay.
// Ekhane amra 2 kore komacchi; even number theke suru korle thik 0 te pouchai.
// Kintu odd number theke suru korle 0 ke skip kore -1, -3 ... chole jay.
// WHY: base case condition ta recursion er step er sathe match korte hobe.
// Common bug: `=== 0` likhe negative dike chole jaowa; `<= 0` likhle safe hoto.

// ---- CODE ----
function reachZero(currentValue, safetySteps) {
  if (currentValue === 0) {
    console.log("base case hit at 0");
    return;
  }
  if (safetySteps === 0) {
    console.log("safety stop! base case never hit, currentValue = " + currentValue);
    return;
  }
  console.log("currentValue = " + currentValue);
  reachZero(currentValue - 2, safetySteps - 1);
}

console.log("--- start from 6 (even, base case works) ---");
reachZero(6, 10);
console.log("--- start from 5 (odd, base case skipped) ---");
reachZero(5, 4);

// ---- OUTPUT ----
// --- start from 6 (even, base case works) ---
// currentValue = 6
// currentValue = 4
// currentValue = 2
// base case hit at 0
// --- start from 5 (odd, base case skipped) ---
// currentValue = 5
// currentValue = 3
// currentValue = 1
// currentValue = -1
// safety stop! base case never hit, currentValue = -3

// ---- UTTOR (short answer) ----
// Base case recursion ke thamay, ar seta step er sathe match korte hobe.
// `=== 0` er bodole `<= 0` likhle odd start eo safe thakto.
