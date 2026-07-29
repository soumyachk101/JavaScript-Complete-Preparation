/* =============================================================
   09-Objects / 08-practice-problems / Q07
   ============================================================= */

// ---- QUESTION ----
// How do you write the same grouping with reduce, and what does the built-in Object.groupBy do?

// ---- EXPLANATION ----
// reduce carries the accumulator object through the array, so grouping becomes
// one expression instead of an explicit loop.
// The trap with reduce is forgetting to return the accumulator — an arrow body
// wrapped in braces without a return produces undefined on the next round.
// Modern Node also ships Object.groupBy, which takes a callback returning the
// group key and does the same job with no accumulator boilerplate.

// ---- CODE ----
const productList = [
  { productName: "Pen", category: "stationery", price: 20 },
  { productName: "Notebook", category: "stationery", price: 60 },
  { productName: "Mouse", category: "electronics", price: 450 },
];

const groupedWithReduce = productList.reduce((accumulator, currentProduct) => {
  (accumulator[currentProduct.category] ||= []).push(currentProduct.productName);
  return accumulator;
}, {});

const groupedWithBuiltIn = Object.groupBy(productList, (currentProduct) => currentProduct.category);

console.log("reduce grouping =", JSON.stringify(groupedWithReduce));
console.log("Object.groupBy keys =", Object.keys(groupedWithBuiltIn));
console.log("electronics items =", groupedWithBuiltIn.electronics.map((item) => item.productName));

// ---- OUTPUT ----
// reduce grouping = {"stationery":["Pen","Notebook"],"electronics":["Mouse"]}
// Object.groupBy keys = [ 'stationery', 'electronics' ]
// electronics items = [ 'Mouse' ]

// ---- ANSWER ----
// reduce accumulates the group object and must return it each round; Object.groupBy does the same natively.
