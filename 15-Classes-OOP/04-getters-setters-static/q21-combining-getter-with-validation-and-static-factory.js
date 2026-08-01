/* =============================================================
   15-Classes-OOP / 04-getters-setters-static / Q21
   ============================================================= */

// ---- QUESTION ----
// How can a computed getter, a validating setter, and a static factory method
// all live on the same class?

// ---- EXPLANATION ----
// The constructor and the setter share one validation rule, since the
// constructor assigns through `this.celsius = value`, which runs the setter
// too.
// The static factory (fromFahrenheit) converts its input and then delegates
// to the real constructor, so the same validation still applies no matter how
// the instance was built.
// The getter (fahrenheit) is purely computed from the stored celsius value,
// never stored separately.

// ---- CODE ----
class Temperature {
  #celsius;

  constructor(celsius) {
    this.celsius = celsius;
  }

  set celsius(value) {
    if (value < -273.15) {
      throw new RangeError("temperature cannot be below absolute zero");
    }
    this.#celsius = value;
  }

  get celsius() {
    return this.#celsius;
  }

  get fahrenheit() {
    return (this.#celsius * 9) / 5 + 32;
  }

  static fromFahrenheit(fahrenheitValue) {
    return new Temperature(((fahrenheitValue - 32) * 5) / 9);
  }
}

const boilingPoint = new Temperature(100);
console.log("celsius:", boilingPoint.celsius, "fahrenheit:", boilingPoint.fahrenheit);

const bodyTemp = Temperature.fromFahrenheit(98.6);
console.log("built via factory, celsius:", bodyTemp.celsius.toFixed(1));

try {
  new Temperature(-300);
} catch (error) {
  console.log("caught:", error.constructor.name, "-", error.message);
}

try {
  Temperature.fromFahrenheit(-500);
} catch (error) {
  console.log("factory input still goes through validation:", error.constructor.name);
}

// ---- OUTPUT ----
// celsius: 100 fahrenheit: 212
// built via factory, celsius: 37.0
// caught: RangeError - temperature cannot be below absolute zero
// factory input still goes through validation: RangeError

// ---- ANSWER ----
// The factory converts input and calls the real constructor, so the same
// setter validation and getter computation apply no matter which path built
// the instance.
