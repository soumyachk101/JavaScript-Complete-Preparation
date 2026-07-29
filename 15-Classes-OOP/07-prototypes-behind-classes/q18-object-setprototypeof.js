/* =============================================================
   15-Classes-OOP / 07-prototypes-behind-classes / Q18
   ============================================================= */

// ---- QUESTION ----
// What does Object.setPrototypeOf do and why is it discouraged?

// ---- EXPLANATION ----
// It rewires an existing object's hidden link to point at a different prototype,
// changing what the object inherits from that moment on.
// It works, but engines optimise objects by their shape, and re-pointing the
// prototype of a live object throws that optimisation away -> it is slow.
// Object.create sets the same link at creation time with none of that cost, so it
// is the preferred tool.
// The trap is using it to "convert" a plain object into a class instance -> it
// gains the methods but never runs the constructor, so fields stay missing.

// ---- CODE ----
class Animal {
  speak() {
    return "some sound";
  }
}
class Dog {
  speak() {
    return "woof";
  }
}

const rescuedPet = new Animal();
console.log("before rewiring:", rescuedPet.speak());

Object.setPrototypeOf(rescuedPet, Dog.prototype);
console.log("after rewiring:", rescuedPet.speak());
console.log("now an instance of Dog?", rescuedPet instanceof Dog);
console.log("still an instance of Animal?", rescuedPet instanceof Animal);

class Invoice {
  constructor(amount) {
    this.amount = amount;
  }
  total() {
    return "total is " + this.amount;
  }
}
const fakeInvoice = Object.setPrototypeOf({}, Invoice.prototype);
console.log("methods arrive but fields do not:", fakeInvoice.total());

// ---- OUTPUT ----

// ---- ANSWER ----
// setPrototypeOf changes an object's inheritance after creation; it is slow and
// skips constructor logic, so prefer Object.create or a real `new`.
