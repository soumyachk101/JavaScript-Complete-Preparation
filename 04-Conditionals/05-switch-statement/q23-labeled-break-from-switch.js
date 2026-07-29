/* =============================================================
   04-Conditionals / 05-switch-statement / Q23
   ============================================================= */

// ---- QUESTION ----
// How can a labeled break inside a switch exit an outer loop directly?

// ---- BEKKHA (Bangla) ----
// Loop-er agey ekta label (jemon searchLoop:) boshiye dile take target kora jay.
// Tokhon switch-er bhitor theke break searchLoop; likhle puro loop-i sesh hoy.
// Ei bhabe extra flag variable rakhar dorkar pore na.
// Nested loop-e labeled break khub kaje lage, kintu beshi use korle code jotil hoy.

// ---- CODE ----
const matrixRows = [
  [1, 2, 3],
  [4, 99, 6],
  [7, 8, 9]
];

let foundAtRow = -1;
let foundAtColumn = -1;

searchLoop:
for (let rowIndex = 0; rowIndex < matrixRows.length; rowIndex++) {
  for (let columnIndex = 0; columnIndex < matrixRows[rowIndex].length; columnIndex++) {
    const currentValue = matrixRows[rowIndex][columnIndex];
    console.log("dekhchi value =", currentValue);
    switch (currentValue) {
      case 99:
        foundAtRow = rowIndex;
        foundAtColumn = columnIndex;
        console.log("99 pelam -> labeled break diye duito loop-i chharlam");
        break searchLoop;
      default:
        break;
    }
  }
}

console.log("foundAtRow =", foundAtRow, "| foundAtColumn =", foundAtColumn);

// ---- OUTPUT ----
// PLACEHOLDER

// ---- UTTOR (short answer) ----
// Loop-e label diye switch-er bhitor theke break labelName; likhle puro loop sesh hoy.
// Flag variable chhara nested loop theke sorasori bera jay.
