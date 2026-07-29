/* =============================================================
   04-Conditionals / 01-if-basics / Q12
   ============================================================= */

// ---- QUESTION ----
// How do nested `if` statements work, and what happens to the inner checks
// when the outer condition is false?

// ---- EXPLANATION ----
// Nested if means an if inside the block of another if.
// If the outer condition isn't true, none of the inner ifs are even
// evaluated - they're skipped entirely.
// This is useful when the meaning of a later check depends on an earlier
// check having passed.
// Trap: very deep nesting (3-4 levels) makes the code hard to read.
// In that case, use a guard clause (Q21) or flatten it with the && operator.

// ---- CODE ----
const isLoggedIn = true;
const accountBalance = 1200;
const itemPrice = 999;

if (isLoggedIn) {
  console.log("Step 1: user logged in");

  if (accountBalance >= itemPrice) {
    console.log("Step 2: balance is sufficient");

    if (itemPrice > 500) {
      console.log("Step 3: large order -> free delivery");
    }
  }
}

const guestUser = false;

if (guestUser) {
  console.log("This line won't print");
  if (accountBalance > 0) {
    console.log("The inner line won't be evaluated either");
  }
}

console.log("If the outer if is false, everything inside is skipped");

// ---- OUTPUT ----
// Step 1: user logged in
// Step 2: balance is sufficient
// Step 3: large order -> free delivery
// If the outer if is false, everything inside is skipped

// ---- ANSWER ----
// Nested if means if inside if - the inner one only runs when the outer one is true.
// If nesting gets too deep, flatten it with a guard clause or &&.
