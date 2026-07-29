/* =============================================================
   15-Classes-OOP / 02-constructor-and-fields / Q19
   ============================================================= */

// ---- QUESTION ----
// What happens when a constructor returns a primitive value?

// ---- EXPLANATION ----
// Only an object return can replace this. A number, string, boolean, null or
// undefined return is ignored and the built instance comes back as usual.
// This is why a stray `return true;` used as an early exit does no harm to the
// object identity.
// The trap is expecting the primitive back -> you always receive the instance.

// ---- CODE ----
class SensorReading {
  constructor(readingValue) {
    this.readingValue = readingValue;
    if (readingValue < 0) {
      return "negative reading";
    }
    this.isValid = true;
  }
}

const negativeReading = new SensorReading(-5);
console.log("type of the result:", typeof negativeReading);
console.log("still an instance?", negativeReading instanceof SensorReading);
console.log("stored value:", negativeReading.readingValue);
console.log("early return skipped the flag:", negativeReading.isValid);

const normalReading = new SensorReading(21);
console.log("normal reading is valid:", normalReading.isValid);

// ---- OUTPUT ----
// type of the result: object
// still an instance? true
// stored value: -5
// early return skipped the flag: undefined
// normal reading is valid: true

// ---- ANSWER ----
// Primitive returns from a constructor are discarded, so new always hands back the
// instance, though the early return still skips the remaining setup.
