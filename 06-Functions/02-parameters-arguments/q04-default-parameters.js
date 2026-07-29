/* =============================================================
   06-Functions / 02-parameters-arguments / Q04
   ============================================================= */

// ---- QUESTION ----
// How do ES6 default parameters work and why are they better than the old
// "||" fallback trick?

// ---- EXPLANATION ----
// A default parameter is defined in the function signature -- if no argument is
// passed (it's undefined), this value is used.
// The old style was value = value || fallback, but it's buggy: 0, "" and false
// are also falsy, so valid values get replaced by the fallback too.
// Common bug: passing quantity = 0 makes the old trick turn it into 1 -- a
// default parameter won't do this because it only checks for undefined.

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

// ---- ANSWER ----
// A default parameter only fires for undefined, so 0 or "" stay safe.
// The old "||" trick mistakenly replaces falsy values.
