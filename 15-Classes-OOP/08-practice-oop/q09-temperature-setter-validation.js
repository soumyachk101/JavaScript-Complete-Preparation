/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q09
   ============================================================= */

// ---- QUESTION ----
// How does a setter enforce a physical limit like absolute zero?

// ---- EXPLANATION ----
// A setter is a function that looks like an assignment, so you can put a rule in
// front of every write without changing how callers write code.
// Validating in the setter and calling that same setter from the constructor means
// one rule covers both creation and later updates.
// The trap is validating only in the constructor -> an object created correctly can
// still be dragged below absolute zero by a later assignment.

// ---- CODE ----
const ABSOLUTE_ZERO_CELSIUS = -273.15;

class SafeTemperature {
  #celsius;

  constructor(celsius) {
    this.celsius = celsius;
  }

  get celsius() {
    return this.#celsius;
  }

  set celsius(newCelsius) {
    if (typeof newCelsius !== "number" || Number.isNaN(newCelsius)) {
      throw new TypeError("temperature must be a number");
    }
    if (newCelsius < ABSOLUTE_ZERO_CELSIUS) {
      throw new RangeError("temperature cannot go below absolute zero");
    }
    this.#celsius = newCelsius;
  }

  get fahrenheit() {
    return this.#celsius * 9 / 5 + 32;
  }

  set fahrenheit(newFahrenheit) {
    this.celsius = (newFahrenheit - 32) * 5 / 9;
  }
}

const freezerTemperature = new SafeTemperature(-18);
console.log("freezer celsius:", freezerTemperature.celsius);
console.log("freezer fahrenheit:", freezerTemperature.fahrenheit.toFixed(1));

try {
  freezerTemperature.celsius = -300;
} catch (temperatureError) {
  console.log("rejected:", temperatureError.constructor.name, "-", temperatureError.message);
}

try {
  freezerTemperature.fahrenheit = -500;
} catch (temperatureError) {
  console.log("rejected through fahrenheit:", temperatureError.constructor.name, "-", temperatureError.message);
}

try {
  const brokenTemperature = new SafeTemperature("cold");
  console.log("never reached:", brokenTemperature.celsius);
} catch (temperatureError) {
  console.log("rejected in the constructor:", temperatureError.constructor.name, "-", temperatureError.message);
}

console.log("value survived every bad write:", freezerTemperature.celsius);

// ---- OUTPUT ----

// ---- ANSWER ----
// Put the rule in the setter and let the constructor assign through it, so one
// check guards creation, direct writes and unit-converted writes alike.
