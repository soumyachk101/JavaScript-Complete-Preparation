/* =============================================================
   05-Loops / 03-do-while-loop / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the syntax of a do-while loop?

// ---- EXPLANATION ----
// do { body } while (condition);
// Notice — a SEMICOLON is required at the end. This is the only loop where
// the semicolon is mandatory.

// ---- CODE ----
let menuChoice = 1;

do {
  console.log("menu option:", menuChoice);
  menuChoice++;
} while (menuChoice <= 3);

console.log("menu finished");

// ---- OUTPUT ----
// menu option: 1
// menu option: 2
// menu option: 3
// menu finished

// ---- ANSWER ----
// do { ... } while (condition);  — a semicolon at the end is required.
