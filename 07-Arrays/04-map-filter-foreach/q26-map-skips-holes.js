/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q26
   ============================================================= */

// ---- QUESTION ----
// How do map() and forEach() behave on a sparse array that contains holes?

// ---- EXPLANATION ----
// Creating something like new Array(3) or [1, , 3] produces a hole (empty slot) - NOT undefined.
// map()/forEach()/filter() don't even run the callback on holes, they just skip them.
// map() also keeps the holes as holes in the output, so the length stays consistent.
// Fix: use Array.from() or spread to first convert the holes into real undefined values.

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
console.log("how many times the map callback ran ->", callbackCount);
console.log("mapped sparse ->", mappedSparse);
console.log("after Array.from ->", filledList, "| callback count ->", filledCallbackCount);
console.log("mapped filled ->", mappedFilled);

// ---- OUTPUT ----
// sparseList length -> 3
// how many times the map callback ran -> 2
// mapped sparse -> [ 20, <1 empty item>, 60 ]
// after Array.from -> [ 10, undefined, 30 ] | callback count -> 3
// mapped filled -> [ 20, 0, 60 ]

// ---- ANSWER ----
// map()/forEach() skip holes; converting holes to undefined with Array.from() makes them all get visited.
