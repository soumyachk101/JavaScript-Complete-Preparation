/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q26
   ============================================================= */

// ---- QUESTION ----
// How do map() and forEach() behave on a sparse array that contains holes?

// ---- BEKKHA (Bangla) ----
// new Array(3) ba [1, , 3] bananole hole (empty slot) toiri hoy - undefined NOY.
// map()/forEach()/filter() hole-r upor callback chalay-i na, skip kore jay.
// map() hole-gulo output-eo hole hisebe rekhe dey, tai length thik thake.
// Fix: Array.from() ba spread diye age hole-gulo real undefined banao.

// ---- CODE ----
const sparseList = [10, , 30];
let callbackCount = 0;

const mappedSparse = sparseList.map(function (currentValue) {
  callbackCount = callbackCount + 1;
  return currentValue * 2;
});

const filledList = Array.from(sparseList);
let filledCallbackCount = 0;
const mappedFilled = filledList.map(function (currentValue) {
  filledCallbackCount = filledCallbackCount + 1;
  return currentValue === undefined ? 0 : currentValue * 2;
});

console.log("sparseList length ->", sparseList.length);
console.log("map callback koto bar cholechhe ->", callbackCount);
console.log("mapped sparse ->", mappedSparse);
console.log("Array.from er por ->", filledList, "| callback count ->", filledCallbackCount);
console.log("mapped filled ->", mappedFilled);

// ---- OUTPUT ----
// sparseList length -> 3
// map callback koto bar cholechhe -> 2
// mapped sparse -> [ 20, <1 empty item>, 60 ]
// Array.from er por -> [ 10, undefined, 30 ] | callback count -> 3
// mapped filled -> [ 20, 0, 60 ]

// ---- UTTOR (short answer) ----
// map()/forEach() hole skip kore; Array.from() diye hole-ke undefined banale shob visit hoy.
