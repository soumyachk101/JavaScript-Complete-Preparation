/* =============================================================
   07-Arrays / 02-add-and-remove / Q15
   ============================================================= */

// ---- QUESTION ----
// Run slice(1, 3) and splice(1, 2) on two identical arrays and compare what happens
// to the original array in each case.

// ---- EXPLANATION ----
// slice() = makes a COPY, the original stays safe, and it returns a new array.
// splice() = performs "surgery" - the original array itself changes, and it returns the removed items.
// A one-letter difference, but completely opposite behavior - a favorite interview question.
// Memory trick: "sPLICE" has a P = Permanently changes.
// In React or state management, slice is safe, while splice creates bugs if the array is shared.

// ---- CODE ----
const priceListForSlice = [100, 200, 300, 400];
const priceListForSplice = [100, 200, 300, 400];

const sliceResult = priceListForSlice.slice(1, 3);
console.log("slice(1, 3) returned ->", sliceResult);
console.log("Original after slice ->", priceListForSlice);

const spliceResult = priceListForSplice.splice(1, 2);
console.log("splice(1, 2) returned ->", spliceResult);
console.log("Original after splice ->", priceListForSplice);

console.log("Did slice mutate? ->", priceListForSlice.length !== 4);
console.log("Did splice mutate? ->", priceListForSplice.length !== 4);

// ---- OUTPUT ----
// slice(1, 3) returned -> [ 200, 300 ]
// Original after slice -> [ 100, 200, 300, 400 ]
// splice(1, 2) returned -> [ 200, 300 ]
// Original after splice -> [ 100, 400 ]
// Did slice mutate? -> false
// Did splice mutate? -> true

// ---- ANSWER ----
// slice copies and protects the original, splice permanently changes the original.
// Even though the return values can look similar, the side effects are completely different.
