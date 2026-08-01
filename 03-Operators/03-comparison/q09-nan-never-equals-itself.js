/* =============================================================
   03-Operators / 03-comparison / Q09
   ============================================================= */

// ---- QUESTION ----
// Why is NaN === NaN false?

// ---- EXPLANATION ----
// NaN means "the result of this computation is not a meaningful number". Two
// meaningless results are not necessarily the same meaningless result, so the
// IEEE 754 standard defines NaN as unequal to everything including itself.
// Every comparison operator returns false for NaN, and != returns true, which
// makes "value !== value" a working (if cryptic) NaN test.
// indexOf uses === internally, so it can never find a NaN; includes uses
// SameValueZero and can.

// ---- CODE ----
console.log("NaN === NaN :", NaN === NaN);
console.log("NaN == NaN  :", NaN == NaN);
console.log("NaN !== NaN :", NaN !== NaN);
console.log("NaN > NaN   :", NaN > NaN);
console.log("NaN <= NaN  :", NaN <= NaN);

// The self-inequality trick.
const suspiciousValue = Number("not a number");
console.log("value !== value ->", suspiciousValue !== suspiciousValue);
console.log("Number.isNaN    ->", Number.isNaN(suspiciousValue));

// indexOf cannot find NaN, includes can.
const measurementList = [1, NaN, 3];
console.log("indexOf(NaN) :", measurementList.indexOf(NaN));
console.log("includes(NaN):", measurementList.includes(NaN));
console.log("findIndex    :", measurementList.findIndex(Number.isNaN));

// A Set treats NaN as one single value (SameValueZero).
const uniqueValues = new Set([NaN, NaN, 1, 1]);
console.log("set size:", uniqueValues.size);

// ---- OUTPUT ----
// NaN === NaN : false
// NaN == NaN  : false
// NaN !== NaN : true
// NaN > NaN   : false
// NaN <= NaN  : false
// value !== value -> true
// Number.isNaN    -> true
// indexOf(NaN) : -1
// includes(NaN): true
// findIndex    : 1
// set size: 2

// ---- ANSWER ----
// NaN is defined as unequal to every value including itself, so use
// Number.isNaN (or includes) instead of === to detect it.
