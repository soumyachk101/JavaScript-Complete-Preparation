/* =============================================================
   12-ES6-Features / 02-arrow-functions / Q06
   ============================================================= */

// ---- QUESTION ----
// Why are arrow functions the natural choice for array callbacks such as map?

// ---- EXPLANATION ----
// map, filter and friends take a small function that transforms one element, and
// arrows let you write that function as a single readable expression.
// Compare the classic form: .map(function (price) { return price * 2; }) with
// .map((price) => price * 2) - same behaviour, far less noise.
// This callback-heavy style is exactly why arrows were added in ES6.
// The trap: the callback also receives the index and the whole array, so keep
// naming the parameters you actually use and ignore the rest.

// ---- CODE ----
const prices = [10, 25, 40];

const doubledClassic = prices.map(function (price) {
  return price * 2;
});
const doubledArrow = prices.map((price) => price * 2);
const labelled = prices.map((price, index) => "item " + index + " costs " + price);

console.log("classic callback:", doubledClassic);
console.log("arrow callback  :", doubledArrow);
console.log("with index      :", labelled);
console.log("original untouched:", prices);

// ---- OUTPUT ----
// classic callback: [ 20, 50, 80 ]
// arrow callback  : [ 20, 50, 80 ]
// with index      : [ 'item 0 costs 10', 'item 1 costs 25', 'item 2 costs 40' ]
// original untouched: [ 10, 25, 40 ]

// ---- ANSWER ----
// Arrows turn a one-expression callback into a single readable line, which is
// what map, filter and reduce need almost every time.
