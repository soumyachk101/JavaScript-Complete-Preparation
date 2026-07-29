/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q11
   ============================================================= */

// ---- QUESTION ----
// Use localeCompare() to sort strings the way a human expects, and use the
// numeric:true option so "item2" comes before "item10".

// ---- EXPLANATION ----
// localeCompare() compares two strings using language rules instead of raw code
// units, and it already returns a negative / zero / positive number - exactly the
// shape a comparator needs, so you can hand it straight to sort().
// With the option { numeric: true } any run of digits inside the string is compared
// as a number, which fixes the classic "item10 before item2" file-name problem.
// { sensitivity: "base" } makes it ignore case differences as well.
// Trap: localeCompare is slower than a plain comparator, so for a huge array
// build an Intl.Collator once and reuse its compare function.

// ---- CODE ----
const fileNames = ["item10", "item2", "item1", "item20", "item3"];

console.log("Step 1 - original fileNames ->", fileNames);
console.log("Step 2 - default sort() ->", [...fileNames].sort());

const naturalOrder = [...fileNames].sort(function (firstName, secondName) {
  return firstName.localeCompare(secondName, "en", { numeric: true });
});
console.log("Step 3 - localeCompare with numeric:true ->", naturalOrder);

const mixedCaseWords = ["pear", "Apple", "banana", "apple"];
const humanOrder = [...mixedCaseWords].sort(function (firstWord, secondWord) {
  return firstWord.localeCompare(secondWord, "en", { sensitivity: "base" });
});
console.log("Step 4 - localeCompare with sensitivity base ->", humanOrder);

console.log("Step 5 - raw return values ->",
  "item2".localeCompare("item10", "en", { numeric: true }),
  "item2".localeCompare("item10"));

const collator = new Intl.Collator("en", { numeric: true });
console.log("Step 6 - reusable Intl.Collator ->", [...fileNames].sort(collator.compare));

// ---- OUTPUT ----
// Step 1 - original fileNames -> [ 'item10', 'item2', 'item1', 'item20', 'item3' ]
// Step 2 - default sort() -> [ 'item1', 'item10', 'item2', 'item20', 'item3' ]
// Step 3 - localeCompare with numeric:true -> [ 'item1', 'item2', 'item3', 'item10', 'item20' ]
// Step 4 - localeCompare with sensitivity base -> [ 'Apple', 'apple', 'banana', 'pear' ]
// Step 5 - raw return values -> -1 1
// Step 6 - reusable Intl.Collator -> [ 'item1', 'item2', 'item3', 'item10', 'item20' ]

// ---- ANSWER ----
// localeCompare() already returns -1 / 0 / 1, so it plugs straight into sort();
// { numeric: true } makes embedded digits compare as numbers, fixing item2 vs item10.
