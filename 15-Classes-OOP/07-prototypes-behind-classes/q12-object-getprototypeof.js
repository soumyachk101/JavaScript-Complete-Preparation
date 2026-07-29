/* =============================================================
   15-Classes-OOP / 07-prototypes-behind-classes / Q12
   ============================================================= */

// ---- QUESTION ----
// How do you read an object's prototype properly, and why prefer Object.getPrototypeOf over __proto__?

// ---- EXPLANATION ----
// `Object.getPrototypeOf(someObject)` returns the object one step up the chain.
// `__proto__` returns the same thing but it is a legacy accessor kept only for
// backwards compatibility, and it does not exist on Object.create(null) objects.
// Calling getPrototypeOf twice walks two steps, which is how you inspect a chain by
// hand.
// The trap is passing `null` or `undefined` to it -> that throws, so guard first.

// ---- CODE ----
class Instrument {
  play() {
    return "generic sound";
  }
}
class Guitar extends Instrument {
  play() {
    return "strum";
  }
}

const acousticGuitar = new Guitar();
const oneStepUp = Object.getPrototypeOf(acousticGuitar);
const twoStepsUp = Object.getPrototypeOf(oneStepUp);

console.log("one step up is Guitar.prototype?", oneStepUp === Guitar.prototype);
console.log("two steps up is Instrument.prototype?", twoStepsUp === Instrument.prototype);
console.log("getPrototypeOf agrees with __proto__:", oneStepUp === acousticGuitar.__proto__);

const bareObject = Object.create(null);
console.log("__proto__ on a bare object:", bareObject.__proto__);
console.log("getPrototypeOf on a bare object:", Object.getPrototypeOf(bareObject));

try {
  Object.getPrototypeOf(null);
} catch (error) {
  console.log("getPrototypeOf(null):", error.message);
}

// ---- OUTPUT ----

// ---- ANSWER ----
// Object.getPrototypeOf is the standard way to read the next link in the chain;
// __proto__ is a legacy accessor that can be missing.
