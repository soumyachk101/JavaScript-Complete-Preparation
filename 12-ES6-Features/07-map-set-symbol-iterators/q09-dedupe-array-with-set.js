/* =============================================================
   12-ES6-Features / 07-map-set-symbol-iterators / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you remove duplicate values from an array using a Set?

// ---- EXPLANATION ----
// A Set can only hold unique values, so building one from an array
// automatically drops any repeats while keeping the first-seen order.
// Spreading that Set back into an array - [...new Set(array)] - is a
// one-line way to deduplicate, far shorter than manually tracking seen
// values with a loop and an if-check.

// ---- CODE ----
const idsWithDuplicates = [4, 2, 4, 7, 2, 9, 4];
const uniqueIds = [...new Set(idsWithDuplicates)];

console.log("original:", idsWithDuplicates);
console.log("unique:", uniqueIds);

// ---- OUTPUT ----
// original: [
//   4, 2, 4, 7,
//   2, 9, 4
// ]
// unique: [ 4, 2, 7, 9 ]

// ---- ANSWER ----
// [...new Set(arrayWithDuplicates)] deduplicates an array in one line,
// preserving the order values first appeared in.
