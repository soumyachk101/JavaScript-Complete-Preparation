/* =============================================================
   07-Arrays / 03-search-and-check / Q17
   ============================================================= */

// ---- QUESTION ----
// Use a counter inside the predicate to prove that every() stops iterating at the
// first failing element, and compare that with forEach() and filter() which never stop.

// ---- BEKKHA (Bangla) ----
// every() short-circuit kore: prothom false paowa matroi loop bondho kore dey.
// Counter diye eta proman kora jay - counter-er value array length-er cheye kom hobe.
// forEach() ar filter() short-circuit kore na, tara sob somoy purota array ghure.
// Trap: forEach()-e return likhle sudhu oi ekta callback theke ber hoy, loop thame na.
// Boro array-e ei difference performance-e boro impact fele.

// ---- CODE ----
const inventoryQuantities = [12, 7, 0, 25, 3, 41];

console.log("Step 1 - inventory quantities:", inventoryQuantities);

let everyVisitCount = 0;
const allItemsInStock = inventoryQuantities.every((quantity) => {
  everyVisitCount = everyVisitCount + 1;
  console.log("  every visiting index", everyVisitCount - 1, "value", quantity);
  return quantity > 0;
});
console.log("Step 2 - all items in stock?", allItemsInStock);
console.log("Step 3 - every() visited:", everyVisitCount, "of", inventoryQuantities.length);

let forEachVisitCount = 0;
inventoryQuantities.forEach((quantity) => {
  forEachVisitCount = forEachVisitCount + 1;
  if (quantity === 0) {
    return;
  }
});
console.log("Step 4 - forEach() visited:", forEachVisitCount, "of", inventoryQuantities.length);

let filterVisitCount = 0;
const emptySlots = inventoryQuantities.filter((quantity) => {
  filterVisitCount = filterVisitCount + 1;
  return quantity === 0;
});
console.log("Step 5 - filter() visited:", filterVisitCount, "of", inventoryQuantities.length);
console.log("Step 6 - empty slots found:", emptySlots);

let someVisitCount = 0;
inventoryQuantities.some((quantity) => {
  someVisitCount = someVisitCount + 1;
  return quantity === 0;
});
console.log("Step 7 - some() visited:", someVisitCount, "of", inventoryQuantities.length);

// ---- OUTPUT ----
// Step 1 - inventory quantities: [ 12, 7, 0, 25, 3, 41 ]
//   every visiting index 0 value 12
//   every visiting index 1 value 7
//   every visiting index 2 value 0
// Step 2 - all items in stock? false
// Step 3 - every() visited: 3 of 6
// Step 4 - forEach() visited: 6 of 6
// Step 5 - filter() visited: 6 of 6
// Step 6 - empty slots found: [ 0 ]
// Step 7 - some() visited: 3 of 6

// ---- UTTOR (short answer) ----
// every() prothom fail-e ar some() prothom pass-e thame - dutoi short-circuit kore.
// forEach() ar filter() kokhono thame na, tara sob somoy purota array visit kore.
