/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q12
   ============================================================= */

// ---- QUESTION ----
// How do you sort an array of objects by a numeric property such as price,
// in both ascending and descending order?

// ---- EXPLANATION ----
// The comparator gets the two objects, not the two numbers, so you have to reach
// into the property yourself: firstItem.price - secondItem.price.
// Flip the two sides for descending order. Everything else is the same as sorting
// plain numbers, because sort() still only looks at the sign of the result.
// Trap 1: sorting objects without a comparator stringifies each one to
// "[object Object]", so every pair ties and nothing moves.
// Trap 2: if the field is a numeric string like "120", subtraction still works by
// coercion, but "12a" gives NaN and the order becomes garbage - use Number() first.

// ---- CODE ----
const products = [
  { name: "keyboard", price: 1200 },
  { name: "mouse", price: 450 },
  { name: "monitor", price: 9800 },
  { name: "cable", price: 150 },
];

const showPrices = function (list) {
  return list.map(function (product) {
    return product.name + "=" + product.price;
  });
};

console.log("Step 1 - original products ->", showPrices(products));

const cheapestFirst = [...products].sort(function (firstProduct, secondProduct) {
  return firstProduct.price - secondProduct.price;
});
console.log("Step 2 - ascending by price ->", showPrices(cheapestFirst));

const costliestFirst = [...products].sort(function (firstProduct, secondProduct) {
  return secondProduct.price - firstProduct.price;
});
console.log("Step 3 - descending by price ->", showPrices(costliestFirst));

const noComparator = [...products].sort();
console.log("Step 4 - sort() with no comparator does nothing useful ->", showPrices(noComparator));
console.log("Step 5 - because each object becomes ->", String(products[0]));

// ---- OUTPUT ----
// Step 1 - original products -> [ 'keyboard=1200', 'mouse=450', 'monitor=9800', 'cable=150' ]
// Step 2 - ascending by price -> [ 'cable=150', 'mouse=450', 'keyboard=1200', 'monitor=9800' ]
// Step 3 - descending by price -> [ 'monitor=9800', 'keyboard=1200', 'mouse=450', 'cable=150' ]
// Step 4 - sort() with no comparator does nothing useful -> [ 'keyboard=1200', 'mouse=450', 'monitor=9800', 'cable=150' ]
// Step 5 - because each object becomes -> [object Object]

// ---- ANSWER ----
// Read the field inside the comparator: firstProduct.price - secondProduct.price for
// ascending, swap the sides for descending. Objects always need a comparator.
