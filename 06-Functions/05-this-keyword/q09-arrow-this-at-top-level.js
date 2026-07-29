/* =============================================================
   06-Functions / 05-this-keyword / Q09
   ============================================================= */

// ---- QUESTION ----
// What is `this` inside an arrow function defined at the top level of a Node module?

// ---- BEKKHA (Bangla) ----
// Arrow function nijer this banay na, outer scope theke ney. Top level-e lekha
// arrow-er outer scope holo module scope, jekhane this === module.exports.
// Tai arrow-er bhitore-o this hoy faka object {}. Eta bujhle bojha jay kano
// top level arrow-ke object method banano bhul.

// ---- CODE ----
const showTopLevelThis = () => {
  console.log("arrow-er this === module.exports ->", this === module.exports);
  console.log("arrow-er this ->", this);
};

showTopLevelThis();

// ---- OUTPUT ----
// arrow-er this === module.exports -> true
// arrow-er this -> {}

// ---- UTTOR (short answer) ----
// Top level arrow outer module scope theke this ney, mane module.exports ({}).
