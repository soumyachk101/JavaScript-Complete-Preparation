/* =============================================================
   05-Loops / 07-array-loop-methods / Q20
   ============================================================= */

// ---- QUESTION ----
// Which array methods change the original array, and which return a copy?

// ---- EXPLANATION ----
// map, filter, slice, and concat give you a NEW array — the original stays
// safe. But sort, reverse, splice, push, pop CHANGE the original and
// return that same array. Big trap: writing list.sort() might make you
// think you got a copy, but the original got sorted too. If you need a
// copy, do [...list] first, or use the newer toSorted() / toReversed().

// ---- CODE ----
const originalList = [3, 1, 2];

const mappedList = originalList.map((currentNumber) => currentNumber * 10);
console.log("original after map:", originalList);
console.log("map result:", mappedList);

const sortedList = originalList.sort();
console.log("original after sort:", originalList);
console.log("is sort the same array?", sortedList === originalList);

const safeSortedList = [...originalList].reverse();
console.log("reversed copy:", safeSortedList);
console.log("original still:", originalList);

// ---- OUTPUT ----
// original after map: [ 3, 1, 2 ]
// map result: [ 30, 10, 20 ]
// original after sort: [ 1, 2, 3 ]
// is sort the same array? true
// reversed copy: [ 3, 2, 1 ]
// original still: [ 1, 2, 3 ]

// ---- ANSWER ----
// map/filter/slice = copy; sort/reverse/splice = mutate the original, so spread first.
