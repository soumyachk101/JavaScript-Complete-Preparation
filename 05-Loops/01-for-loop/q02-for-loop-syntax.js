/* =============================================================
   05-Loops / 01-for-loop / Q02
   ============================================================= */

// ---- QUESTION ----
// What is the exact syntax of a `for` loop? Name each of its three parts.

// ---- BEKKHA (Bangla) ----
// for (initialization; condition; update) { body }
//   initialization -> counter variable toiri, sudhu EK BAR cholé
//   condition      -> prottek bar body-r AGE check hoy, true hole body cholé
//   update         -> prottek bar body-r PORE cholé
// Tinte part semicolon (;) diye alada, comma diye noy.

// ---- CODE ----
for (let studentNumber = 1; studentNumber <= 3; studentNumber++) {
  //   ^ init            ^ condition          ^ update
  console.log("Student number:", studentNumber);
}

// ---- OUTPUT ----
// Student number: 1
// Student number: 2
// Student number: 3

// ---- UTTOR (short answer) ----
// for (init; condition; update) { body } — semicolon diye tinte part alada.
