/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q16
   ============================================================= */

// ---- QUESTION ----
// What are the classic ways to sort without destroying the original array, and
// how shallow is the copy that [...list] and slice() give you?

// ---- EXPLANATION ----
// sort() always mutates, so the fix is to sort a copy instead of the original.
// [...list], list.slice() and Array.from(list) all produce a fresh top-level array,
// and sorting that leaves the original untouched.
// All three copies are shallow: the array is new, but the objects inside it are the
// same references, so editing a nested object still shows up in both arrays.
// Trap: const does not protect an array. const stops reassignment of the variable,
// it does nothing about sort() rearranging the contents in place.

// ---- CODE ----
const originalScores = [55, 12, 90, 7];

const spreadSorted = [...originalScores].sort(function (firstScore, secondScore) {
  return firstScore - secondScore;
});
console.log("Step 1 - spread copy sorted ->", spreadSorted);
console.log("Step 2 - original untouched ->", originalScores);

const sliceSorted = originalScores.slice().sort(function (firstScore, secondScore) {
  return secondScore - firstScore;
});
console.log("Step 3 - slice copy sorted descending ->", sliceSorted);
console.log("Step 4 - original still untouched ->", originalScores);

const fromSorted = Array.from(originalScores).sort(function (firstScore, secondScore) {
  return firstScore - secondScore;
});
console.log("Step 5 - Array.from copy sorted ->", fromSorted);
console.log("Step 6 - is the copy the same array as the original? ->", spreadSorted === originalScores);

const cartItems = [{ item: "pen", qty: 3 }, { item: "book", qty: 1 }];
const copiedCart = [...cartItems].sort(function (firstEntry, secondEntry) {
  return firstEntry.qty - secondEntry.qty;
});
copiedCart[0].qty = 99;
console.log("Step 7 - shallow copy shares the inner objects ->", cartItems[1].qty);

// ---- OUTPUT ----
// Step 1 - spread copy sorted -> [ 7, 12, 55, 90 ]
// Step 2 - original untouched -> [ 55, 12, 90, 7 ]
// Step 3 - slice copy sorted descending -> [ 90, 55, 12, 7 ]
// Step 4 - original still untouched -> [ 55, 12, 90, 7 ]
// Step 5 - Array.from copy sorted -> [ 7, 12, 55, 90 ]
// Step 6 - is the copy the same array as the original? -> false
// Step 7 - shallow copy shares the inner objects -> 99

// ---- ANSWER ----
// Sort a copy: [...list].sort(...), list.slice().sort(...) or Array.from(list).sort(...).
// The copy is shallow, so nested objects are still shared between both arrays.
