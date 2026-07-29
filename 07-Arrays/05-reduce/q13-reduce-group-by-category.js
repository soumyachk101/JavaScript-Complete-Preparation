/* =============================================================
   07-Arrays / 05-reduce / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you group an array of products into an object keyed by category?

// ---- EXPLANATION ----
// Using a {} accumulator, we check each item's category and push into that key.
// If the key doesn't exist yet, you first need to create an empty array [], otherwise push crashes.
// This "group by" pattern is used everywhere - reports, dashboards, filter UIs.
// At the end, each key has an array underneath it.

// ---- CODE ----
const productList = [
  { name: "Rice", category: "grocery" },
  { name: "Soap", category: "personal" },
  { name: "Dal", category: "grocery" },
  { name: "Shampoo", category: "personal" },
  { name: "Broom", category: "home" }
];

const groupedByCategory = productList.reduce(function (groupedResult, currentProduct) {
  const categoryKey = currentProduct.category;
  if (groupedResult[categoryKey] === undefined) {
    groupedResult[categoryKey] = [];
  }
  groupedResult[categoryKey].push(currentProduct.name);
  return groupedResult;
}, {});

console.log("groupedByCategory ->", groupedByCategory);
console.log("how many in grocery ->", groupedByCategory.grocery.length);

// ---- OUTPUT ----
// groupedByCategory -> {
//   grocery: [ 'Rice', 'Dal' ],
//   personal: [ 'Soap', 'Shampoo' ],
//   home: [ 'Broom' ]
// }
// how many in grocery -> 2

// ---- ANSWER ----
// For grouping, create [] first if the key doesn't exist, then push, and return at the end.
