/* =============================================================
   06-Functions / 03-arrow-functions / Q12
   ============================================================= */

// ---- QUESTION ----
// What happens when you use the `arguments` object inside an arrow function?

// ---- BEKKHA (Bangla) ----
// Normal function er nijer ekta `arguments` object thake, ja shob passed value dhore rakhe.
// Arrow function er nijer `arguments` NEI -- `this` er motoi eta outer function theke ashe.
// Tai arrow er bhitore `arguments` likhle nijer argument na, baire wala function er argument dekhabe.
// Common bug: arrow function e `arguments.length` diye count korar chesta -- ekdom bhul answer ashe,
// karon eta enclosing function er arguments count dekhay.

// ---- CODE ----
function normalCounter() {
  console.log("normal function arguments length:", arguments.length);
  console.log("normal function first argument:", arguments[0]);
}
normalCounter("alpha", "beta", "gamma");

function outerLogger() {
  const innerArrow = () => {
    console.log("arrow arguments length:", arguments.length);
    console.log("arrow arguments[0]:", arguments[0]);
  };
  innerArrow("arrow-own-value");
}
outerLogger("outer-one", "outer-two");

// ---- OUTPUT ----
// normal function arguments length: 3
// normal function first argument: alpha
// arrow arguments length: 2
// arrow arguments[0]: outer-one

// ---- UTTOR (short answer) ----
// Arrow function er nijer `arguments` object nei, se outer function er ta dekhe.
// Tai arrow e argument count korte `arguments` use kora jabe na.
