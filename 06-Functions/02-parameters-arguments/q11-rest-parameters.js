/* =============================================================
   06-Functions / 02-parameters-arguments / Q11
   ============================================================= */

// ---- QUESTION ----
// How do rest parameters let a function accept an unlimited number of arguments?

// ---- EXPLANATION ----
// Writing a rest parameter (...name) in a function signature collects ALL
// remaining extra arguments as a real array.
// It's the modern replacement for the arguments object -- map, filter, reduce
// can be used directly on it, and it also works in arrow functions.
// Common bug: assuming the rest parameter contains all arguments -- no, it
// excludes the named parameters before it and only contains the rest.
// Another bug: a rest parameter is never counted in fn.length.

// ---- CODE ----
function calculateBill(customerName, ...itemPrices) {
  console.log("customerName:", customerName);
  console.log("itemPrices:", itemPrices, "| is real array?", Array.isArray(itemPrices));

  const totalPrice = itemPrices.reduce(function (runningTotal, onePrice) {
    return runningTotal + onePrice;
  }, 0);

  console.log("itemPrices count:", itemPrices.length, "| totalPrice:", totalPrice);
  return totalPrice;
}

calculateBill("Soumya", 100, 250, 50);
calculateBill("Rahul", 500);
calculateBill("Anita"); // no extra args -> empty array, NOT undefined

// Rest works in arrow functions too
const findHighestScore = (...scoreList) => Math.max(...scoreList);
console.log("Highest score:", findHighestScore(45, 92, 78, 61));

// Rest parameters are not counted in fn.length
console.log("calculateBill.length:", calculateBill.length);

// Empty rest is an empty array -> safe to call array methods on it
function listTags(...tagList) {
  console.log("tags joined:", "[" + tagList.join(", ") + "]");
}
listTags();
listTags("js", "node");

// ---- OUTPUT ----
// customerName: Soumya
// itemPrices: [ 100, 250, 50 ] | is real array? true
// itemPrices count: 3 | totalPrice: 400
// customerName: Rahul
// itemPrices: [ 500 ] | is real array? true
// itemPrices count: 1 | totalPrice: 500
// customerName: Anita
// itemPrices: [] | is real array? true
// itemPrices count: 0 | totalPrice: 0
// Highest score: 92
// calculateBill.length: 1
// tags joined: []
// tags joined: [js, node]

// ---- ANSWER ----
// A rest parameter collects all remaining arguments into a real array.
// If no arguments are given, you get an empty array, not undefined -- so array methods stay safe.
