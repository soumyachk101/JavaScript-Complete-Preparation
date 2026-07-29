/* =============================================================
   04-Conditionals / 06-logical-operators / Q01
   ============================================================= */

// ---- QUESTION ----
// How does the AND operator `&&` behave, and what is its complete truth table
// when both sides are plain boolean values?

// ---- BEKKHA (Bangla) ----
// && mane holo "ebong". Dui pasher duto-i true hole result true.
// Ekta-o false hole result false -> ei holo && er truth table.
// Jokhon shob condition ek shathe milte hobe tokhon && use koro.
// Trap: ekta side true hoye gele-i kaj shesh noy, dui side-i lagbe.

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
  console.log("Entry denied -> dui condition-i true howa dorkar");
}

// ---- OUTPUT ----
// TO_FILL

// ---- UTTOR (short answer) ----
// && sudhu tokhon-i true dey jokhon dui pasher duto-i true.
// Ekta false holei puro result false.
