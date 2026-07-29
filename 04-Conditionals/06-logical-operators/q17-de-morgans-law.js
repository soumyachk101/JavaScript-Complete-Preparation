/* =============================================================
   04-Conditionals / 06-logical-operators / Q17
   ============================================================= */

// ---- QUESTION ----
// What is De Morgan's law for logical operators, and can you prove that
// `!(a && b)` equals `!a || !b` for every combination of values?

// ---- BEKKHA (Bangla) ----
// De Morgan bole: NOT bhitore dhukale && ar || jaega bodlay.
// !(A && B) === !A || !B
// !(A || B) === !A && !B
// Proof: char-ta combination-e dutoi side milie dekho, sob khetre same.
// Kaje lage jokhon negative condition ke positive kore lekhte chao.

// ---- CODE ----
const booleanValues = [true, false];

for (const isOnline of booleanValues) {
  for (const hasPermission of booleanValues) {
    const leftSide = !(isOnline && hasPermission);
    const rightSide = !isOnline || !hasPermission;
    console.log("isOnline =", isOnline, "| hasPermission =", hasPermission, "| !(a && b) =", leftSide, "| !a || !b =", rightSide, "| same =", leftSide === rightSide);
  }
}

console.log("---- doshor niyom ----");
for (const isOnline of booleanValues) {
  for (const hasPermission of booleanValues) {
    const leftSide = !(isOnline || hasPermission);
    const rightSide = !isOnline && !hasPermission;
    console.log("isOnline =", isOnline, "| hasPermission =", hasPermission, "| !(a || b) =", leftSide, "| !a && !b =", rightSide, "| same =", leftSide === rightSide);
  }
}

// ---- OUTPUT ----
// TO_FILL

// ---- UTTOR (short answer) ----
// !(a && b) === !a || !b ebong !(a || b) === !a && !b.
// NOT bhitore dhukale operator ulte jay.
