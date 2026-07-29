/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q01
   ============================================================= */

// ---- QUESTION ----
// What does [10, 9, 100, 25, 3].sort() return when you call sort() with no
// comparator function, and why is the result not what most people expect?

// ---- EXPLANATION ----
// By default, sort() does not compare numbers as numbers.
// It first converts each element to a String(), then compares them
// according to UTF-16 code units - meaning dictionary order, not size order.
// So 100 comes before 9, because the string "100" comes before the string "9".
// Trap: the mistake isn't noticeable on a small array, but it becomes a bug on large data.
// To sort numbers, you must always provide your own comparator.

// ---- CODE ----
const mixedNumbers = [10, 9, 100, 25, 3];

console.log("Step 1 - original mixedNumbers ->", mixedNumbers);

const defaultSortedNumbers = [...mixedNumbers].sort();
console.log("Step 2 - sort() with no comparator ->", defaultSortedNumbers);

const asStrings = mixedNumbers.map(function (currentNumber) {
  return String(currentNumber);
});
console.log("Step 3 - what sort() actually compares ->", asStrings);

const correctlySortedNumbers = [...mixedNumbers].sort(function (firstNumber, secondNumber) {
  return firstNumber - secondNumber;
});
console.log("Step 4 - sort() with a numeric comparator ->", correctlySortedNumbers);

// ---- OUTPUT ----
// Step 1 - original mixedNumbers -> [ 10, 9, 100, 25, 3 ]
// Step 2 - sort() with no comparator -> [ 10, 100, 25, 3, 9 ]
// Step 3 - what sort() actually compares -> [ '10', '9', '100', '25', '3' ]
// Step 4 - sort() with a numeric comparator -> [ 3, 9, 10, 25, 100 ]

// ---- ANSWER ----
// The default sort() compares elements as strings, so 100 comes before 9.
// For numbers, you must provide a comparator (firstNumber - secondNumber).
