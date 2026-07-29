/* =============================================================
   06-Functions / 01-function-basics / Q03
   ============================================================= */

// ---- QUESTION ----
// What happens if you call a function expression before its definition line?

// ---- BEKKHA (Bangla) ----
// Function expression-e shudhu variable-tai hoisted hoy, function body noy.
// `var` diye korle variable undefined thake -> "is not a function" error.
// `const`/`let` diye korle variable TDZ-te thake -> ReferenceError.
// Tai expression sob somoy define korar PORE call korte hobe.

// ---- CODE ----
try {
  console.log(varStyleGreeting("Soumya"));
} catch (caughtError) {
  console.log("var wala error ->", caughtError.message);
}

try {
  console.log(constStyleGreeting("Soumya"));
} catch (caughtError) {
  console.log("const wala error ->", caughtError.message);
}

var varStyleGreeting = function (userName) {
  return "Hi " + userName;
};

const constStyleGreeting = function (userName) {
  return "Hi " + userName;
};

console.log("ekhon shob thik ->", varStyleGreeting("Soumya"), "/", constStyleGreeting("Rahul"));

// ---- OUTPUT ----
// var wala error -> varStyleGreeting is not a function
// const wala error -> Cannot access 'constStyleGreeting' before initialization
// ekhon shob thik -> Hi Soumya / Hi Rahul

// ---- UTTOR (short answer) ----
// Expression-e variable hoist hoy, function value noy. Age call korle error.
