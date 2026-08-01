/* =============================================================
   15-Classes-OOP / 03-methods-and-this / Q18
   ============================================================= */

// ---- QUESTION ----
// What does this.constructor point to inside an instance method?

// ---- EXPLANATION ----
// Every instance has a hidden link to the class that built it, exposed as
// this.constructor.
// Inside a method, this.constructor is the class itself, so you can create
// another instance of "whatever class this is" without hardcoding its name.
// The trap is confusing this.constructor (the class/function) with
// this.constructor.name (a string) -> they answer different questions.

// ---- CODE ----
class Cloneable {
  constructor(label) {
    this.label = label;
  }

  makeSimilar(newLabel) {
    return new this.constructor(newLabel);
  }
}

const original = new Cloneable("first");
const clone = original.makeSimilar("second");

console.log("this.constructor === Cloneable:", original.constructor === Cloneable);
console.log("clone is an instance of Cloneable:", clone instanceof Cloneable);
console.log("clone label:", clone.label);
console.log("original label unchanged:", original.label);

// ---- OUTPUT ----
// this.constructor === Cloneable: true
// clone is an instance of Cloneable: true
// clone label: second
// original label unchanged: first

// ---- ANSWER ----
// this.constructor holds a live reference to the class that created the
// instance, letting a method build another instance without naming the class.
