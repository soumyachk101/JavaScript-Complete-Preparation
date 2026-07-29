/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q14
   ============================================================= */

// ---- QUESTION ----
// How can an `else if` branch become unreachable dead code, and why does
// JavaScript never warn you about it?

// ---- BEKKHA (Bangla) ----
// Jodi uporer condition niche-r condition-ke puro cover kore fele, tahole
// niche-r branch kokhono cholbe na -- oita unreachable dead code.
// Jemon `total > 100` ager branch-e thakle `total > 200` kokhono match korbe na,
// karon 200-er beshi sob value already 100-er beshi.
// JS ei bhul dhore na, run-time-e chup thake; sudhu output bhul ase.
// Fix: bishesh (specific / boro) condition age, general condition pore.

// ---- CODE ----
const cartTotal = 500;
console.log("cartTotal =", cartTotal);

console.log("--- Unreachable branch wala chain ---");
if (cartTotal > 100) {
  console.log("Shipping tier: standard (100+)");
} else if (cartTotal > 200) {
  console.log("Shipping tier: express (200+) -- ei line kokhono chhapbe na");
} else {
  console.log("Shipping tier: basic");
}

console.log("--- Sothik order-e chain ---");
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
  console.log("total " + total + " -> bhul chain-e express-e pouchay:", reachedExpress);
}

// ---- OUTPUT ----
// cartTotal = 500
// --- Unreachable branch wala chain ---
// Shipping tier: standard (100+)
// --- Sothik order-e chain ---
// Shipping tier: express (200+)
// total 50 -> bhul chain-e express-e pouchay: false
// total 150 -> bhul chain-e express-e pouchay: false
// total 500 -> bhul chain-e express-e pouchay: false

// ---- UTTOR (short answer) ----
// Uporer general condition niche-r specific condition-ke geele oi branch dead hoy.
// JS warn kore na, tai nijei boro/specific condition age likhte hobe.
