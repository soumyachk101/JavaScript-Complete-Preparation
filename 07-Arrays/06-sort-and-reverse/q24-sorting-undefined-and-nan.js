/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q24
   ============================================================= */

// ---- QUESTION ----
// What does sort() do with undefined values and with NaN, and how do you write a
// comparator that survives both?

// ---- EXPLANATION ----
// undefined is a special case in the spec: sort() moves every undefined to the end of
// the array and never passes it to your comparator at all. Empty holes go even further
// back, after the undefined values.
// NaN gets no such protection. NaN - anything is NaN, and a comparator that returns
// NaN is treated as 0, so the engine thinks every pair ties and the order is junk.
// The fix is to test for the bad values first and give them a fixed rank, then fall
// back to normal subtraction for the real numbers.
// Trap: typeof NaN is "number", so a typeof check will not catch it - use
// Number.isNaN().

// ---- CODE ----
const withUndefined = [30, undefined, 5, undefined, 12];
const undefinedSorted = [...withUndefined].sort(function (firstValue, secondValue) {
  return firstValue - secondValue;
});
console.log("Step 1 - undefined is pushed to the end ->", undefinedSorted);

const seenByComparator = [];
[...withUndefined].sort(function (firstValue, secondValue) {
  seenByComparator.push([firstValue, secondValue]);
  return firstValue - secondValue;
});
console.log("Step 2 - comparator never received undefined ->", seenByComparator.every(function (pair) {
  return pair[0] !== undefined && pair[1] !== undefined;
}));

const withNaN = [30, NaN, 5, 12, NaN, 1];
const nanSorted = [...withNaN].sort(function (firstValue, secondValue) {
  return firstValue - secondValue;
});
console.log("Step 3 - plain subtraction with NaN ->", nanSorted);
console.log("Step 4 - because 30 - NaN is ->", 30 - NaN, "which sort reads as 0");
console.log("Step 5 - typeof NaN is ->", typeof NaN, "so use Number.isNaN ->", Number.isNaN(NaN));

function safeAscending(firstValue, secondValue) {
  const firstIsBad = firstValue === undefined || firstValue === null || Number.isNaN(firstValue);
  const secondIsBad = secondValue === undefined || secondValue === null || Number.isNaN(secondValue);
  if (firstIsBad && secondIsBad) {
    return 0;
  }
  if (firstIsBad) {
    return 1;
  }
  if (secondIsBad) {
    return -1;
  }
  return firstValue - secondValue;
}

const messyReadings = [30, NaN, 5, null, 12, undefined, 1];
console.log("Step 6 - messy readings ->", messyReadings);
console.log("Step 7 - safe comparator ->", [...messyReadings].sort(safeAscending));

const cleanFirst = messyReadings.filter(function (reading) {
  return typeof reading === "number" && !Number.isNaN(reading);
});
console.log("Step 8 - or drop the bad values before sorting ->", cleanFirst.sort(function (firstReading, secondReading) {
  return firstReading - secondReading;
}));

// ---- OUTPUT ----
// Step 1 - undefined is pushed to the end -> [ 5, 12, 30, undefined, undefined ]
// Step 2 - comparator never received undefined -> true
// Step 3 - plain subtraction with NaN -> [ 30, NaN, 5, 12, NaN, 1 ]
// Step 4 - because 30 - NaN is -> NaN which sort reads as 0
// Step 5 - typeof NaN is -> number so use Number.isNaN -> true
// Step 6 - messy readings -> [ 30, NaN, 5, null, 12, undefined, 1 ]
// Step 7 - safe comparator -> [ 1, 5, 12, 30, NaN, null, undefined ]
// Step 8 - or drop the bad values before sorting -> [ 1, 5, 12, 30 ]

// ---- ANSWER ----
// sort() always parks undefined at the end and hides it from the comparator, but NaN
// poisons subtraction into NaN (read as 0). Rank the bad values explicitly, or filter first.
