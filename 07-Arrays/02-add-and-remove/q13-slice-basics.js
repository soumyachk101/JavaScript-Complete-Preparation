/* =============================================================
   07-Arrays / 02-add-and-remove / Q13
   ============================================================= */

// ---- QUESTION ----
// Use slice(start, end) to take a portion out of a list of chapters,
// and prove that the original list is untouched.

// ---- BEKKHA (Bangla) ----
// slice(start, end) ekta NOTUN array return kore, original array-ke chhoy na.
// end index ta EXCLUSIVE, mane oi index-er item ta NEY NA - eta boro trap.
// slice(1, 3) mane index 1 ar 2, moot 2 ta item - (end - start) ta item pawa jay.
// end na dile start theke sesh porjonto sob nite thake.
// splice ar slice er nam kachakachi kintu kaj puro alada - slice safe, splice mutate kore.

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

// ---- UTTOR (short answer) ----
// slice(start, end) notun array dey, end exclusive, original ekdom unchanged thake.
// Item sonkha = end - start.
