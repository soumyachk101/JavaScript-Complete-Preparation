/* =============================================================
   07-Arrays / 08-practice-problems / Q02
   ============================================================= */

// ---- QUESTION ----
// Predict the output before running:
//   console.log([10, 9, 100, 1].sort());
// Four plain numbers, no comparator. What order do they come back in?

// ---- EXPLANATION ----
// sort() with no comparator does not compare numbers as numbers.
// It converts every element to a string, then compares those strings by
// UTF-16 code unit, i.e. dictionary order, one character at a time.
// "1" < "10" < "100" < "9" because the first character decides: '1' (code 49)
// beats '9' (code 57), and only after a tie does it look at the next character.
// So the answer is [1, 10, 100, 9] - correct by the spec, wrong for your data.
// Trap: on [1, 2, 3] the default sort looks fine, so the bug hides until real numbers arrive.

// ---- CODE ----
const houseNumbers = [10, 9, 100, 1];

console.log("Step 1 - original houseNumbers ->", houseNumbers);

const defaultSorted = [...houseNumbers].sort();
console.log("Step 2 - sort() with no comparator ->", defaultSorted);

const asStrings = houseNumbers.map(function (currentNumber) {
  return String(currentNumber);
});
console.log("Step 3 - what sort() really compares ->", asStrings);
console.log("Step 4 - string comparison '100' < '9' ->", "100" < "9");
console.log("Step 5 - first char codes, '1' vs '9' ->", "1".charCodeAt(0), "9".charCodeAt(0));

const numericSorted = [...houseNumbers].sort(function (firstNumber, secondNumber) {
  return firstNumber - secondNumber;
});
console.log("Step 6 - sort() with a numeric comparator ->", numericSorted);

// A small array where the default sort accidentally looks right:
const misleadingList = [1, 2, 3];
console.log("Step 7 - default sort looks fine here ->", [...misleadingList].sort());

// Node 22 has toSorted(), which returns a new array and leaves the original alone:
console.log("Step 8 - toSorted() numeric ->", houseNumbers.toSorted(function (firstNumber, secondNumber) {
  return firstNumber - secondNumber;
}));
console.log("Step 9 - original still untouched ->", houseNumbers);

// ---- OUTPUT ----
// Step 1 - original houseNumbers -> [ 10, 9, 100, 1 ]
// Step 2 - sort() with no comparator -> [ 1, 10, 100, 9 ]
// Step 3 - what sort() really compares -> [ '10', '9', '100', '1' ]
// Step 4 - string comparison '100' < '9' -> true
// Step 5 - first char codes, '1' vs '9' -> 49 57
// Step 6 - sort() with a numeric comparator -> [ 1, 9, 10, 100 ]
// Step 7 - default sort looks fine here -> [ 1, 2, 3 ]
// Step 8 - toSorted() numeric -> [ 1, 9, 10, 100 ]
// Step 9 - original still untouched -> [ 10, 9, 100, 1 ]

// ---- ANSWER ----
// It prints [ 1, 10, 100, 9 ] because the default sort compares string forms.
// Always pass (firstNumber - secondNumber) when sorting numbers.
