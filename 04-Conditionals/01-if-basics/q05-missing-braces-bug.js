/* =============================================================
   04-Conditionals / 01-if-basics / Q05
   ============================================================= */

// ---- QUESTION ----
// What is the classic missing-braces bug, where a second indented line
// after an `if` runs even when the condition is false?

// ---- EXPLANATION ----
// Without braces, an if only controls the first statement.
// The second line looks indented, but it has no relation to the if at all.
// JS doesn't care about indentation, so the second line ALWAYS runs - it's a silent bug.
// Below, hasCoupon is false, yet the "discount 50 taka" line still prints.
// There's only one solution: always write curly braces.

// ---- CODE ----
const hasCoupon = false;
console.log("hasCoupon =", hasCoupon);

// Wrong way: no braces
if (hasCoupon)
  console.log("WRONG: coupon applied");
  console.log("WRONG: discount of 50 taka deducted");

// Right way: braces present
if (hasCoupon) {
  console.log("RIGHT: coupon applied");
  console.log("RIGHT: discount of 50 taka deducted");
}

console.log("Last line");

// ---- OUTPUT ----
// hasCoupon = false
// WRONG: discount of 50 taka deducted
// Last line

// ---- ANSWER ----
// Without braces, the second line after an if is not inside the if, so it always runs.
// Indentation means nothing to JS, only braces do.
