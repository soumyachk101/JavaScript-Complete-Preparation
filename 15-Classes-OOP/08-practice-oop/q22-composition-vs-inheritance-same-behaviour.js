/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q22
   ============================================================= */

// ---- QUESTION ----
// How does building the same behaviour with inheritance compare to building
// it with composition?

// ---- EXPLANATION ----
// The inheritance version puts "can fly" logic in a base class and has the
// subclass extend it, so the behaviour is baked into the class chain.
// The composition version instead builds a small flying-behaviour object and
// hands it to the class as a field, so the class "has a" flyer instead of
// "is a" flyer.
// Composition wins when you need to mix and match behaviours freely (a
// FlyingFish is awkward to fit into one inheritance line but trivial to
// compose).

// ---- CODE ----
// -- inheritance version --
class FlyingCreature {
  fly() {
    return `${this.name} flies through the air`;
  }
}

class Eagle extends FlyingCreature {
  constructor(name) {
    super();
    this.name = name;
  }
}

// -- composition version --
const flyingBehaviour = {
  fly(creatureName) {
    return `${creatureName} flies through the air`;
  },
};

class Parrot {
  constructor(name) {
    this.name = name;
    this.flyer = flyingBehaviour;
  }

  fly() {
    return this.flyer.fly(this.name);
  }
}

const eagle = new Eagle("Eagle");
const parrot = new Parrot("Parrot");

console.log("inheritance version:", eagle.fly());
console.log("composition version:", parrot.fly());
console.log("eagle is a FlyingCreature:", eagle instanceof FlyingCreature);
console.log("parrot only has a flyer, it is not one:", parrot instanceof FlyingCreature);

// ---- OUTPUT ----
// inheritance version: Eagle flies through the air
// composition version: Parrot flies through the air
// eagle is a FlyingCreature: true
// parrot only has a flyer, it is not one: false

// ---- ANSWER ----
// Inheritance bakes shared behaviour into the class chain (is-a), while
// composition attaches it as a field (has-a); both produced the same fly()
// output here.
