/* =============================================================
   06-Functions / 08-practice-problems / Q14
   ============================================================= */

// ---- QUESTION ----
// An object literal has one regular method and one arrow-function method, both
// reading `this.label`. What does each one print in a Node.js CommonJS file, and why?

// ---- BEKKHA (Bangla) ----
// Regular function e `this` call korar somoy thik hoy -> `counterObject.regularMethod()`
// mane `this === counterObject`, tai label pawa jay.
// Arrow function er nijer `this` nei, se jekhane lekha hoyeche sei outer scope
// theke `this` dhar kore. Object literal kono scope banay na, tai module er
// top-level `this` (CommonJS e `module.exports`, mane `{}`) chole ashe.
// Common bug: object method arrow diye lekha -> `this.label` sob somoy undefined.

// ---- CODE ----
const counterObject = {
  label: "counter",
  regularMethod: function () {
    return "regular this.label -> " + this.label;
  },
  arrowMethod: () => {
    return "arrow this.label -> " + this.label;
  },
};

console.log(counterObject.regularMethod());
console.log(counterObject.arrowMethod());
console.log("module top-level this ->", JSON.stringify(this));
console.log("this === module.exports ->", this === module.exports);

// ---- OUTPUT ----
// regular this.label -> counter
// arrow this.label -> undefined
// module top-level this -> {}
// this === module.exports -> true

// ---- UTTOR (short answer) ----
// Object method arrow diye likhle `this` object ke point kore na, outer scope ke kore.
// Method lagle regular function ba shorthand syntax use koro.
