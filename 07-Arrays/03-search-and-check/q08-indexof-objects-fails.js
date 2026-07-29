/* =============================================================
   07-Arrays / 03-search-and-check / Q08
   ============================================================= */

// ---- QUESTION ----
// Show why indexOf() and includes() fail to find an object inside an array of objects
// when you pass a look-alike object literal, and fix the search with findIndex().

// ---- EXPLANATION ----
// For objects, === compares by reference, not by value.
// Even if two objects have identical properties, they're different memory addresses, so === is false.
// So indexOf({ id: 2 }) will always return -1 - a new object literal is a new reference.
// Trap: passing a reference taken from the same array does make indexOf work correctly, which can be confusing.
// Solution: use findIndex() or find() with a predicate, like item.id === targetId.

// ---- CODE ----
const productList = [
  { id: 1, name: "keyboard", price: 1200 },
  { id: 2, name: "mouse", price: 600 },
  { id: 3, name: "monitor", price: 9000 },
];

console.log("Step 1 - product count:", productList.length);

const lookAlikeProduct = { id: 2, name: "mouse", price: 600 };
console.log("Step 2 - indexOf look-alike object:", productList.indexOf(lookAlikeProduct));
console.log("Step 3 - includes look-alike object:", productList.includes(lookAlikeProduct));
console.log("Step 4 - are they === equal?", productList[1] === lookAlikeProduct);

const sameReferenceProduct = productList[1];
console.log("Step 5 - indexOf same reference:", productList.indexOf(sameReferenceProduct));
console.log("Step 6 - includes same reference:", productList.includes(sameReferenceProduct));

const targetProductId = 2;
const foundIndex = productList.findIndex((product) => product.id === targetProductId);
console.log("Step 7 - findIndex by id:", foundIndex);
console.log("Step 8 - product at that index:", productList[foundIndex]);

const hasMonitor = productList.some((product) => product.name === "monitor");
console.log("Step 9 - some() by name for monitor:", hasMonitor);

// ---- OUTPUT ----
// Step 1 - product count: 3
// Step 2 - indexOf look-alike object: -1
// Step 3 - includes look-alike object: false
// Step 4 - are they === equal? false
// Step 5 - indexOf same reference: 1
// Step 6 - includes same reference: true
// Step 7 - findIndex by id: 1
// Step 8 - product at that index: { id: 2, name: 'mouse', price: 600 }
// Step 9 - some() by name for monitor: true

// ---- ANSWER ----
// For objects, indexOf/includes match by reference, so a look-alike object gives -1/false.
// To search an array of objects, use findIndex()/find()/some() with a predicate.
