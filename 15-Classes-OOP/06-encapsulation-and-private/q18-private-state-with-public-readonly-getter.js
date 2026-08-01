/* =============================================================
   15-Classes-OOP / 06-encapsulation-and-private / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you expose private state as read-only, with no way for outside code
// to assign to it directly?

// ---- EXPLANATION ----
// Declaring only a getter (no matching setter) for a property backed by a
// #field gives outside code a way to read the current value but no property
// to assign into at all.
// Any internal change to the private field still has to go through the
// class's own methods, which can apply whatever rules they like before
// touching it.
// This is the read-only pattern from folder 04 combined with real # privacy
// instead of just a getter over a normal field -> outside code cannot even
// see the field's name.

// ---- CODE ----
class Thermometer {
  #currentReading;

  constructor(startingReading) {
    this.#currentReading = startingReading;
  }

  recordNewReading(value) {
    this.#currentReading = value;
  }

  get currentReading() {
    return this.#currentReading;
  }
}

const thermometer = new Thermometer(20);
console.log("initial reading:", thermometer.currentReading);

thermometer.recordNewReading(24);
console.log("reading after an internal update:", thermometer.currentReading);

try {
  thermometer.currentReading = 100;
} catch (error) {
  console.log("caught:", error.constructor.name);
}
console.log("value is unchanged by the failed assignment:", thermometer.currentReading);

// ---- OUTPUT ----
// initial reading: 20
// reading after an internal update: 24
// value is unchanged by the failed assignment: 24

// ---- ANSWER ----
// A getter with no setter over a private field gives outside code a read-only
// view, while the class's own methods remain the only way to change it.
