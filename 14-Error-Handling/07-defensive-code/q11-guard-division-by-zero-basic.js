/* =============================================================
   14-Error-Handling / 07-defensive-code / Q11
   ============================================================= */

// ---- QUESTION ----
// Dividing by zero does not throw in JavaScript - so what actually happens,
// and why is that dangerous if you do not guard against it?

// ---- EXPLANATION ----
// `5 / 0` silently evaluates to `Infinity`, `-5 / 0` to `-Infinity`, and
// `0 / 0` to `NaN` - none of these throw, so nothing stops execution.
// That value then flows into the rest of your program looking like a normal
// number, and it can travel a long way before something finally breaks in a
// way that is hard to trace back to the original division.
// The trap: `Infinity` and `NaN` both pass a naive `typeof value === "number"`
// check, so a type guard alone does not catch this - you need an explicit
// check on the divisor before dividing.

// ---- CODE ----
function averagePricePerItem(totalPrice, itemCount) {
  if (itemCount === 0) {
    throw new Error("averagePricePerItem: itemCount cannot be zero");
  }
  return totalPrice / itemCount;
}

console.log("average price:", averagePricePerItem(90, 3));

console.log("unguarded division by zero:", 90 / 0);
console.log("is that a 'number'?", typeof (90 / 0));

try {
  averagePricePerItem(90, 0);
} catch (error) {
  console.log("caught:", error.message);
}

// ---- OUTPUT ----
// average price: 30
// unguarded division by zero: Infinity
// is that a 'number'? number
// caught: averagePricePerItem: itemCount cannot be zero

// ---- ANSWER ----
// Division by zero silently produces Infinity/-Infinity/NaN instead of
// throwing, so guard the divisor explicitly before dividing.
