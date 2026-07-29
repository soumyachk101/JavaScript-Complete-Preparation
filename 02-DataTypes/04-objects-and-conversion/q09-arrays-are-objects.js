/* =============================================================
   02-DataTypes / 04-objects-and-conversion / Q09
   ============================================================= */

// ---- QUESTION ----
// In what sense is an array just an object?

// ---- EXPLANATION ----
// An array is an object whose keys are numeric strings, plus a length property
// that stays in sync and a prototype full of array methods.
// You can even attach a normal named property to one - but then length ignores
// it, and so do array methods, which is why you should never do it in real
// code.

// ---- CODE ----
const priceList = [100, 200, 300];

console.log("typeof:", typeof priceList);
console.log("keys are strings:", Object.keys(priceList));
console.log("length:", priceList.length);

priceList.discountCode = "SAVE10";           // a non-index property

console.log("after adding a named property:");
console.log("  length still:", priceList.length);
console.log("  keys now    :", Object.keys(priceList));
console.log("  forEach visits only the indexed items:");
priceList.forEach((currentPrice) => console.log("   ", currentPrice));

// ---- OUTPUT ----
// typeof: object
// keys are strings: [ '0', '1', '2' ]
// length: 3
// after adding a named property:
//   length still: 3
//   keys now    : [ '0', '1', '2', 'discountCode' ]
//   forEach visits only the indexed items:
//     100
//     200
//     300

// ---- ANSWER ----
// An object with numeric string keys, a synced length, and array methods on its
// prototype.
