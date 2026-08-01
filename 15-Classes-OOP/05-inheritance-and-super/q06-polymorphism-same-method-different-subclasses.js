/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q06
   ============================================================= */

// ---- QUESTION ----
// What does polymorphism look like when calling the same method name on
// different subclass instances?

// ---- EXPLANATION ----
// Every subclass here overrides the same method name, so calling it looks
// identical at each call site, but which version actually runs depends on
// the real object, not the variable's declared type.
// This is what lets a single loop call `.speak()` on a mixed list of animals
// and get each one's own correct behaviour without checking what kind of
// animal it is first.
// The trap is writing an if/else chain that checks each type manually ->
// polymorphism is exactly what removes the need for that.

// ---- CODE ----
class Animal {
  speak() {
    return "...";
  }
}

class Dog extends Animal {
  speak() {
    return "Woof!";
  }
}

class Cat extends Animal {
  speak() {
    return "Meow!";
  }
}

const animals = [new Dog(), new Cat(), new Animal()];

for (const animal of animals) {
  console.log(`${animal.constructor.name} says: ${animal.speak()}`);
}

// ---- OUTPUT ----
// Dog says: Woof!
// Cat says: Meow!
// Animal says: ...

// ---- ANSWER ----
// Calling the same method name on different subclass instances runs each
// one's own override, giving different results without any type checking.
