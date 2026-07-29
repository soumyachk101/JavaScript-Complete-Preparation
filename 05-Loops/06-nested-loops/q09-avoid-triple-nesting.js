/* =============================================================
   05-Loops / 06-nested-loops / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you avoid deeply nested loops that are hard to read?

// ---- BEKKHA (Bangla) ----
// Duita upay:
//   1) bhitorer loop-ke ekta function-e sorao — naam-i bujhiye dey ki hochhe
//   2) array method (flat, flatMap, filter) diye ek level komiye dao
// Niche duitoi dekhano holo — output eki, kintu porte onek sohoj.

// ---- CODE ----
const orderList = [
  { customer: "Soumya", items: ["pen", "book"] },
  { customer: "Rahul", items: ["bag"] },
];

// Nested version
console.log("nested loop diye:");
for (const currentOrder of orderList) {
  for (const currentItem of currentOrder.items) {
    console.log("  ", currentOrder.customer, "->", currentItem);
  }
}

// flatMap version
console.log("flatMap diye:");
const flatList = orderList.flatMap((currentOrder) =>
  currentOrder.items.map((currentItem) => currentOrder.customer + " -> " + currentItem)
);
flatList.forEach((line) => console.log("  ", line));

// ---- OUTPUT ----
// nested loop diye:
//    Soumya -> pen
//    Soumya -> book
//    Rahul -> bag
// flatMap diye:
//    Soumya -> pen
//    Soumya -> book
//    Rahul -> bag

// ---- UTTOR (short answer) ----
// Bhitorer loop function-e sorao, ba flatMap/flat diye level komao.
