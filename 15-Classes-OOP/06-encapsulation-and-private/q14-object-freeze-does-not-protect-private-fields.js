/* =============================================================
   15-Classes-OOP / 06-encapsulation-and-private / Q14
   ============================================================= */

// ---- QUESTION ----
// If an instance is frozen, are its private fields frozen too?

// ---- EXPLANATION ----
// Object.freeze only affects an object's normal own properties -> private
// fields are not stored that way at all, so freeze has no effect on them
// whatsoever.
// A method inside the class can still update a private field on a frozen
// instance without any error, because the field write never goes through the
// mechanism freeze actually locks.
// The trap is combining "frozen" and "immutable" as if they were the same
// concept -> freeze only guarantees the public property surface is fixed, it
// says nothing about hidden private state.

// ---- CODE ----
class Meter {
  #reading = 0;

  constructor() {
    Object.freeze(this);
  }

  recordReading(value) {
    this.#reading = value; // still works, freeze does not touch private fields
    return this.#reading;
  }
}

const meter = new Meter();
console.log("instance is frozen:", Object.isFrozen(meter));
console.log("private field can still change:", meter.recordReading(42));
console.log("and again:", meter.recordReading(99));

// ---- OUTPUT ----
// instance is frozen: true
// private field can still change: 42
// and again: 99

// ---- ANSWER ----
// Object.freeze only locks normal public properties; private fields sit
// outside that mechanism and can still be changed by the class's own
// methods.
