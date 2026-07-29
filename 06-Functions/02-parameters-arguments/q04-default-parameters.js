/* =============================================================
   06-Functions / 02-parameters-arguments / Q04
   ============================================================= */

// ---- QUESTION ----
// How do ES6 default parameters work and why are they better than the old
// "||" fallback trick?

// ---- BEKKHA (Bangla) ----
// Default parameter mane function signature e likhe deoa -- jodi argument na ase
// (undefined ase), tokhon ei value use hobe.
// Purono style chilo value = value || fallback, kintu eta buggy: 0, "" ar false
// o falsy, tai valid value gulo o fallback diye replace hoye jay.
// Common bug: quantity = 0 pathale purono trick 1 bana dey -- default parameter
// eta korbe na karon seta shudhu undefined dekhe.

// ---- CODE ----
function makeOrder(productName, quantity = 1, discountRate = 0.1) {
  console.log("productName:", productName, "| quantity:", quantity, "| discountRate:", discountRate);
  return quantity;
}

makeOrder("Laptop");
makeOrder("Laptop", 5);
makeOrder("Laptop", 5, 0.25);

// OLD trick vs NEW default -> pass 0 and see the difference
function oldStyleQuantity(quantity) {
  const safeQuantity = quantity || 1;
  return safeQuantity;
}
function newStyleQuantity(quantity = 1) {
  return quantity;
}

console.log("oldStyleQuantity(0) ->", oldStyleQuantity(0), "(BUG: 0 became 1)");
console.log("newStyleQuantity(0) ->", newStyleQuantity(0), "(correct)");
console.log("oldStyleQuantity(undefined) ->", oldStyleQuantity(undefined));
console.log("newStyleQuantity(undefined) ->", newStyleQuantity(undefined));

// Parameters with defaults are NOT counted in fn.length
console.log("makeOrder.length:", makeOrder.length);

// ---- OUTPUT ----
// productName: Laptop | quantity: 1 | discountRate: 0.1
// productName: Laptop | quantity: 5 | discountRate: 0.1
// productName: Laptop | quantity: 5 | discountRate: 0.25
// oldStyleQuantity(0) -> 1 (BUG: 0 became 1)
// newStyleQuantity(0) -> 0 (correct)
// oldStyleQuantity(undefined) -> 1
// newStyleQuantity(undefined) -> 1
// makeOrder.length: 1

// ---- UTTOR (short answer) ----
// Default parameter shudhu undefined er jonno fire kore, tai 0 ba "" safe thake.
// Purono "||" trick falsy value gulo ke bhul kore replace kore dey.
