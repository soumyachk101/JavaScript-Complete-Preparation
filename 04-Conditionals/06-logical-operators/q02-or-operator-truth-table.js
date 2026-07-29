/* =============================================================
   04-Conditionals / 06-logical-operators / Q02
   ============================================================= */

// ---- QUESTION ----
// How does the OR operator `||` behave, and what is its complete truth table
// when both sides are plain boolean values?

// ---- BEKKHA (Bangla) ----
// || mane holo "othoba". Dui pasher ekta true holei result true.
// Duto-i false hole tobe-i result false.
// Jokhon onek rokom rasta-r ekta hole-i cholbe tokhon || use koro.
// Trap: || ke "ekta-i true hote hobe" mone koro na, duto true hole-o true.

// ---- CODE ----
console.log("true  || true  =", true || true);
console.log("true  || false =", true || false);
console.log("false || true  =", false || true);
console.log("false || false =", false || false);

const isAdmin = false;
const isOwner = true;
console.log("isAdmin =", isAdmin, "| isOwner =", isOwner);
console.log("isAdmin || isOwner =", isAdmin || isOwner);

if (isAdmin || isOwner) {
  console.log("Settings page kholá jabe");
} else {
  console.log("Settings page bondho");
}

// ---- OUTPUT ----
// TO_FILL

// ---- UTTOR (short answer) ----
// || ekta pash true holei true dey, duto false hole-i sudhu false.
