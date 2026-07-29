/* =============================================================
   04-Conditionals / 06-logical-operators / Q01
   ============================================================= */

// ---- QUESTION ----
// How does the AND operator `&&` behave, and what is its complete truth table
// when both sides are plain boolean values?

// ---- EXPLANATION ----
// && means "and". If both sides are true, the result is true.
// If even one side is false, the result is false -> this is &&'s truth table.
// Use && when every condition needs to be true together.
// Trap: one side being true isn't enough, both sides are needed.

// ---- CODE ----
console.log("true  && true  =", true && true);
console.log("true  && false =", true && false);
console.log("false && true  =", false && true);
console.log("false && false =", false && false);

const hasTicket = true;
const hasIdCard = false;
console.log("hasTicket =", hasTicket, "| hasIdCard =", hasIdCard);
console.log("hasTicket && hasIdCard =", hasTicket && hasIdCard);

if (hasTicket && hasIdCard) {
  console.log("Entry allowed");
} else {
  console.log("Entry denied -> both conditions need to be true");
}

// ---- OUTPUT ----
// true  && true  = true
// true  && false = false
// false && true  = false
// false && false = false
// hasTicket = true | hasIdCard = false
// hasTicket && hasIdCard = false
// Entry denied -> both conditions need to be true

// ---- ANSWER ----
// && only gives true when both sides are true.
// If even one is false, the whole result is false.
