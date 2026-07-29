/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you chain filter(), map() and join() to build a single report line?

// ---- EXPLANATION ----
// filter() and map() both return arrays, so you can chain them with dots.
// At the end, join() turns the array into a string - perfect for reports/CSV.
// Read the chain from top to bottom - each step transforms the array.
// join() doesn't return an array, it returns a STRING - so you can't call array methods after it.

// ---- CODE ----
const cartItems = [
  { name: "Rice", price: 250, inStock: true },
  { name: "Sugar", price: 45, inStock: false },
  { name: "Tea", price: 180, inStock: true }
];

const reportLine = cartItems
  .filter(function (currentItem) { return currentItem.inStock; })
  .map(function (currentItem) { return currentItem.name + " (Rs " + currentItem.price + ")"; })
  .join(", ");

console.log("report ->", reportLine);
console.log("type of report ->", typeof reportLine);

// ---- OUTPUT ----
// report -> Rice (Rs 250), Tea (Rs 180)
// type of report -> string

// ---- ANSWER ----
// Chaining filter -> map -> join turns an array into a clean report string.
