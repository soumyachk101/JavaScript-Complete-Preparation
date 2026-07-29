/* =============================================================
   15-Classes-OOP / 07-prototypes-behind-classes / Q05
   ============================================================= */

// ---- QUESTION ----
// Why are methods put on the prototype instead of on every instance?

// ---- EXPLANATION ----
// A method on the prototype exists exactly once in memory, no matter how many
// instances you create.
// A method assigned inside the constructor is a fresh function object for every
// single instance -> a thousand instances means a thousand copies.
// Both versions work, but the prototype version is what classes do by default.
// The trap is defining methods as arrow-function class fields without realising you
// have given up that sharing.

// ---- CODE ----
class SharedGreeter {
  constructor(personName) {
    this.personName = personName;
  }

  greet() {
    return "hello " + this.personName;
  }
}

class CopiedGreeter {
  constructor(personName) {
    this.personName = personName;
    this.greet = function () {
      return "hello " + this.personName;
    };
  }
}

const sharedOne = new SharedGreeter("Soumya");
const sharedTwo = new SharedGreeter("Riya");
const copiedOne = new CopiedGreeter("Soumya");
const copiedTwo = new CopiedGreeter("Riya");

console.log("shared greet works:", sharedOne.greet());
console.log("shared methods are one function:", sharedOne.greet === sharedTwo.greet);
console.log("copied methods are separate:", copiedOne.greet === copiedTwo.greet);
console.log("shared instance own keys:", Object.keys(sharedOne));
console.log("copied instance own keys:", Object.keys(copiedOne));

// ---- OUTPUT ----

// ---- ANSWER ----
// Prototype methods are stored once and reused by every instance, while methods
// created in the constructor are duplicated per object.
