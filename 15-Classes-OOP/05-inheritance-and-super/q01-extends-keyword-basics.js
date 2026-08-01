/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q01
   ============================================================= */

// ---- QUESTION ----
// What does the extends keyword actually give a class?

// ---- EXPLANATION ----
// extends links one class to another so the new class (the subclass) inherits
// every method the parent class defined on its prototype.
// An instance of the subclass can call parent methods directly, as if they
// were defined on the subclass itself.
// The trap is thinking extends copies the methods -> it actually links
// prototypes together, so a later change to the parent's method would affect
// the subclass too.

// ---- CODE ----
class Animal {
  speak() {
    return "some generic animal sound";
  }
}

class Dog extends Animal {}

const genericAnimal = new Animal();
const puppy = new Dog();

console.log("parent instance:", genericAnimal.speak());
console.log("subclass instance inherits the method:", puppy.speak());
console.log("puppy is an instance of Dog:", puppy instanceof Dog);
console.log("puppy is also an instance of Animal:", puppy instanceof Animal);

// ---- OUTPUT ----
// parent instance: some generic animal sound
// subclass instance inherits the method: some generic animal sound
// puppy is an instance of Dog: true
// puppy is also an instance of Animal: true

// ---- ANSWER ----
// extends links the subclass's prototype to the parent's, so subclass
// instances inherit every parent method automatically.
