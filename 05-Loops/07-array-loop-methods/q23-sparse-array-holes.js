/* =============================================================
   05-Loops / 07-array-loop-methods / Q23
   ============================================================= */

// ---- QUESTION ----
// How do array methods behave with holes (empty slots) in a sparse array?

// ---- BEKKHA (Bangla) ----
// new Array(3) ba [1, , 3] banale "hole" toiri hoy — slot ache kintu
// value nei. forEach ar map hole gulo SKIP kore (map result-e hole
// theke jay). Tai new Array(3).map(...) kichui kore na — ei kaj-e
// beginner atke jay. Fix: Array.from({ length: 3 }, ...) ba fill()
// use koro, karon segulo real undefined bosay.

// ---- CODE ----
const sparseList = new Array(3);

console.log("Sparse length:", sparseList.length);
let visitCount = 0;
sparseList.forEach(() => visitCount++);
console.log("forEach koto bar cholo?", visitCount);
console.log("map er cheshta:", sparseList.map(() => "x"));

console.log("fill diye:", new Array(3).fill(0).map((currentValue, currentIndex) => currentIndex));
console.log("Array.from diye:", Array.from({ length: 3 }, (unusedValue, currentIndex) => currentIndex));

// ---- OUTPUT ----
// Sparse length: 3
// forEach koto bar cholo? 0
// map er cheshta: [ <3 empty items> ]
// fill diye: [ 0, 1, 2 ]
// Array.from diye: [ 0, 1, 2 ]

// ---- UTTOR (short answer) ----
// Hole gulo forEach/map skip kore; new Array(n).fill() ba Array.from() use koro.
