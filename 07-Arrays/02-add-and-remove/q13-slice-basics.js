/* =============================================================
   07-Arrays / 02-add-and-remove / Q13
   ============================================================= */

// ---- QUESTION ----
// Use slice(start, end) to take a portion out of a list of chapters,
// and prove that the original list is untouched.

// ---- EXPLANATION ----
// slice(start, end) returns a NEW array, it does not touch the original array.
// The end index is EXCLUSIVE, meaning the item at that index is NOT included - this is a big trap.
// slice(1, 3) means indexes 1 and 2, a total of 2 items - you get (end - start) items.
// If end is omitted, it takes everything from start to the end of the array.
// splice and slice sound similar but work completely differently - slice is safe, splice mutates.

// ---- CODE ----
const chapterList = ["intro", "loops", "arrays", "objects", "async"];
console.log("Original chapterList ->", chapterList);

const middleChapters = chapterList.slice(1, 3);
console.log("slice(1, 3) ->", middleChapters);
console.log("Count taken ->", middleChapters.length, "(end - start = 3 - 1)");

const tailChapters = chapterList.slice(2);
console.log("slice(2) with no end ->", tailChapters);

console.log("Original after all slices ->", chapterList);
console.log("Original length unchanged ->", chapterList.length);

// ---- OUTPUT ----
// Original chapterList -> [ 'intro', 'loops', 'arrays', 'objects', 'async' ]
// slice(1, 3) -> [ 'loops', 'arrays' ]
// Count taken -> 2 (end - start = 3 - 1)
// slice(2) with no end -> [ 'arrays', 'objects', 'async' ]
// Original after all slices -> [ 'intro', 'loops', 'arrays', 'objects', 'async' ]
// Original length unchanged -> 5

// ---- ANSWER ----
// slice(start, end) returns a new array, with end exclusive; the original stays completely unchanged.
// Number of items = end - start.
