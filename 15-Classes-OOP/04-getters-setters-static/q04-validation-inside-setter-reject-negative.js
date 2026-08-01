/* =============================================================
   15-Classes-OOP / 04-getters-setters-static / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you stop a class from ever storing a negative value?

// ---- EXPLANATION ----
// A setter is the single place assignment funnels through, so putting a
// guard clause there rejects bad values before they ever reach the backing
// field.
// Throwing from the setter means invalid data never gets stored at all,
// rather than being stored and only caught later somewhere else.
// The trap is validating only in the constructor -> a later plain assignment
// through the field would bypass that check entirely unless the setter
// itself also validates.

// ---- CODE ----
class Product {
  #price;

  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  set price(value) {
    if (value < 0) {
      throw new RangeError("price cannot be negative");
    }
    this.#price = value;
  }

  get price() {
    return this.#price;
  }
}

const mug = new Product("Mug", 250);
console.log("initial price:", mug.price);

mug.price = 300;
console.log("price after a valid update:", mug.price);

try {
  mug.price = -50;
} catch (error) {
  console.log("caught:", error.constructor.name, "-", error.message);
}

console.log("price unchanged after the rejected update:", mug.price);

// ---- OUTPUT ----
// initial price: 250
// price after a valid update: 300
// caught: RangeError - price cannot be negative
// price unchanged after the rejected update: 300

// ---- ANSWER ----
// Putting the validation inside the setter guarantees the backing field can
// never hold a negative price, no matter which line assigns it.
