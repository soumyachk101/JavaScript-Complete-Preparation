/* =============================================================
   15-Classes-OOP / 01-class-basics / Q06
   ============================================================= */

// ---- QUESTION ----
// Can you use a class before the line that declares it, the way you can with a
// function declaration?

// ---- EXPLANATION ----
// A function declaration is hoisted and fully usable above its own definition.
// A class name is hoisted too, but it stays uninitialised in the temporal dead
// zone until the `class` line actually runs.
// Touching the name inside that dead zone throws a ReferenceError.
// The trap is reading "classes are not hoisted" literally -> the name is reserved,
// it is just not usable yet.

// ---- CODE ----
console.log("a function declaration is usable early:", buildGreeting("Soumya"));

function buildGreeting(personName) {
  return "Hello, " + personName;
}

try {
  const tooEarly = new SavingsAccount(500);
  console.log("this never runs:", tooEarly);
} catch (error) {
  console.log("using the class early throws:", error.constructor.name);
  console.log("the reason given:", error.message);
}

class SavingsAccount {
  constructor(balanceAmount) {
    this.balanceAmount = balanceAmount;
  }
}

const laterAccount = new SavingsAccount(500);
console.log("after the declaration it works:", laterAccount.balanceAmount);

// ---- OUTPUT ----
// a function declaration is usable early: Hello, Soumya
// using the class early throws: ReferenceError
// the reason given: Cannot access 'SavingsAccount' before initialization
// after the declaration it works: 500

// ---- ANSWER ----
// Functions can be called before their definition, classes cannot: the class name
// sits in the temporal dead zone until its declaration is reached.
