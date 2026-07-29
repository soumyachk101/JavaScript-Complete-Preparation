/* =============================================================
   05-Loops / 01-for-loop / Q15
   ============================================================= */

// ---- QUESTION ----
// Should you cache `array.length` in a variable before the loop?

// ---- BEKKHA (Bangla) ----
// Modern JS engine eta nije optimize kore, tai speed-er jonno dorkar nei.
// Kintu ekta jaygay dorkar — jodi loop-er bhitore array-te element ADD koro,
// tahole length barte thakbe ar loop kokhono thambe na.

// ---- CODE ----
const numberList = [1, 2, 3];

// Cached length — safe
const totalItems = numberList.length;
for (let index = 0; index < totalItems; index++) {
  numberList.push(numberList[index] * 10);   // array barche
}

console.log("Cached length diye:", numberList);
console.log("Loop thik moto thamlo, length:", numberList.length);

// ---- OUTPUT ----
// Cached length diye: [ 1, 2, 3, 10, 20, 30 ]
// Loop thik moto thamlo, length: 6

// ---- UTTOR (short answer) ----
// Speed-er jonno dorkar nei, kintu loop-er bhitore array bodlale cache koro.
