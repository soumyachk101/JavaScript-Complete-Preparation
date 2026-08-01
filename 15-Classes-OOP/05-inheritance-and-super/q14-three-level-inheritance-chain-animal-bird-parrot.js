/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q14
   ============================================================= */

// ---- QUESTION ----
// How does a three-level inheritance chain flow from the base class down to
// the most specific one?

// ---- EXPLANATION ----
// Each level only adds what is new at that level: Animal knows a name, Bird
// adds flying, Parrot adds talking -> nobody repeats what a level above it
// already handles.
// Each constructor calls super(...) to run everything above it, so a Parrot
// ends up with all three levels of setup applied in order.
// The trap is duplicating logic at each level "to be safe" -> the whole point
// of the chain is that each class only owns its own new behaviour.

// ---- CODE ----
class Animal {
  constructor(name) {
    this.name = name;
  }

  describe() {
    return `${this.name} is an animal`;
  }
}

class Bird extends Animal {
  constructor(name, canFly) {
    super(name);
    this.canFly = canFly;
  }

  describe() {
    return `${super.describe()} and a bird (can fly: ${this.canFly})`;
  }
}

class Parrot extends Bird {
  constructor(name, phrase) {
    super(name, true);
    this.phrase = phrase;
  }

  describe() {
    return `${super.describe()} that can say "${this.phrase}"`;
  }
}

const polly = new Parrot("Polly", "hello there");
console.log(polly.describe());
console.log("instanceof at every level:", polly instanceof Parrot, polly instanceof Bird, polly instanceof Animal);

// ---- OUTPUT ----
// Polly is an animal and a bird (can fly: true) that can say "hello there"
// instanceof at every level: true true true

// ---- ANSWER ----
// Each class in the chain adds only its own new field and behaviour, calling
// super() to reuse everything the levels above it already set up.
