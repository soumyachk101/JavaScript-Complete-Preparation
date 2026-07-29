/* =============================================================
   09-Objects / 08-practice-problems / Q19
   ============================================================= */

// ---- QUESTION ----
// Given a frequency object, how do you get the top N entries sorted by count?

// ---- EXPLANATION ----
// An object has no sort method, so convert it to entries, sort the array, then
// slice off the first N.
// The trap is expecting the object itself to stay sorted after rebuilding it —
// string keys keep insertion order, so it works here, but an array of pairs is
// the honest data structure for a ranking.
// Sorting descending means second count minus first count.

// ---- CODE ----
const wordCounts = { the: 3, mat: 2, cat: 1, sat: 1, warm: 1 };

function topEntries(frequencyObject, howMany) {
  return Object.entries(frequencyObject)
    .sort((firstPair, secondPair) => secondPair[1] - firstPair[1])
    .slice(0, howMany);
}

const topThree = topEntries(wordCounts, 3);

console.log("all entries =", Object.entries(wordCounts));
console.log("top three pairs =", topThree);
console.log("top three words =", topThree.map(([wordText]) => wordText));
console.log("as an object again =", Object.fromEntries(topThree));

// ---- OUTPUT ----
// all entries = [
//   [ 'the', 3 ],
//   [ 'mat', 2 ],
//   [ 'cat', 1 ],
//   [ 'sat', 1 ],
//   [ 'warm', 1 ]
// ]
// top three pairs = [ [ 'the', 3 ], [ 'mat', 2 ], [ 'cat', 1 ] ]
// top three words = [ 'the', 'mat', 'cat' ]
// as an object again = { the: 3, mat: 2, cat: 1 }

// ---- ANSWER ----
// Turn the object into entries, sort by the count descending, then slice the first N.
