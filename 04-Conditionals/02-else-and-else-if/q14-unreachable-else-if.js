/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q14
   ============================================================= */

// ---- QUESTION ----
// How can an `else if` branch become unreachable dead code, and why does
// JavaScript never warn you about it?

// ---- EXPLANATION ----
// If an earlier condition fully covers a later condition, then the later
// branch never runs -- that's unreachable dead code.
// For example, if `total > 100` comes before `total > 200`, the latter never
// matches, because every value above 200 is already above 100.
// JS doesn't catch this mistake, it stays silent at runtime; only the output is wrong.
// Fix: put specific (larger) conditions first, general conditions later.

// ---- CODE ----
const cartTotal = 500;
console.log("cartTotal =", cartTotal);

console.log("--- Chain with an unreachable branch ---");
if (cartTotal > 100) {
  console.log("Shipping tier: standard (100+)");
} else if (cartTotal > 200) {
  console.log("Shipping tier: express (200+) -- this line will never print");
} else {
  console.log("Shipping tier: basic");
}

console.log("--- Chain in the correct order ---");
if (cartTotal > 200) {
  console.log("Shipping tier: express (200+)");
} else if (cartTotal > 100) {
  console.log("Shipping tier: standard (100+)");
} else {
  console.log("Shipping tier: basic");
}

const testValues = [50, 150, 500];
for (let index = 0; index < testValues.length; index++) {
  const total = testValues[index];
  const reachedExpress = !(total > 100) && total > 200;
  console.log("total " + total + " -> reaches express in the wrong chain:", reachedExpress);
}

// ---- OUTPUT ----
// cartTotal = 500
// --- Chain with an unreachable branch ---
// Shipping tier: standard (100+)
// --- Chain in the correct order ---
// Shipping tier: express (200+)
// total 50 -> reaches express in the wrong chain: false
// total 150 -> reaches express in the wrong chain: false
// total 500 -> reaches express in the wrong chain: false

// ---- ANSWER ----
// If an earlier general condition swallows a later specific condition, that branch is dead.
// JS doesn't warn about this, so you must write larger/specific conditions first yourself.
