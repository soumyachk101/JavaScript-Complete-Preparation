/* =============================================================
   15-Classes-OOP / 06-encapsulation-and-private / Q19
   ============================================================= */

// ---- QUESTION ----
// How do a private field, a validating setter, and a computed getter fit
// together on the same class?

// ---- EXPLANATION ----
// The #celsius field is the only place the real number lives -> completely
// invisible outside the class.
// The setter is the single funnel every assignment (including the one inside
// the constructor) passes through, so invalid values are rejected before
// they ever reach #celsius.
// The fahrenheit getter is purely computed from #celsius, never stored
// separately, so it can never drift out of sync with it.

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
}

const roomTemp = new Temperature(22);
console.log("celsius:", roomTemp.celsius, "fahrenheit:", roomTemp.fahrenheit);

roomTemp.celsius = 30;
console.log("after update, fahrenheit follows automatically:", roomTemp.fahrenheit);

try {
  roomTemp.celsius = -300;
} catch (error) {
  console.log("caught:", error.constructor.name, "-", error.message);
}

// ---- OUTPUT ----
// celsius: 22 fahrenheit: 71.6
// after update, fahrenheit follows automatically: 86
// caught: RangeError - temperature cannot be below absolute zero

// ---- ANSWER ----
// A private field stores the real value, a setter guards every write to it,
// and a getter computes derived values from it, each piece with its own job.
