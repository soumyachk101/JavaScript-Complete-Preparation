/* =============================================================
   05-Loops / 02-while-loop / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the syntax of a `while` loop and how does it differ from `for`?

// ---- BEKKHA (Bangla) ----
// while (condition) { body } — sudhu condition ta header-e thake.
// init loop-er BAIRE likhte hoy, ar update body-r BHITORE likhte hoy.
// for-e tinte jinis ek jaygay thake, while-e tin jaygay chhoriye thake —
// tai update bhule jawa-r bhoy beshi.

// ---- CODE ----
let attemptNumber = 1;              // init — baire

while (attemptNumber <= 3) {        // condition — header-e
  console.log("attempt:", attemptNumber);
  attemptNumber++;                  // update — bhitore
}

console.log("loop sesh, attemptNumber ekhon:", attemptNumber);

// ---- OUTPUT ----
// attempt: 1
// attempt: 2
// attempt: 3
// loop sesh, attemptNumber ekhon: 4

// ---- UTTOR (short answer) ----
// while (condition) { body } — init baire, update bhitore.
