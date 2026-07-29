/* =============================================================
   05-Loops / 07-array-loop-methods / Q20
   ============================================================= */

// ---- QUESTION ----
// Which array methods change the original array, and which return a copy?

// ---- BEKKHA (Bangla) ----
// map, filter, slice, concat NOTUN array dey — original safe. Kintu sort,
// reverse, splice, push, pop original-ke BODLE dey ar sei same array
// return kore. Boro trap: list.sort() likhle tumi bhabo copy pele, kintu
// original-o sort hoye gelo. Copy chaile age [...list] koro, ba notun
// toSorted() / toReversed() use koro.

// ---- CODE ----
const originalList = [3, 1, 2];

const mappedList = originalList.map((currentNumber) => currentNumber * 10);
console.log("map er por original:", originalList);
console.log("map result:", mappedList);

const sortedList = originalList.sort();
console.log("sort er por original:", originalList);
console.log("sort ki same array?", sortedList === originalList);

const safeSortedList = [...originalList].reverse();
console.log("Copy reverse:", safeSortedList);
console.log("Original ekhono:", originalList);

// ---- OUTPUT ----
// map er por original: [ 3, 1, 2 ]
// map result: [ 30, 10, 20 ]
// sort er por original: [ 1, 2, 3 ]
// sort ki same array? true
// Copy reverse: [ 3, 2, 1 ]
// Original ekhono: [ 1, 2, 3 ]

// ---- UTTOR (short answer) ----
// map/filter/slice = copy; sort/reverse/splice = original bodlay, tai age spread koro.
