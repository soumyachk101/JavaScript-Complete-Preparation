/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q12
   ============================================================= */

// ---- QUESTION ----
// In a nested `if` written without braces, which `if` does a following
// `else` actually belong to?

// ---- EXPLANATION ----
// This is the "dangling else" problem. The rule is simple: an else always
// attaches to the NEAREST if that doesn't already have an else.
// No matter how nicely you indent it, JS doesn't look at indentation, it
// looks at braces and order.
// Below, in the version without braces, the else attaches to the inner if.
// With braces, you can control exactly which if the else belongs to.

// ---- CODE ----
const isMember = true;
const hasCoupon = false;
console.log("isMember =", isMember, "| hasCoupon =", hasCoupon);

console.log("--- Without braces: else attaches to the nearest if ---");
if (isMember)
  if (hasCoupon) console.log("Member + coupon discount");
  else console.log("This else belongs to the INNER if (hasCoupon)");

console.log("--- With braces: else attaches to the outer if ---");
if (isMember) {
  if (hasCoupon) {
    console.log("Member + coupon discount");
  }
} else {
  console.log("This else belongs to the OUTER if (isMember)");
}
console.log("isMember was true, so the outer else did not run");

// ---- OUTPUT ----
// isMember = true | hasCoupon = false
// --- Without braces: else attaches to the nearest if ---
// This else belongs to the INNER if (hasCoupon)
// --- With braces: else attaches to the outer if ---
// isMember was true, so the outer else did not run

// ---- ANSWER ----
// An else always binds to the nearest else-less if, not to indentation.
// Using braces { } on every if/else is the safest way to avoid this confusion.
