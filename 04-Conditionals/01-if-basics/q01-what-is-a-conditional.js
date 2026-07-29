/* =============================================================
   04-Conditionals / 01-if-basics / Q01
   ============================================================= */

// ---- QUESTION ----
// What is a conditional statement in JavaScript, and how does a basic
// `if` statement decide whether to run its block of code?

// Conditional mane holo shorto. Program-ke siddhanto nite shekhay.
// if (condition) { ... } -> condition true hole block cholé, false hole skip hoy.
// Condition-e je kono expression dite paro, JS take boolean-e convert kore ney.
// Beginner trap: block skip hole kono error hoy na, code chup kore agiye jay.

// ---- CODE ----
const userAge = 20;
console.log("userAge =", userAge);

if (userAge >= 18) {
  console.log("Condition true -> block chollo: adult user");
}

if (userAge >= 60) {
  console.log("Ei line kokhono chhapbe na");
}

console.log("if-er por-er line sob somoy cholé");

// ---- OUTPUT ----
// userAge = 20
// Condition true -> block chollo: adult user
// if-er por-er line sob somoy cholé

// ---- (short answer) ----
// if (condition) { ... } -> condition true hole block cholé, na hole skip.
// Condition false hole error hoy na, sudhu block-ta bad jay.
