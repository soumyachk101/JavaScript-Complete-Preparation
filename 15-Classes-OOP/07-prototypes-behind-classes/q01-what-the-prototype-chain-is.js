/* =============================================================
   15-Classes-OOP / 07-prototypes-behind-classes / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the prototype chain and why can an object use a method it never defined?

// ---- EXPLANATION ----
// Every object has a hidden link to another object called its prototype.
// When you read a property, JavaScript looks on the object itself first; if it is
// not there it follows the hidden link and looks on the prototype, and so on.
// A class instance stores only its own fields -> the methods live one step up on
// the prototype, which is why the instance can still call them.
// The trap is thinking the method was copied into the instance. It was not.

// ---- CODE ----
class Notebook {
  constructor(ownerName) {
    this.ownerName = ownerName;
  }

  describe() {
    return "notebook owned by " + this.ownerName;
  }
}

const firstNotebook = new Notebook("Soumya");

console.log("own keys of the instance:", Object.keys(firstNotebook));
console.log("instance has its own describe?", firstNotebook.hasOwnProperty("describe"));
console.log("but calling it still works:", firstNotebook.describe());
console.log("describe lives on the prototype?", Notebook.prototype.hasOwnProperty("describe"));

// ---- OUTPUT ----

// ---- ANSWER ----
// Objects delegate lookups up a hidden chain of prototypes, so an instance can use
// methods that are stored on its prototype instead of on itself.
