/* =============================================================
   15-Classes-OOP / 04-getters-setters-static / Q22
   ============================================================= */

// ---- QUESTION ----
// Recap: how can one class use a getter, a setter, a static field, and a
// static factory together?

// ---- EXPLANATION ----
// This ties the folder together: a static field counts every instance ever
// created, a static factory builds an instance from a different shape of
// input, a setter validates and normalises what gets stored, and a getter
// exposes a computed value derived from the private field.
// Reading this class top to bottom is the real recap -> spotting which
// earlier lesson each piece is doing.

// ---- CODE ----
class Product {
  static #productsCreated = 0;
  #priceInRupees;

  constructor(name, priceInRupees) {
    this.name = name.trim();
    this.price = priceInRupees;
    Product.#productsCreated += 1;
  }

  set price(value) {
    if (value < 0) {
      throw new RangeError("price cannot be negative");
    }
    this.#priceInRupees = value;
  }

  get price() {
    return this.#priceInRupees;
  }

  get priceWithTax() {
    return Math.round(this.#priceInRupees * 1.18);
  }

  static get productsCreated() {
    return Product.#productsCreated;
  }

  static fromDollarPrice(name, dollarPrice, exchangeRate) {
    return new Product(name, Math.round(dollarPrice * exchangeRate));
  }
}

const mug = new Product("  Mug  ", 250);
console.log("normalised name:", JSON.stringify(mug.name));
console.log("price with tax:", mug.priceWithTax);

const importedLamp = Product.fromDollarPrice("Lamp", 20, 83);
console.log("built via static factory, price:", importedLamp.price);

console.log("products created so far:", Product.productsCreated);

try {
  mug.price = -10;
} catch (error) {
  console.log("caught:", error.constructor.name, "-", error.message);
}

// ---- OUTPUT ----
// normalised name: "Mug"
// price with tax: 295
// built via static factory, price: 1660
// products created so far: 2
// caught: RangeError - price cannot be negative

// ---- ANSWER ----
// A static counter, a static factory, a validating setter, and computed
// getters can all cooperate on one class, each covering a different lesson
// from this folder.
