/* =============================================================
   15-Classes-OOP / 04-getters-setters-static / Q02
   ============================================================= */

// ---- QUESTION ----
// What does a set accessor do inside a class?

// ---- EXPLANATION ----
// A setter looks like a method with `set` in front and takes exactly one
// parameter, the value being assigned.
// It runs automatically whenever code writes to that property with plain
// assignment (obj.prop = value), letting the class react to or transform the
// incoming value.
// The trap is forgetting a setter needs a matching field name to actually
// store into -> without one the value would have nowhere to live.

// ---- CODE ----
class TemperatureLog {
  #celsius = 0;

  set celsius(value) {
    console.log("celsius setter received:", value);
    this.#celsius = value;
  }

  get celsius() {
    return this.#celsius;
  }
}

const cityLog = new TemperatureLog();
cityLog.celsius = 25;
console.log("stored value:", cityLog.celsius);

cityLog.celsius = 30;
console.log("stored value after second assignment:", cityLog.celsius);

// ---- OUTPUT ----
// celsius setter received: 25
// stored value: 25
// celsius setter received: 30
// stored value after second assignment: 30

// ---- ANSWER ----
// A setter intercepts plain assignment to a property, running custom code
// each time a new value is written.
