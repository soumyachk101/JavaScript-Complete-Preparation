/* =============================================================
   07-Arrays / 03-search-and-check / Q19
   ============================================================= */

// ---- QUESTION ----
// Detect whether an array of student roll numbers contains any duplicate by comparing
// the size of a Set built from it against the array length.

// ---- EXPLANATION ----
// A Set is a collection that doesn't allow duplicate values - each value appears only once.
// So if new Set(list).size !== list.length, you know duplicates exist.
// This trick runs in O(n) time, much faster than a nested loop's O(n^2).
// A Set also uses SameValueZero, so two NaN values are also considered duplicates.
// Trap: this doesn't work for object elements, because a Set matches by reference, not by value.

// ---- CODE ----
const uniqueRollNumbers = [101, 102, 103, 104];
const repeatedRollNumbers = [101, 102, 101, 103, 102];

function hasDuplicateValues(valueList) {
  return new Set(valueList).size !== valueList.length;
}

console.log("Step 1 - unique roll numbers:", uniqueRollNumbers);
console.log("Step 2 - set size vs length:", new Set(uniqueRollNumbers).size, "vs", uniqueRollNumbers.length);
console.log("Step 3 - has duplicates?", hasDuplicateValues(uniqueRollNumbers));

console.log("Step 4 - repeated roll numbers:", repeatedRollNumbers);
console.log("Step 5 - set size vs length:", new Set(repeatedRollNumbers).size, "vs", repeatedRollNumbers.length);
console.log("Step 6 - has duplicates?", hasDuplicateValues(repeatedRollNumbers));

console.log("Step 7 - the unique values only:", [...new Set(repeatedRollNumbers)]);

const nanReadings = [NaN, NaN, 5];
console.log("Step 8 - NaN counted once by Set:", new Set(nanReadings).size);
console.log("Step 9 - NaN duplicates detected?", hasDuplicateValues(nanReadings));

const objectRows = [{ id: 1 }, { id: 1 }];
console.log("Step 10 - look-alike objects treated as duplicates?", hasDuplicateValues(objectRows));

const objectIds = objectRows.map((row) => row.id);
console.log("Step 11 - compare their ids instead:", hasDuplicateValues(objectIds));

// ---- OUTPUT ----
// Step 1 - unique roll numbers: [ 101, 102, 103, 104 ]
// Step 2 - set size vs length: 4 vs 4
// Step 3 - has duplicates? false
// Step 4 - repeated roll numbers: [ 101, 102, 101, 103, 102 ]
// Step 5 - set size vs length: 3 vs 5
// Step 6 - has duplicates? true
// Step 7 - the unique values only: [ 101, 102, 103 ]
// Step 8 - NaN counted once by Set: 2
// Step 9 - NaN duplicates detected? true
// Step 10 - look-alike objects treated as duplicates? false
// Step 11 - compare their ids instead: true

// ---- ANSWER ----
// new Set(list).size !== list.length tells you the array has duplicates - an O(n) trick.
// This doesn't work for object arrays; you first need to map to some primitive key (like id).
