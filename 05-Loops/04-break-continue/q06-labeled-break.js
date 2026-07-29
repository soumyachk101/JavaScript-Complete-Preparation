/* =============================================================
   05-Loops / 04-break-continue / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you break out of BOTH loops in a nested loop?

// ---- BEKKHA (Bangla) ----
// Label use koro: loop-er age ekta naam dao (naam-er por colon), tarpor
// break labelName likho.
// Beshirbhag khetre-i eta chara-o kaj hoy — nested loop-ke function-e mure
// return korle aro porishkar (porer question dekho).

// ---- CODE ----
const productGrid = [
  ["pen", "book"],
  ["bag", "target-item"],
  ["shoe", "cap"],
];

let foundLocation = null;

searchLoop:
for (let rowIndex = 0; rowIndex < productGrid.length; rowIndex++) {
  for (let columnIndex = 0; columnIndex < productGrid[rowIndex].length; columnIndex++) {
    console.log("dekhchi:", productGrid[rowIndex][columnIndex]);

    if (productGrid[rowIndex][columnIndex] === "target-item") {
      foundLocation = { rowIndex, columnIndex };
      break searchLoop;              // duito loop-i thamlo
    }
  }
}

console.log("paoa gelo ekhane:", foundLocation);

// ---- OUTPUT ----
// dekhchi: pen
// dekhchi: book
// dekhchi: bag
// dekhchi: target-item
// paoa gelo ekhane: { rowIndex: 1, columnIndex: 1 }

// ---- UTTOR (short answer) ----
// labelName: for (...) { for (...) { break labelName; } }
