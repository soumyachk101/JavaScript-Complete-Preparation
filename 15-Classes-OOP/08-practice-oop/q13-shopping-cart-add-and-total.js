/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q13
   ============================================================= */

// ---- QUESTION ----
// How does a ShoppingCart class add items and compute a running total?

// ---- EXPLANATION ----
// The cart owns its lines and the total is a getter, so it is derived from the
// lines every time instead of being a field somebody must remember to update.
// Adding an item that is already present bumps its quantity rather than creating a
// duplicate line, which is what a real cart does.
// The trap is caching the total in a field -> one forgotten recalculation and the
// customer sees a stale price.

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

  get itemCount() {
    return this.#lines.reduce((runningCount, line) => runningCount + line.quantity, 0);
  }

  get total() {
    return this.#lines.reduce((runningTotal, line) => runningTotal + line.unitPrice * line.quantity, 0);
  }

  get lines() {
    return this.#lines.map((line) => ({ ...line }));
  }
}

const groceryCart = new ShoppingCart();
groceryCart.add("rice", 120, 2).add("dal", 90).add("oil", 210);
console.log("distinct lines:", groceryCart.lines.length);
console.log("items in the cart:", groceryCart.itemCount);
console.log("total:", groceryCart.total);

groceryCart.add("dal", 90, 3);
console.log("after adding more dal, distinct lines:", groceryCart.lines.length);
console.log("dal quantity:", groceryCart.lines.find((line) => line.productName === "dal").quantity);
console.log("items in the cart:", groceryCart.itemCount);
console.log("total recomputed on read:", groceryCart.total);

for (const line of groceryCart.lines) {
  console.log("line:", line.productName, line.quantity, "x", line.unitPrice, "=", line.quantity * line.unitPrice);
}

// ---- OUTPUT ----

// ---- ANSWER ----
// Store only the lines and derive the total in a getter, and merge repeat products
// into one line by bumping quantity.
