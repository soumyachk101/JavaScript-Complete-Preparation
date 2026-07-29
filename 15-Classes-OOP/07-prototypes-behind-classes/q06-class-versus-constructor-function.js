/* =============================================================
   15-Classes-OOP / 07-prototypes-behind-classes / Q06
   ============================================================= */

// ---- QUESTION ----
// What does class syntax conceptually compile down to?

// ---- EXPLANATION ----
// A class is mostly sugar over a constructor function plus prototype methods.
// The constructor body becomes the function body, and every method in the class
// body becomes a property on `TheClass.prototype`.
// Below, the class version and the hand-written version produce instances with the
// same own keys and the same prototype method names.
// The trap is calling it "just sugar" and stopping there -> classes also add strict
// mode, non-enumerable methods, and a hard error if you call them without `new`.

// ---- CODE ----
class TemperatureClass {
  constructor(celsius) {
    this.celsius = celsius;
  }

  toFahrenheit() {
    return this.celsius * 1.8 + 32;
  }
}

function TemperatureFunction(celsius) {
  this.celsius = celsius;
}
TemperatureFunction.prototype.toFahrenheit = function () {
  return this.celsius * 1.8 + 32;
};

const fromClass = new TemperatureClass(30);
const fromFunction = new TemperatureFunction(30);

console.log("class result:", fromClass.toFahrenheit());
console.log("function result:", fromFunction.toFahrenheit());
console.log("same own keys:", JSON.stringify(Object.keys(fromClass)) === JSON.stringify(Object.keys(fromFunction)));
console.log("class prototype method names:", Object.getOwnPropertyNames(TemperatureClass.prototype));
console.log("function prototype method names:", Object.getOwnPropertyNames(TemperatureFunction.prototype));

try {
  TemperatureClass(30);
} catch (error) {
  console.log("class called without new:", error.message);
}

// ---- OUTPUT ----

// ---- ANSWER ----
// A class is a constructor function whose methods sit on .prototype, with a few
// extra safety rules baked in.
