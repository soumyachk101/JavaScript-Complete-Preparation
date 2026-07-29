/* =============================================================
   05-Loops / 01-for-loop / Q17
   ============================================================= */

// ---- QUESTION ----
// What is the scope of a loop counter declared with `let` vs `var`?

// ---- BEKKHA (Bangla) ----
// let diye declare korle counter sudhu loop-er bhitor beche thake — baire
// gele ReferenceError.
// var diye korle seta puro function-e (ba global-e) beche thake, loop sesh
// hoar por-o pawa jay.

// ---- CODE ----
for (let innerCounter = 0; innerCounter < 3; innerCounter++) {
  // innerCounter ekhane dekha jay
}

try {
  console.log(innerCounter);
} catch (error) {
  console.log("let-er khetre:", error.constructor.name, "- baire pawa jay na");
}

for (var outerCounter = 0; outerCounter < 3; outerCounter++) {
  // ...
}
console.log("var-er khetre baire-o pawa jay:", outerCounter);

// ---- OUTPUT ----
// let-er khetre: ReferenceError - baire pawa jay na
// var-er khetre baire-o pawa jay: 3

// ---- UTTOR (short answer) ----
// let = block scope (loop-er bhitor). var = function scope (baire-o thake).
