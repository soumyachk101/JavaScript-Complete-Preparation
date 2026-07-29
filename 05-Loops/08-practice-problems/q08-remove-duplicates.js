/* =============================================================
   05-Loops / 08-practice-problems / Q08
   ============================================================= */

// ---- QUESTION ----
// Remove duplicate values from an array.

// ---- EXPLANATION ----
// With a loop, keep a new array and check with includes() whether the
// value already exists. This is O(n^2), since includes searches the whole
// array each time. The simplest and fastest approach is
// [...new Set(list)] — a Set cannot hold duplicates. But remember a Set
// compares objects by REFERENCE, so two separate {a:1} objects both stay.

// ---- CODE ----
const numberList = [1, 2, 2, 3, 1, 4];

const uniqueViaLoop = [];
for (const currentNumber of numberList) {
  if (!uniqueViaLoop.includes(currentNumber)) {
    uniqueViaLoop.push(currentNumber);
  }
}

console.log("using a loop:", uniqueViaLoop);
console.log("using a Set:", [...new Set(numberList)]);

const objectList = [{ itemId: 1 }, { itemId: 1 }];
console.log("Set doesn't work for objects:", [...new Set(objectList)].length);

// ---- OUTPUT ----
// using a loop: [ 1, 2, 3, 4 ]
// using a Set: [ 1, 2, 3, 4 ]
// Set doesn't work for objects: 2

// ---- ANSWER ----
// [...new Set(list)] is the simplest; it compares objects by reference, so it won't dedupe them.
