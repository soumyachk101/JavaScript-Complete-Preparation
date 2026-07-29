/* =============================================================
   09-Objects / 02-methods-and-this / Q02
   ============================================================= */

// ---- QUESTION ----
// What is ES6 shorthand method syntax and how does it differ from the old style?

// ---- BEKKHA (Bangla) ----
// Purono style: greet: function () {}. Notun shorthand: greet() {}.
// Kom lekha, ar same behaviour - this normal niyome-i kaj kore.
// Ekta chhoto difference: shorthand method-e nijer naam automatic paoya jay,
// ar shorthand method constructor hisebe new diye call kora jay na.

// ---- CODE ----
const greetingService = {
  languageName: "Bangla",
  oldStyleGreet: function () {
    return "Namaskar from " + this.languageName;
  },
  shortStyleGreet() {
    return "Hello from " + this.languageName;
  },
};

console.log(greetingService.oldStyleGreet());
console.log(greetingService.shortStyleGreet());
console.log("function naam =", greetingService.shortStyleGreet.name);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// name() {} holo shorthand; kom lekha, this behaviour ek-i thake.
