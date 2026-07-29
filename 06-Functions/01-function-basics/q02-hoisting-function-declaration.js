/* =============================================================
   06-Functions / 01-function-basics / Q02
   ============================================================= */

// ---- QUESTION ----
// Can you call a function declaration before the line where it is written?

// ---- BEKKHA (Bangla) ----
// Han, para jay. Function declaration puro function-tai hoisting-e uporey
// uthe jay - shudhu naam noy, body soho.
// Tai file-er niche define kora function-o uporey theke call kora jay.
// Ei jinis ta shudhu declaration-er khetre khate, expression-e noy.
// Bug ashe jokhon keu bhabe expression-o eki bhabe kaj korbe.

// ---- CODE ----
console.log("define korar age call ->", calculateTotalPrice(100, 2));

function calculateTotalPrice(unitPrice, quantity) {
  return unitPrice * quantity;
}

console.log("define korar pore call ->", calculateTotalPrice(50, 3));

// ---- OUTPUT ----
// define korar age call -> 200
// define korar pore call -> 150

// ---- UTTOR (short answer) ----
// Function declaration body soho hoisted hoy, tai age call kora safe.
