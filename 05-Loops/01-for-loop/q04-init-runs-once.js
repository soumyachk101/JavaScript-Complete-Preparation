/* =============================================================
   05-Loops / 01-for-loop / Q04
   ============================================================= */

// ---- QUESTION ----
// How many times does the initialization part of a for loop run?

// ---- EXPLANATION ----
// It runs only ONCE, when the loop starts. So even if it does heavy work,
// that cost is paid only once. Below, the init is done via a function call —
// notice that it prints only once.

// ---- CODE ----
function getStartValue() {
  console.log("  getStartValue() was called");
  return 0;
}

for (let index = getStartValue(); index < 3; index++) {
  console.log("index =", index);
}

// ---- OUTPUT ----
//   getStartValue() was called
// index = 0
// index = 1
// index = 2

// ---- ANSWER ----
// Init runs only once — a single time for the whole loop.
