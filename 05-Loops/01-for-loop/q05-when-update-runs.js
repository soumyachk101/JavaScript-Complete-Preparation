/* =============================================================
   05-Loops / 01-for-loop / Q05
   ============================================================= */

// ---- QUESTION ----
// When exactly does `i++` (the update expression) run — before or after the body?

// ---- BEKKHA (Bangla) ----
// Body sesh hoar PORE update cholé, tarpor condition abar check hoy.
// Tai prothom iteration-e counter-er sei value-i thake ja init-e dewa
// hoyechilo. Ei bepar-ta bhul bujhle off-by-one bug hoy.

// ---- CODE ----
for (let attempt = 0; attempt < 3; attempt++) {
  console.log("body-r shurute attempt =", attempt);
  console.log("body-r shese attempt =", attempt, "(update ekhono hoy ni)");
}

// ---- OUTPUT ----
// body-r shurute attempt = 0
// body-r shese attempt = 0 (update ekhono hoy ni)
// body-r shurute attempt = 1
// body-r shese attempt = 1 (update ekhono hoy ni)
// body-r shurute attempt = 2
// body-r shese attempt = 2 (update ekhono hoy ni)

// ---- UTTOR (short answer) ----
// Update body-r pore cholé, porer condition check-er age.
