/* =============================================================
   15-Classes-OOP / 03-methods-and-this / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you define a method inside a class?

// ---- EXPLANATION ----
// A method is written in the class body as a name followed by parentheses and a
// block, with no `function` keyword and no comma between methods.
// Every instance can call it, and inside it `this` points at the instance that
// made the call.
// The trap is copying object literal habits into a class -> commas between the
// members are a syntax error there.

// ---- CODE ----
class Greeter {
  constructor(personName) {
    this.personName = personName;
  }

  sayHello() {
    return `Hello, ${this.personName}`;
  }

  sayGoodbye() {
    return `Goodbye, ${this.personName}`;
  }
}

const greeterForSoumya = new Greeter("Soumya");
console.log(greeterForSoumya.sayHello());
console.log(greeterForSoumya.sayGoodbye());
console.log("type of the method:", typeof greeterForSoumya.sayHello);

// ---- OUTPUT ----
// Hello, Soumya
// Goodbye, Soumya
// type of the method: function

// ---- ANSWER ----
// Methods are declared as bare `name() { ... }` members of the class body and are
// callable on every instance.
