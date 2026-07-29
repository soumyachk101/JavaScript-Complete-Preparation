/* =============================================================
   06-Functions / 02-parameters-arguments / Q13
   ============================================================= */

// ---- QUESTION ----
// What are the practical differences between a rest parameter and the
// arguments object?

// ---- BEKKHA (Bangla) ----
// Rest parameter ekta REAL array -> map, filter, reduce, sort sob sorasori kaj kore.
// arguments holo array-LIKE object -> shudhu index ar length ache, array method nai,
// ar seta arrow function e kaj kore na.
// Aro difference: arguments e SOB argument ase, rest e shudhu named parameter er
// PORE jegulo ache segulo ase.
// Common bug: arguments.map(...) likhe "arguments.map is not a function" TypeError
// khawa -- modern code e rest parameter use korlei ei problem ase na.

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

// ---- UTTOR (short answer) ----
// Rest parameter real array, arguments shudhu array-like -- tai rest e map/filter sorasori chole.
// arguments e sob argument thake ar arrow function e thake na, rest sob jaygay chole.
