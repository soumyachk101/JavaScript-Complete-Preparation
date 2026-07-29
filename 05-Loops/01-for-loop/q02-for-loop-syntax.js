/* =============================================================
   05-Loops / 01-for-loop / Q02
   ============================================================= */

// ---- QUESTION ----
// What is the exact syntax of a `for` loop? Name each of its three parts.

// ---- EXPLANATION ----
// for (initialization; condition; update) { body }
//   initialization -> creates the counter variable, runs only ONCE
//   condition      -> checked BEFORE the body each time; if true, body runs
//   update         -> runs AFTER the body each time
// The three parts are separated by semicolons (;), not commas.

// ---- CODE ----
for (let studentNumber = 1; studentNumber <= 3; studentNumber++) {
  //   ^ init            ^ condition          ^ update
  console.log("Student number:", studentNumber);
}

// ---- OUTPUT ----
// Student number: 1
// Student number: 2
// Student number: 3

// ---- ANSWER ----
// for (init; condition; update) { body } — the three parts are separated by semicolons.
