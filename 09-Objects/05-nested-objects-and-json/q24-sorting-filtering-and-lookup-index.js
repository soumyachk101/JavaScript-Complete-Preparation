/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q24
   ============================================================= */

// ---- QUESTION ----
// How do you filter, sort, and build an id lookup from an array of objects?

// ---- EXPLANATION ----
// filter picks rows and returns a new array; sort orders them but MUTATES the
// array it is called on, so copy first with slice or the spread operator.
// A lookup index built with reduce turns an O(n) search per id into a direct
// key read, which matters when you look things up repeatedly.
// Real-world use: a product list you search, order, then join to other data.
// The common trap: sort compares as text by default, so numbers sort wrongly
// unless you pass a comparator such as (left, right) => left.price - right.price.

// ---- CODE ----
const productList = [
  { id: "p3", name: "Monitor", price: 9000, inStock: true },
  { id: "p1", name: "Keyboard", price: 1200, inStock: true },
  { id: "p2", name: "Cable", price: 300, inStock: false },
];

const availableProducts = productList.filter((product) => product.inStock);
console.log("in stock =", availableProducts.map((product) => product.name));

console.log("default sort is text-based =", [9000, 1200, 300].slice().sort());

const byPriceAscending = [...productList].sort((leftProduct, rightProduct) => leftProduct.price - rightProduct.price);
console.log("sorted by price =", byPriceAscending.map((product) => product.name));
console.log("source order untouched =", productList.map((product) => product.name));

const productsById = productList.reduce((indexSoFar, product) => {
  indexSoFar[product.id] = product;
  return indexSoFar;
}, {});
console.log("lookup keys =", Object.keys(productsById));
console.log("direct lookup of p2 =", productsById.p2.name);
console.log("same with Object.fromEntries =", Object.keys(Object.fromEntries(productList.map((product) => [product.id, product]))));

// ---- OUTPUT ----
// in stock = [ 'Monitor', 'Keyboard' ]
// default sort is text-based = [ 1200, 300, 9000 ]
// sorted by price = [ 'Cable', 'Keyboard', 'Monitor' ]
// source order untouched = [ 'Monitor', 'Keyboard', 'Cable' ]
// lookup keys = [ 'p3', 'p1', 'p2' ]
// direct lookup of p2 = Cable
// same with Object.fromEntries = [ 'p3', 'p1', 'p2' ]

// ---- ANSWER ----
// filter to select, a copy plus a numeric comparator to sort safely, and reduce
// (or Object.fromEntries) to build an id-keyed index for direct lookups.
