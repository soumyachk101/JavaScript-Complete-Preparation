/* =============================================================
   01-Basics-Variables / 03-scope-and-hoisting / Q15
   ============================================================= */

// ---- QUESTION ----
// How do nested blocks affect variable visibility?

// ---- EXPLANATION ----
// Each nested block can read everything from the blocks around it, but nothing
// from inside them. Visibility flows inward only.
// This is why you sometimes must declare a variable OUTSIDE an if block if you
// need to use its value after the block ends.

// ---- CODE ----
const level1 = "outer";

{
  const level2 = "middle";
  {
    const level3 = "inner";
    console.log("innermost sees:", level1, level2, level3);
  }
  console.log("middle sees:", level1, level2);
}

// Common fix: declare outside, assign inside
let calculatedDiscount;
const orderTotal = 5000;

if (orderTotal > 2000) {
  calculatedDiscount = orderTotal * 0.1;
}

console.log("usable after the block:", calculatedDiscount);

// ---- OUTPUT ----
// innermost sees: outer middle inner
// middle sees: outer middle
// usable after the block: 500

// ---- ANSWER ----
// Inner blocks see outer variables but not the other way round; declare
// outside if you need the value later.
