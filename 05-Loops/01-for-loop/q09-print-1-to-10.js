/* =============================================================
   05-Loops / 01-for-loop / Q09
   ============================================================= */

// ---- QUESTION ----
// Write a for loop that prints the numbers 1 to 10.

// ---- EXPLANATION ----
// The counter starts at 1, the condition is <= 10, and it increases by 1
// each time. If you start the index at 0 instead, the condition would need
// to be <= 9 or < 10 — either works, but pick one and remember it.

// ---- CODE ----
for (let number = 1; number <= 10; number++) {
  console.log("number:", number);
}

// ---- OUTPUT ----
// number: 1
// number: 2
// ... (and so on)
// number: 10

// ---- ANSWER ----
// for (let number = 1; number <= 10; number++) { console.log(number); }
