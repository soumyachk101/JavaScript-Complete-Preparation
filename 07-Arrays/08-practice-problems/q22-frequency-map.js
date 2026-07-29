/* =============================================================
   07-Arrays / 08-practice-problems / Q22
   ============================================================= */

// ---- QUESTION ----
// Count how many times each element appears in an array and return the result as
// a frequency map, e.g. ["a", "b", "a"] gives { a: 2, b: 1 }.

// ---- EXPLANATION ----
// reduce with an object accumulator is the standard answer: for each element,
// set counts[element] to its current count plus one, defaulting the missing case
// to 0 with `|| 0`.
// Without that default the first increment is undefined + 1, which is NaN, and
// every later increment stays NaN - a silent wrong answer, not a crash.
// Trap: plain-object keys are always strings, so the number 1 and the string "1"
// collide into one bucket, and a value like "toString" is an inherited property name.
// A Map avoids both problems: any key type, no prototype, and insertion order kept.
// Use the object form for JSON-friendly output, the Map form for correctness.

// ---- CODE ----
const letters = ["a", "b", "a", "c", "b", "a"];

const frequencyObject = letters.reduce(function (counts, currentLetter) {
  counts[currentLetter] = (counts[currentLetter] || 0) + 1;
  return counts;
}, {});
console.log("Step 1 - input ->", letters);
console.log("Step 2 - frequency object ->", frequencyObject);

// What the missing default would do:
const broken = {};
broken.a = broken.a + 1;
console.log("Step 3 - without the || 0 default ->", broken.a);

// The Map version, which keeps the key types intact:
function frequencyMap(itemList) {
  const counts = new Map();
  for (const currentItem of itemList) {
    counts.set(currentItem, (counts.get(currentItem) || 0) + 1);
  }
  return counts;
}

const mixedTypes = [1, "1", 1, true, "true"];
console.log("Step 4 - mixed types input ->", mixedTypes);
console.log("Step 5 - object keys collide ->", mixedTypes.reduce(function (counts, currentItem) {
  counts[currentItem] = (counts[currentItem] || 0) + 1;
  return counts;
}, {}));
console.log("Step 6 - Map keeps them separate ->", [...frequencyMap(mixedTypes).entries()]);

// Sorting the counts to find the top entries:
const sortedByCount = Object.entries(frequencyObject).sort(function (firstEntry, secondEntry) {
  return secondEntry[1] - firstEntry[1];
});
console.log("Step 7 - sorted by count, highest first ->", sortedByCount);

// A word counter is the same code with a split in front:
const sentence = "the quick brown fox jumps over the lazy dog the end";
const wordCounts = sentence.split(" ").reduce(function (counts, currentWord) {
  counts[currentWord] = (counts[currentWord] || 0) + 1;
  return counts;
}, {});
console.log("Step 8 - words appearing more than once ->", Object.entries(wordCounts).filter(function (entry) {
  return entry[1] > 1;
}));

console.log("Step 9 - empty input ->", JSON.stringify([].reduce(function (counts, currentItem) {
  counts[currentItem] = (counts[currentItem] || 0) + 1;
  return counts;
}, {})));

// ---- OUTPUT ----
// Step 1 - input -> [ 'a', 'b', 'a', 'c', 'b', 'a' ]
// Step 2 - frequency object -> { a: 3, b: 2, c: 1 }
// Step 3 - without the || 0 default -> NaN
// Step 4 - mixed types input -> [ 1, '1', 1, true, 'true' ]
// Step 5 - object keys collide -> { '1': 3, true: 2 }
// Step 6 - Map keeps them separate -> [ [ 1, 2 ], [ '1', 1 ], [ true, 1 ], [ 'true', 1 ] ]
// Step 7 - sorted by count, highest first -> [ [ 'a', 3 ], [ 'b', 2 ], [ 'c', 1 ] ]
// Step 8 - words appearing more than once -> [ [ 'the', 3 ] ]
// Step 9 - empty input -> {}

// ---- ANSWER ----
// reduce into an object with counts[item] = (counts[item] || 0) + 1. Drop the
// || 0 and you get NaN; use a Map when key types or ordering matter.
