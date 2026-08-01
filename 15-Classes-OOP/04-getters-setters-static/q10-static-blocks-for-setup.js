/* =============================================================
   15-Classes-OOP / 04-getters-setters-static / Q10
   ============================================================= */

// ---- QUESTION ----
// What is a static block used for?

// ---- EXPLANATION ----
// A static block runs exactly once, when the class itself is being defined,
// before any instance is ever created.
// It is the place for setup that is too involved for a single static field
// expression, like building a lookup table from other static data.
// The trap is expecting a static block to run per-instance like the
// constructor -> it runs once total, at class definition time.

// ---- CODE ----
class ColorPalette {
  static baseColors = ["red", "green", "blue"];
  static lookupByFirstLetter;

  static {
    console.log("static block running once, at class definition time");
    ColorPalette.lookupByFirstLetter = {};
    for (const color of ColorPalette.baseColors) {
      ColorPalette.lookupByFirstLetter[color[0]] = color;
    }
  }
}

console.log("lookup built by the static block:", ColorPalette.lookupByFirstLetter);

new ColorPalette();
new ColorPalette();
console.log("creating instances does not rerun the static block");
console.log("lookup is still the same object:", ColorPalette.lookupByFirstLetter);

// ---- OUTPUT ----
// static block running once, at class definition time
// lookup built by the static block: { r: 'red', g: 'green', b: 'blue' }
// creating instances does not rerun the static block
// lookup is still the same object: { r: 'red', g: 'green', b: 'blue' }

// ---- ANSWER ----
// A static block runs once when the class is defined, useful for setup that
// needs more than a single expression to compute.
