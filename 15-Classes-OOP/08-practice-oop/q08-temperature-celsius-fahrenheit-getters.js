/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you expose one temperature in two units without ever storing both?

// ---- EXPLANATION ----
// Store exactly one source of truth, here celsius, and make fahrenheit a computed
// getter plus a setter that converts back.
// Reading .fahrenheit runs the formula on demand, and writing .fahrenheit writes
// through to the single stored celsius value.
// The trap is storing both numbers as fields -> the moment one is updated the
// other silently goes stale and the object starts lying.

// ---- CODE ----
class Temperature {
  #celsius;

  constructor(celsius) {
    this.#celsius = celsius;
  }

  get celsius() {
    return this.#celsius;
  }

  set celsius(newCelsius) {
    this.#celsius = newCelsius;
  }

  get fahrenheit() {
    return this.#celsius * 9 / 5 + 32;
  }

  set fahrenheit(newFahrenheit) {
    this.#celsius = (newFahrenheit - 32) * 5 / 9;
  }
}

const roomTemperature = new Temperature(25);
console.log("celsius:", roomTemperature.celsius);
console.log("fahrenheit computed on read:", roomTemperature.fahrenheit);

roomTemperature.celsius = 100;
console.log("after setting celsius to 100, fahrenheit:", roomTemperature.fahrenheit);

roomTemperature.fahrenheit = 32;
console.log("after setting fahrenheit to 32, celsius:", roomTemperature.celsius);

roomTemperature.fahrenheit = 98.6;
console.log("body temperature in celsius:", roomTemperature.celsius.toFixed(1));
console.log("only one field is actually stored:", Object.keys(roomTemperature).length);

// ---- OUTPUT ----

// ---- ANSWER ----
// Keep celsius as the only stored value and let the fahrenheit getter and setter
// convert in both directions, so the two views can never disagree.
