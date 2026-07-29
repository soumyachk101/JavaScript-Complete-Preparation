/* =============================================================
   05-Loops / 01-for-loop / Q03
   ============================================================= */

// ---- QUESTION ----
// In what exact order do the parts of a for loop execute?

// ---- BEKKHA (Bangla) ----
// Order eta:
//   1) init (ek bar)
//   2) condition check
//   3) body
//   4) update
//   5) abar condition check ... condition false na hoya porjonto
// Niche console.log boshiye nijer chokhe dekho.

// ---- CODE ----
console.log("Loop-er age");

for (let position = 1; console.log("  condition check, position =", position) || position <= 2; position++) {
  console.log("    body cholche, position =", position);
}

console.log("Loop-er pore");

// ---- OUTPUT ----
// Loop-er age
//   condition check, position = 1
//     body cholche, position = 1
//   condition check, position = 2
//     body cholche, position = 2
//   condition check, position = 3
// Loop-er pore

// ---- UTTOR (short answer) ----
// init -> condition -> body -> update -> condition -> body ... -> condition false.
