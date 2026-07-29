/* =============================================================
   06-Functions / 02-parameters-arguments / Q13
   ============================================================= */

// ---- QUESTION ----
// What are the practical differences between a rest parameter and the
// arguments object?

// ---- EXPLANATION ----
// A rest parameter is a REAL array -> map, filter, reduce, sort all work directly.
// arguments is an array-LIKE object -> it only has index and length, no array
// methods, and it doesn't work in arrow functions.
// Another difference: arguments contains ALL arguments, while rest only
// contains the ones AFTER the named parameters.
// Common bug: writing arguments.map(...) and getting an "arguments.map is not
// a function" TypeError -- using a rest parameter in modern code avoids this.

// ---- CODE ----
function withArguments(discountRate) {
  console.log("arguments length:", arguments.length, "| Array.isArray:", Array.isArray(arguments));
  try {
    return arguments.map(function (onePrice) { return onePrice * 2; });
  } catch (error) {
    return "Caught error: " + error.message;
  }
}
console.log("withArguments ->", withArguments(0.1, 100, 200));

function withRest(discountRate, ...itemPrices) {
  console.log("rest length:", itemPrices.length, "| Array.isArray:", Array.isArray(itemPrices));
  return itemPrices.map(function (onePrice) { return onePrice - onePrice * discountRate; });
}
console.log("withRest ->", withRest(0.1, 100, 200));

// arguments includes the named parameter too, rest does not
function compareContents(firstItem, ...otherItems) {
  console.log("arguments contains:", Array.from(arguments));
  console.log("rest contains:", otherItems);
}
compareContents("Book", "Pen", "Bag");

// arguments does not exist in arrow functions, rest does
const arrowWithRest = (...valueList) => valueList.filter(function (oneValue) { return oneValue > 10; });
console.log("arrowWithRest ->", arrowWithRest(5, 15, 25, 8));

// ---- OUTPUT ----
// arguments length: 3 | Array.isArray: false
// withArguments -> Caught error: arguments.map is not a function
// rest length: 2 | Array.isArray: true
// withRest -> [ 90, 180 ]
// arguments contains: [ 'Book', 'Pen', 'Bag' ]
// rest contains: [ 'Pen', 'Bag' ]
// arrowWithRest -> [ 15, 25 ]

// ---- ANSWER ----
// A rest parameter is a real array, arguments is only array-like -- so map/filter work directly on rest.
// arguments holds all arguments and doesn't exist in arrow functions, rest works everywhere.
