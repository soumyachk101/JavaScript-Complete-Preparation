/* =============================================================
   09-Objects / 02-methods-and-this / Q02
   ============================================================= */

// ---- QUESTION ----
// What is ES6 shorthand method syntax and how does it differ from the old style?

// ---- EXPLANATION ----
// Old style: greet: function () {}. New shorthand: greet() {}.
// Less to write, and the same behavior — this works exactly the normal way.
// One small difference: a shorthand method automatically gets its own
// name, and a shorthand method cannot be called as a constructor with new.

// ---- CODE ----
const greetingService = {
  languageName: "Bangla",
  oldStyleGreet: function () {
    return "Greetings from " + this.languageName;
  },
  shortStyleGreet() {
    return "Hello from " + this.languageName;
  },
};

console.log(greetingService.oldStyleGreet());
console.log(greetingService.shortStyleGreet());
console.log("function name =", greetingService.shortStyleGreet.name);

// ---- OUTPUT ----
// Greetings from Bangla
// Hello from Bangla
// function name = shortStyleGreet

// ---- ANSWER ----
// name() {} is the shorthand; less to write, and this behaves the same way.
