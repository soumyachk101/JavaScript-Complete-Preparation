/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q07
   ============================================================= */

// ---- QUESTION ----
// How does instanceof behave across more than one level of inheritance?

// ---- EXPLANATION ----
// instanceof walks the whole prototype chain, not just the immediate parent,
// so an instance of the most specific class is also an instance of every
// class above it.
// A class higher up the chain, though, is never an instance of a class below
// it -> inheritance only flows one direction.
// The trap is assuming instanceof only checks the direct parent -> it checks
// every link all the way up to Object.

// ---- CODE ----
class Animal {}
class Mammal extends Animal {}
class Dog extends Mammal {}

const puppy = new Dog();

console.log("puppy instanceof Dog:", puppy instanceof Dog);
console.log("puppy instanceof Mammal:", puppy instanceof Mammal);
console.log("puppy instanceof Animal:", puppy instanceof Animal);
console.log("puppy instanceof Object:", puppy instanceof Object);

const genericAnimal = new Animal();
console.log("genericAnimal instanceof Dog:", genericAnimal instanceof Dog);

// ---- OUTPUT ----
// puppy instanceof Dog: true
// puppy instanceof Mammal: true
// puppy instanceof Animal: true
// puppy instanceof Object: true
// genericAnimal instanceof Dog: false

// ---- ANSWER ----
// instanceof checks the entire prototype chain, so an instance matches every
// class above it, but a base class instance never matches a subclass.
