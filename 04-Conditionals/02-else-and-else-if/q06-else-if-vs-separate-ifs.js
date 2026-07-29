/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q06
   ============================================================= */

// ---- QUESTION ----
// What is the practical difference between one `else if` chain and several
// separate `if` statements written one after another?

// ---- EXPLANATION ----
// Chain: all branches are one group, the first true branch runs, then the chain ends.
// Separate ifs: each one is checked on its own, so more than one block can run.
// In the discount example, separate ifs cause the discount to apply repeatedly,
// giving the wrong price.
// With a chain, only one discount is applied, which is the correct behavior.
// Rule: use a chain for mutually exclusive cases, use separate ifs for independent checks.

// ---- CODE ----
const orderTotal = 5000;
console.log("orderTotal =", orderTotal);

let chainDiscount = 0;
if (orderTotal >= 5000) {
  chainDiscount = 20;
} else if (orderTotal >= 2000) {
  chainDiscount = 10;
} else if (orderTotal >= 1000) {
  chainDiscount = 5;
}
console.log("Discount percent using a chain:", chainDiscount);

let separateDiscount = 0;
if (orderTotal >= 5000) {
  separateDiscount = 20;
}
if (orderTotal >= 2000) {
  separateDiscount = 10;
}
if (orderTotal >= 1000) {
  separateDiscount = 5;
}
console.log("Discount percent using separate ifs:", separateDiscount);

console.log("With separate ifs, the last matching if overwrote the earlier value");

// ---- OUTPUT ----
// orderTotal = 5000
// Discount percent using a chain: 20
// Discount percent using separate ifs: 5
// With separate ifs, the last matching if overwrote the earlier value

// ---- ANSWER ----
// In a chain, one branch runs; with separate ifs, each is checked and more than one can run.
// For mutually exclusive cases, always use an else-if chain.
