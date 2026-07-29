/* =============================================================
   05-Loops / 07-array-loop-methods / Q03
   ============================================================= */

// ---- QUESTION ----
// What does map do, and how is it different from forEach?

// ---- BEKKHA (Bangla) ----
// map protita element-ke transform kore ekta NOTUN array banay, jar
// length original-er soman-i thake. Original array kokhono bodlay na.
// forEach return kore undefined, map return kore notun array — ei tai
// main pathokko. Transform korte chaile map, shudhu print korte forEach.

// ---- CODE ----
const priceList = [100, 250, 400];

const priceWithTaxList = priceList.map((currentPrice) => currentPrice * 1.1);

console.log("Original array:", priceList);
console.log("Notun array:", priceWithTaxList);
console.log("Length same?", priceList.length === priceWithTaxList.length);

// ---- OUTPUT ----
// Original array: [ 100, 250, 400 ]
// Notun array: [ 110.00000000000001, 275, 440.00000000000006 ]
// Length same? true

// ---- UTTOR (short answer) ----
// map = transform kore notun array dey, original untouched, length same.
