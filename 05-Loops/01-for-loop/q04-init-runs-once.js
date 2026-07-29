/* =============================================================
   05-Loops / 01-for-loop / Q04
   ============================================================= */

// ---- QUESTION ----
// How many times does the initialization part of a for loop run?

// ---- BEKKHA (Bangla) ----
// Sudhu EK BAR, loop shuru hobar somoy. Tai ekhane bhari kaj korle-o khoroch
// ek bar-er. Niche ekta function theke init kora holo — dekho seta ek bar-i
// print korche.

// ---- CODE ----
function getStartValue() {
  console.log("  getStartValue() call holo");
  return 0;
}

for (let index = getStartValue(); index < 3; index++) {
  console.log("index =", index);
}

// ---- OUTPUT ----
//   getStartValue() call holo
// index = 0
// index = 1
// index = 2

// ---- UTTOR (short answer) ----
// Init ek bar-i cholé — puro loop-e ekbar.
