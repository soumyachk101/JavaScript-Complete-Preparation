/* =============================================================
   15-Classes-OOP / 04-getters-setters-static / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you keep a class-wide counter private while still letting outside
// code read its current value?

// ---- EXPLANATION ----
// A static private field (`static #count`) is shared by the class the same
// way a normal static field is, but it cannot be read or written from outside
// the class body at all.
// A static getter is the controlled window onto it, so outside code can read
// the count but never reset or tamper with it directly.
// This is the static-level version of the private-field-plus-getter pattern
// used earlier at the instance level.

// ---- CODE ----
class Widget {
  static #instancesBuilt = 0;

  constructor() {
    Widget.#instancesBuilt += 1;
  }

  static get instancesBuilt() {
    return Widget.#instancesBuilt;
  }
}

console.log("before creating any widgets:", Widget.instancesBuilt);

new Widget();
new Widget();
new Widget();

console.log("after creating three widgets:", Widget.instancesBuilt);
console.log("there is no public way to reset it:", Object.keys(Widget));

// ---- OUTPUT ----
// before creating any widgets: 0
// after creating three widgets: 3
// there is no public way to reset it: []

// ---- ANSWER ----
// A static private field tracks the shared count invisibly, and a static
// getter is the only way outside code can read it.
