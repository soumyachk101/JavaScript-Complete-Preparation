/* =============================================================
   05-Loops / 01-for-loop / Q15
   ============================================================= */

// ---- QUESTION ----
// Should you cache `array.length` in a variable before the loop?

// ---- EXPLANATION ----
// Modern JS engines already optimize this, so it isn't needed for speed.
// But there's one place it matters — if you ADD elements to the array inside
// the loop, the length keeps growing and the loop will never stop.

// ---- CODE ----
const numberList = [1, 2, 3];

// Cached length — safe
const totalItems = numberList.length;
for (let index = 0; index < totalItems; index++) {
  numberList.push(numberList[index] * 10);   // array is growing
}

console.log("Using cached length:", numberList);
console.log("Loop stopped correctly, length:", numberList.length);

// ---- OUTPUT ----
// Using cached length: [ 1, 2, 3, 10, 20, 30 ]
// Loop stopped correctly, length: 6

// ---- ANSWER ----
// Not needed for speed, but cache it if you modify the array inside the loop.
