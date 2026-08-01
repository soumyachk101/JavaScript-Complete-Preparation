/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q16
   ============================================================= */

// ---- QUESTION ----
// Can a class reach all the way up to its grandparent's method, skipping its
// immediate parent's override?

// ---- EXPLANATION ----
// super always refers to the class's own direct parent, so
// GrandChild's super.describe() calls Child's version, not Grandparent's
// directly.
// To reach the grandparent's version from GrandChild, Child's own
// describe() has to call super.describe() too, chaining the call one level
// at a time up the ladder.
// The trap is expecting `super.super` or similar to skip a level -> that
// syntax does not exist, each class can only call directly into its own
// parent.

// ---- CODE ----
class Grandparent {
  describe() {
    return "Grandparent";
  }
}

class Parent extends Grandparent {
  describe() {
    return `${super.describe()} -> Parent`;
  }
}

class Child extends Parent {
  describe() {
    return `${super.describe()} -> Child`;
  }
}

const child = new Child();
console.log("chained super reaches the grandparent through the parent:", child.describe());

// ---- OUTPUT ----
// chained super reaches the grandparent through the parent: Grandparent -> Parent -> Child

// ---- ANSWER ----
// super only calls the direct parent, so reaching a grandparent's method
// requires each level in between to also call super in its own override.
