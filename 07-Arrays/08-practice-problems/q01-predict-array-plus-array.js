/* =============================================================
   07-Arrays / 08-practice-problems / Q01
   ============================================================= */

// ---- QUESTION ----
// Before running anything, predict what this prints:
//   console.log([1, 2] + [3]);
// Is the answer an array, a number, or something else entirely? Write your
// guess down first, then read the explanation.

// ---- EXPLANATION ----
// The + operator has no idea what an array is. It only knows numbers and strings.
// So it asks each operand for a primitive value first (the ToPrimitive step).
// For an array, that means valueOf() returns the array itself (not a primitive),
// so JavaScript falls back to toString(), and Array.prototype.toString() is just join(",").
// [1, 2] becomes "1,2" and [3] becomes "3", and since both sides are now strings,
// + concatenates them into "1,23".
// Trap: this never throws, so the wrong value quietly flows into the rest of your code.
// To actually join two arrays use concat() or spread.

// ---- CODE ----
const firstList = [1, 2];
const secondList = [3];

console.log("Step 1 - firstList ->", firstList);
console.log("Step 2 - secondList ->", secondList);

const plusResult = firstList + secondList;
console.log("Step 3 - firstList + secondList ->", plusResult);
console.log("Step 4 - typeof the result ->", typeof plusResult);

// The two hidden steps that produced that string:
console.log("Step 5 - String(firstList) ->", String(firstList));
console.log("Step 6 - firstList.toString() ->", firstList.toString());
console.log("Step 7 - firstList.join(',') ->", firstList.join(","));

// A few more results that stop being surprising once you know the rule:
console.log("Step 8 - [] + [] gives an empty string ->", JSON.stringify([] + []));
console.log("Step 9 - [1, 2] + 3 ->", [1, 2] + 3);
console.log("Step 10 - [5] * 2 is numeric because '5' converts cleanly ->", [5] * 2);

// The two correct ways to actually put two arrays together:
const concatenatedList = firstList.concat(secondList);
const spreadList = [...firstList, ...secondList];
console.log("Step 11 - concat() ->", concatenatedList);
console.log("Step 12 - spread ->", spreadList);

// ---- OUTPUT ----
// Step 1 - firstList -> [ 1, 2 ]
// Step 2 - secondList -> [ 3 ]
// Step 3 - firstList + secondList -> 1,23
// Step 4 - typeof the result -> string
// Step 5 - String(firstList) -> 1,2
// Step 6 - firstList.toString() -> 1,2
// Step 7 - firstList.join(',') -> 1,2
// Step 8 - [] + [] gives an empty string -> ""
// Step 9 - [1, 2] + 3 -> 1,23
// Step 10 - [5] * 2 is numeric because '5' converts cleanly -> 10
// Step 11 - concat() -> [ 1, 2, 3 ]
// Step 12 - spread -> [ 1, 2, 3 ]

// ---- ANSWER ----
// It prints the string "1,23", because + converts both arrays to strings via
// join(",") first. Use concat() or [...a, ...b] to really merge arrays.
