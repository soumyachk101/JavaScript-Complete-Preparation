/* =============================================================
   02-DataTypes / 02-numbers / Q05
   ============================================================= */

// ---- QUESTION ----
// What does toFixed() return, and why does that catch people out?

// ---- EXPLANATION ----
// It returns a STRING, not a number. So the moment you use the result with +
// you get string concatenation instead of addition.
// Use toFixed only for display. If you need the rounded number back, wrap it:
// Number(value.toFixed(2)).

// ---- CODE ----
const rawPrice = 1234.5678;
const formattedPrice = rawPrice.toFixed(2);

console.log("value:", formattedPrice, "| type:", typeof formattedPrice);
console.log("adding 10 to the string:", formattedPrice + 10);
console.log("converting back first:", Number(formattedPrice) + 10);

console.log("rounding behaviour:", (2.345).toFixed(2), "and", (2.5).toFixed(0));

// ---- OUTPUT ----
// value: 1234.57 | type: string
// adding 10 to the string: 1234.5710
// converting back first: 1244.57
// rounding behaviour: 2.35 and 3

// ---- ANSWER ----
// A string - use it for display only, and wrap it in Number() if you need to
// keep calculating.
