/* =============================================================
   05-Loops / 01-for-loop / Q01
   ============================================================= */

// ---- QUESTION ----
// What is a loop, and why do we need one instead of repeating code?

// ---- BEKKHA (Bangla) ----
// Loop mane eki kaj bar bar korano. Ek-i console.log 5 bar copy-paste korle
// code lomba hoy, ar 500 bar korte hole to osombhob. Loop ekta counter
// variable rakhe, prottek bar seta bodlay, ar shorto sotti thaka porjonto
// code cholé.

// ---- CODE ----
// Loop chara (kharap upay):
console.log("Bina loop: line 1");
console.log("Bina loop: line 2");
console.log("Bina loop: line 3");

// Loop diye (bhalo upay):
for (let lineNumber = 1; lineNumber <= 3; lineNumber++) {
  console.log("Loop diye: line", lineNumber);
}

// ---- OUTPUT ----
// Bina loop: line 1
// Bina loop: line 2
// Bina loop: line 3
// Loop diye: line 1
// Loop diye: line 2
// Loop diye: line 3

// ---- UTTOR (short answer) ----
// Loop = repetition-er tool. Kom code, kom bhul, ar somkhya bodlano sohoj.
