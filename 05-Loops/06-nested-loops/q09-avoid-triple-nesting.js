/* =============================================================
   05-Loops / 06-nested-loops / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you avoid deeply nested loops that are hard to read?

// ---- EXPLANATION ----
// Two approaches:
//   1) move the inner loop into a function — its name explains what's happening
//   2) use array methods (flat, flatMap, filter) to remove one level of nesting
// Both are shown below — the output is the same, but much easier to read.

// ---- CODE ----
const orderList = [
  { customer: "Soumya", items: ["pen", "book"] },
  { customer: "Rahul", items: ["bag"] },
];

// Nested version
console.log("using a nested loop:");
for (const currentOrder of orderList) {
  for (const currentItem of currentOrder.items) {
    console.log("  ", currentOrder.customer, "->", currentItem);
  }
}

// flatMap version
console.log("using flatMap:");
const flatList = orderList.flatMap((currentOrder) =>
  currentOrder.items.map((currentItem) => currentOrder.customer + " -> " + currentItem)
);
flatList.forEach((line) => console.log("  ", line));

// ---- OUTPUT ----
// using a nested loop:
//    Soumya -> pen
//    Soumya -> book
//    Rahul -> bag
// using flatMap:
//    Soumya -> pen
//    Soumya -> book
//    Rahul -> bag

// ---- ANSWER ----
// Move the inner loop into a function, or use flatMap/flat to reduce nesting.
