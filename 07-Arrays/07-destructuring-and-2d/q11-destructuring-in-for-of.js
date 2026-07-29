/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q11
   ============================================================= */

// ---- QUESTION ----
// Loop over an array of pairs and over Object.entries, naming both parts of
// each pair right inside the for...of header.

// ---- EXPLANATION ----
// The variable slot of a for...of loop accepts a full destructuring pattern,
// so each item is unpacked as the loop receives it.
// This is the normal way to read Object.entries, a Map, or any list of pairs,
// because entry[0] / entry[1] tells the reader nothing about what they hold.
// Defaults and skips work here too, and the pattern can be nested.
// Trap: every item must actually match the shape, or that one iteration throws.

// ---- CODE ----
const productPrices = [
  ["notebook", 120],
  ["pencil", 15],
  ["eraser", 8],
];

console.log("Step 1 - looping over pairs");
for (const [productName, productPrice] of productPrices) {
  console.log("  " + productName + " costs " + productPrice);
}

const monthlyRainfall = { january: 12, february: 8, march: 40 };

console.log("Step 2 - looping over Object.entries");
for (const [monthName, rainfallAmount] of Object.entries(monthlyRainfall)) {
  console.log("  " + monthName + " -> " + rainfallAmount + " mm");
}

console.log("Step 3 - entries() gives index and value together");
for (const [itemIndex, itemName] of ["red", "green", "blue"].entries()) {
  console.log("  index " + itemIndex + " holds " + itemName);
}

console.log("Step 4 - skipping a part you do not need");
for (const [, productPrice] of productPrices) {
  console.log("  price only:", productPrice);
}

console.log("Step 5 - a badly shaped item breaks that iteration");
const mixedPairs = [["ok", 1], null];
for (const pair of mixedPairs) {
  try {
    const [labelText, labelValue] = pair;
    console.log("  read:", labelText, labelValue);
  } catch (err) {
    console.log("  caught error:", err.message);
  }
}

// ---- OUTPUT ----
// Step 1 - looping over pairs
//   notebook costs 120
//   pencil costs 15
//   eraser costs 8
// Step 2 - looping over Object.entries
//   january -> 12 mm
//   february -> 8 mm
//   march -> 40 mm
// Step 3 - entries() gives index and value together
//   index 0 holds red
//   index 1 holds green
//   index 2 holds blue
// Step 4 - skipping a part you do not need
//   price only: 120
//   price only: 15
//   price only: 8
// Step 5 - a badly shaped item breaks that iteration
//   read: ok 1
//   caught error: pair is not iterable

// ---- ANSWER ----
// for (const [first, second] of listOfPairs) unpacks each item as it arrives,
// which is the readable way to loop over Object.entries or any pair list.
