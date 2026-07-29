/* =============================================================
   05-Loops / 03-do-while-loop / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the syntax of a do-while loop?

// ---- BEKKHA (Bangla) ----
// do { body } while (condition);
// Khyal koro — shesh-e SEMICOLON lagbe. Eta-i ekmatro loop jekhane semicolon
// baddhotamulok.

// ---- CODE ----
let menuChoice = 1;

do {
  console.log("menu option:", menuChoice);
  menuChoice++;
} while (menuChoice <= 3);

console.log("menu sesh");

// ---- OUTPUT ----
// menu option: 1
// menu option: 2
// menu option: 3
// menu sesh

// ---- UTTOR (short answer) ----
// do { ... } while (condition);  — shesh-e semicolon obossoi.
