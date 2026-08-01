/* =============================================================
   15-Classes-OOP / 06-encapsulation-and-private / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you make sure a private field never even starts out in an invalid
// state?

// ---- EXPLANATION ----
// Validating inside the constructor, before the private field is ever
// assigned, stops a bad instance from being created at all -> there is no
// window where an invalid object exists.
// Throwing from the constructor means `new` itself fails, so the caller finds
// out immediately rather than discovering a broken object later.
// Pairing this with a setter (as in folder 04) covers later assignments too,
// but the constructor check is what protects the very first value.

// ---- CODE ----
class Age {
  #years;

  constructor(years) {
    if (years < 0 || years > 150) {
      throw new RangeError("age must be between 0 and 150");
    }
    this.#years = years;
  }

  get years() {
    return this.#years;
  }
}

const validAge = new Age(30);
console.log("valid age stored:", validAge.years);

try {
  new Age(-5);
} catch (error) {
  console.log("caught:", error.constructor.name, "-", error.message);
}

try {
  new Age(999);
} catch (error) {
  console.log("caught:", error.constructor.name, "-", error.message);
}

// ---- OUTPUT ----
// valid age stored: 30
// caught: RangeError - age must be between 0 and 150
// caught: RangeError - age must be between 0 and 150

// ---- ANSWER ----
// Validating before the private field is ever assigned in the constructor
// stops an invalid instance from being created in the first place.
