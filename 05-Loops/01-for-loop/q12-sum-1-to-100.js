/* =============================================================
   05-Loops / 01-for-loop / Q12
   ============================================================= */

// ---- QUESTION ----
// Find the sum of all numbers from 1 to 100 using a for loop.

// ---- BEKKHA (Bangla) ----
// Ekta accumulator variable (totalSum) loop-er BAIRE banate hobe — bhitore
// banale prottek bar reset hoye jabe. Loop-e sudhu jog korte thakbo.

// ---- CODE ----
let totalSum = 0;

for (let number = 1; number <= 100; number++) {
  totalSum = totalSum + number;   // ba: totalSum += number
}

console.log("1 theke 100-er sum:", totalSum);

// Formula diye milye dekho: n * (n + 1) / 2
console.log("Formula diye:", (100 * 101) / 2);

// ---- OUTPUT ----
// 1 theke 100-er sum: 5050
// Formula diye: 5050

// ---- UTTOR (short answer) ----
// Accumulator loop-er baire rakho, bhitore += koro. Uttor 5050.
