/* =============================================================
   04-Conditionals / 06-logical-operators / Q20
   ============================================================= */

// ---- QUESTION ----
// Are the logical `&&` and the bitwise `&` the same operator with a typo
// difference? Show exactly how their results differ.

// ---- BEKKHA (Bangla) ----
// && holo logical operator: operand-er value return kore, short circuit kore.
// & holo bitwise operator: number-e convert kore bit-e bit-e AND kore, number dey.
// Tai 1 && 2 -> 2, kintu 1 & 2 -> 0 (bit-gulo mile na).
// & short circuit kore na, dui pash-i sob somoy evaluate hoy - side effect-o cholé.

// ---- CODE ----
console.log("5 && 3 =", 5 && 3, "| 5 & 3 =", 5 & 3);
console.log("1 && 2 =", 1 && 2, "| 1 & 2 =", 1 & 2);
console.log("true && true =", true && true, "| true & true =", true & true);
console.log("typeof (true && true) =", typeof (true && true));
console.log("typeof (true & true)  =", typeof (true & true));

function checkPermission(label) {
  console.log("  checkPermission() chollo for", label);
  return true;
}

console.log("false && checkPermission('with-and') =", false && checkPermission("with-and"));
console.log("false & checkPermission('with-bitwise') =", false & checkPermission("with-bitwise"));
console.log("dekhó: & er khetre function cholé gelo, && er khetre cholé ni");

// ---- OUTPUT ----
// TO_FILL

// ---- UTTOR (short answer) ----
// && logical, operand-er value dey ar short circuit kore. & bitwise, sob somoy
// number dey ar dui pash-i evaluate kore. Condition-e sob somoy && likho.
