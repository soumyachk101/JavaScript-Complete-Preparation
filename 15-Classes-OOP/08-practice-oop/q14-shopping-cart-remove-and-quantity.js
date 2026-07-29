/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you remove items and change quantities in a cart without corrupting it?

// ---- EXPLANATION ----
// Removing one unit and removing the whole line are two different intentions, so
// give them two different methods instead of one flag argument.
// Setting a quantity to zero should delete the line, otherwise the cart fills up
// with invisible empty rows that still show in the line count.
// The trap is removing a product that is not there -> return false instead of
// throwing, so the caller can decide whether that is an error.

// ---- CODE ----
class ShoppingCart {
  #lines = [];

  add(productName, unitPrice, quantity = 1) {
    const existingLine = this.#lines.find((line) => line.productName === productName);
    if (existingLine) {
      existingLine.quantity += quantity;
    } else {
      this.#lines.push({ productName, unitPrice, quantity });
    }
    return this;
  }

  setQuantity(productName, newQuantity) {
    if (newQuantity < 0) {
      throw new RangeError("quantity cannot be negative");
    }
    const targetIndex = this.#lines.findIndex((line) => line.productName === productName);
    if (targetIndex === -1) {
      return false;
    }
    if (newQuantity === 0) {
      this.#lines.splice(targetIndex, 1);
    } else {
      this.#lines[targetIndex].quantity = newQuantity;
    }
    return true;
  }

  removeLine(productName) {
    const targetIndex = this.#lines.findIndex((line) => line.productName === productName);
    if (targetIndex === -1) {
      return false;
    }
    this.#lines.splice(targetIndex, 1);
    return true;
  }

  get total() {
    return this.#lines.reduce((runningTotal, line) => runningTotal + line.unitPrice * line.quantity, 0);
  }

  get productNames() {
    return this.#lines.map((line) => line.productName);
  }
}

const electronicsCart = new ShoppingCart();
electronicsCart.add("mouse", 800, 2).add("keyboard", 2400).add("cable", 250, 4);
console.log("products:", electronicsCart.productNames);
console.log("total:", electronicsCart.total);

console.log("set cable quantity to 1:", electronicsCart.setQuantity("cable", 1));
console.log("total:", electronicsCart.total);

console.log("set mouse quantity to 0:", electronicsCart.setQuantity("mouse", 0));
console.log("products:", electronicsCart.productNames);

console.log("remove keyboard:", electronicsCart.removeLine("keyboard"));
console.log("remove monitor that was never added:", electronicsCart.removeLine("monitor"));
console.log("set quantity on a missing product:", electronicsCart.setQuantity("monitor", 3));

try {
  electronicsCart.setQuantity("cable", -2);
} catch (cartError) {
  console.log("rejected:", cartError.constructor.name, "-", cartError.message);
}

console.log("final products:", electronicsCart.productNames);
console.log("final total:", electronicsCart.total);

// ---- OUTPUT ----

// ---- ANSWER ----
// Separate methods for setting quantity and dropping a line, with zero meaning
// delete and a false return meaning the product was never in the cart.
