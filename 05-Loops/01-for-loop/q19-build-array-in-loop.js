/* =============================================================
   05-Loops / 01-for-loop / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you build a new array inside a for loop?

// ---- BEKKHA (Bangla) ----
// Khali array loop-er BAIRE banao, tarpor bhitore push koro.
// Bhitore banale prottek iteration-e reset hoye jabe ar sudhu shesh element
// thakbe.

// ---- CODE ----
const squareList = [];

for (let number = 1; number <= 5; number++) {
  squareList.push(number * number);
}

console.log("squareList:", squareList);
console.log("koyta element:", squareList.length);

// ---- OUTPUT ----
// squareList: [ 1, 4, 9, 16, 25 ]
// koyta element: 5

// ---- UTTOR (short answer) ----
// Array loop-er baire banao, bhitore push koro.
