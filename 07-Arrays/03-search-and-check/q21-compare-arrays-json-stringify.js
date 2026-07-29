/* =============================================================
   07-Arrays / 03-search-and-check / Q21
   ============================================================= */

// ---- QUESTION ----
// Show why comparing two arrays with === always returns false, then compare them with
// JSON.stringify() and demonstrate the cases where that shortcut gives a wrong answer.

// ---- EXPLANATION ----
// An array is an object, so === compares by reference - two different arrays are never ===.
// JSON.stringify() turns both into strings, so [1,2] and [1,2] become the same string and compare equal.
// But this is a shortcut, not a complete solution - it gives wrong answers in many edge cases.
// Trap 1: both undefined and null become "null", so they look the same.
// Trap 2: NaN also becomes "null", and different orders give false (which is correct, but worth remembering).
// Trap 3: stringifying a large array is slow, and a circular reference throws an error.

// ---- CODE ----
const firstColorList = ["red", "green"];
const secondColorList = ["red", "green"];

console.log("Step 1 - first list:", firstColorList);
console.log("Step 2 - second list:", secondColorList);
console.log("Step 3 - firstColorList === secondColorList:", firstColorList === secondColorList);
console.log("Step 4 - same reference compared to itself:", firstColorList === firstColorList);

function areArraysEqualByJson(leftList, rightList) {
  return JSON.stringify(leftList) === JSON.stringify(rightList);
}

console.log("Step 5 - JSON compare equal lists:", areArraysEqualByJson(firstColorList, secondColorList));
console.log("Step 6 - JSON compare different order:", areArraysEqualByJson(["red", "green"], ["green", "red"]));
console.log("Step 7 - JSON compare different length:", areArraysEqualByJson([1, 2], [1, 2, 3]));

console.log("Step 8 - undefined vs null trap:", areArraysEqualByJson([undefined], [null]));
console.log("Step 9 - stringified undefined becomes:", JSON.stringify([undefined]));
console.log("Step 10 - NaN vs null trap:", areArraysEqualByJson([NaN], [null]));

const circularList = [1, 2];
circularList.push(circularList);
try {
  console.log("Step 11 - stringifying a circular array...");
  console.log(JSON.stringify(circularList));
} catch (compareError) {
  console.log("Step 12 - caught error:", compareError.message.split("\n")[0]);
}

// ---- OUTPUT ----
// Step 1 - first list: [ 'red', 'green' ]
// Step 2 - second list: [ 'red', 'green' ]
// Step 3 - firstColorList === secondColorList: false
// Step 4 - same reference compared to itself: true
// Step 5 - JSON compare equal lists: true
// Step 6 - JSON compare different order: false
// Step 7 - JSON compare different length: false
// Step 8 - undefined vs null trap: true
// Step 9 - stringified undefined becomes: [null]
// Step 10 - NaN vs null trap: true
// Step 11 - stringifying a circular array...
// Step 12 - caught error: Converting circular structure to JSON

// ---- ANSWER ----
// === compares an array's reference, so two different arrays are never ===.
// JSON.stringify() works for small simple arrays, but gives wrong results or errors with undefined/NaN/circular references.
