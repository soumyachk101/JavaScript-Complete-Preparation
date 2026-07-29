/* =============================================================
   04-Conditionals / 04-ternary-operator / Q03
   ============================================================= */

// ---- QUESTION ----
// Why is the ternary called an expression, and what can you do with its result
// that you cannot do with an if statement?

// ---- BEKKHA (Bangla) ----
// Expression mane holo ja ekta value-te resolve hoy.
// Ternary value return kore, tai take assign kora, argument hisebe pathano,
// ba return kora jay. if statement kono value dey na (undefined).
// Ei karonei ternary template literal ba object-er bhitore boshano jay.

// ---- CODE ----
const itemCount = 3;
console.log("itemCount =", itemCount);

// 1. Assign kora jay
const stockLabel = itemCount > 0 ? "in stock" : "out of stock";
console.log("assigned  ->", stockLabel);

// 2. Direct function argument hisebe pathano jay
console.log("argument  ->", itemCount > 0 ? "in stock" : "out of stock");

// 3. Function theke return kora jay
function describeStock(count) {
  return count > 0 ? "available" : "unavailable";
}
console.log("returned  ->", describeStock(itemCount));
console.log("returned  ->", describeStock(0));

// ---- OUTPUT ----
// itemCount = 3
// assigned  -> in stock
// argument  -> in stock
// returned  -> available
// returned  -> unavailable

// ---- UTTOR (short answer) ----
// Ternary ekta value-te resolve hoy, tai assign / pass / return kora jay.
// if statement value dey na, sudhu kaj kore.
