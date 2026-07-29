/* =============================================================
   06-Functions / 02-parameters-arguments / Q11
   ============================================================= */

// ---- QUESTION ----
// How do rest parameters let a function accept an unlimited number of arguments?

// ---- BEKKHA (Bangla) ----
// Rest parameter (...naam) function signature e likhle baki SHOB extra argument
// ekta real array hisebe collect hoy.
// Eta arguments object er modern replacement -- ekhane sorasori map, filter,
// reduce use kora jay, ar arrow function eo kaj kore.
// Common bug: mone kora rest parameter e sob argument ase -- na, tar age jei
// named parameter gulo ache segulo bad diye baki gulo ase.
// Aro ekta bug: rest parameter kokhono fn.length e count hoy na.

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

// ---- UTTOR (short answer) ----
// Rest parameter baki sob argument ke ekta real array te collect kore.
// Argument na dile empty array pao, undefined noy -- tai array method safe.
