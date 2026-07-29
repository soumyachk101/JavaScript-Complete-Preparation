/* =============================================================
   07-Arrays / 05-reduce / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you group an array of products into an object keyed by category?

// ---- BEKKHA (Bangla) ----
// Accumulator {} niye protita item-er category dekhe sei key-te push kori.
// Key ta age na thakle prothome khali array [] banate hoy, na hole push crash korbe.
// Ei "group by" pattern report, dashboard, filter UI - shob jaygay lage.
// Sesh-e protita key-r niche ekta array thake.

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
console.log("grocery-te koyta ->", groupedByCategory.grocery.length);

// ---- OUTPUT ----
// groupedByCategory -> {
//   grocery: [ 'Rice', 'Dal' ],
//   personal: [ 'Soap', 'Shampoo' ],
//   home: [ 'Broom' ]
// }
// grocery-te koyta -> 2

// ---- UTTOR (short answer) ----
// Group by korte key na thakle age [] banao, tarpor push koro, sesh-e return.
