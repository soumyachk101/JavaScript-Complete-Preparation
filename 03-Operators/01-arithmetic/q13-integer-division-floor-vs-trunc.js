/* =============================================================
   03-Operators / 01-arithmetic / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you do integer division, and when do Math.floor and Math.trunc differ?

// ---- EXPLANATION ----
// JavaScript has no integer division operator, so you divide and then cut the
// decimal part.
// Math.floor rounds DOWN toward negative infinity; Math.trunc simply drops the
// decimals toward zero.
// For positive numbers they agree. For negative numbers they do not:
// Math.floor(-7 / 2) is -4 but Math.trunc(-7 / 2) is -3.
// Use Math.trunc for "how many whole items fit" and Math.floor when you need a
// consistent downward step, for example a grid or bucket index.

// ---- CODE ----
const divisionCases = [7 / 2, -7 / 2, 9 / 3, -0.5, 2.9];

for (const currentValue of divisionCases) {
  console.log(
    String(currentValue).padStart(5),
    "-> floor:", String(Math.floor(currentValue)).padStart(3),
    "| trunc:", String(Math.trunc(currentValue)).padStart(3),
    "| round:", String(Math.round(currentValue)).padStart(3),
    "| ceil:", Math.ceil(currentValue)
  );
}

// Practical: how many full boxes do these items fill?
const totalItems = 17;
const itemsPerBox = 5;
console.log("full boxes    :", Math.trunc(totalItems / itemsPerBox));
console.log("leftover items:", totalItems % itemsPerBox);
console.log("boxes needed  :", Math.ceil(totalItems / itemsPerBox));

// ---- OUTPUT ----
//   3.5 -> floor:   3 | trunc:   3 | round:   4 | ceil: 4
//  -3.5 -> floor:  -4 | trunc:  -3 | round:  -3 | ceil: -3
//     3 -> floor:   3 | trunc:   3 | round:   3 | ceil: 3
//  -0.5 -> floor:  -1 | trunc:   0 | round:   0 | ceil: -0
//   2.9 -> floor:   2 | trunc:   2 | round:   3 | ceil: 3
// full boxes    : 3
// leftover items: 2
// boxes needed  : 4

// ---- ANSWER ----
// Divide then cut: Math.trunc drops decimals toward zero, Math.floor always
// rounds down, and they differ for negative numbers.
