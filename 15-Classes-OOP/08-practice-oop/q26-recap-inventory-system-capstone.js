/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q26
   ============================================================= */

// ---- QUESTION ----
// Recap: how can a small inventory system combine private state, composition,
// and a custom error in one class?

// ---- EXPLANATION ----
// Warehouse is composed of plain Product objects rather than extending
// anything -> composition, "has products".
// The stock counts live behind a private field so outside code can only
// change them through addStock/removeStock, never by poking the number
// directly.
// removeStock throws a specific OutOfStockError instead of a generic Error,
// so calling code can catch that one failure kind on its own -> the same
// custom-error idea from earlier in this folder, reused inside a bigger
// class.

// ---- CODE ----
class OutOfStockError extends Error {
  constructor(message) {
    super(message);
    this.name = "OutOfStockError";
  }
}

class Warehouse {
  #stockByProduct = new Map();

  addStock(productName, quantity) {
    const currentQuantity = this.#stockByProduct.get(productName) ?? 0;
    this.#stockByProduct.set(productName, currentQuantity + quantity);
    return this.#stockByProduct.get(productName);
  }

  removeStock(productName, quantity) {
    const currentQuantity = this.#stockByProduct.get(productName) ?? 0;
    if (quantity > currentQuantity) {
      throw new OutOfStockError(`only ${currentQuantity} of ${productName} left`);
    }
    this.#stockByProduct.set(productName, currentQuantity - quantity);
    return this.#stockByProduct.get(productName);
  }

  quantityOf(productName) {
    return this.#stockByProduct.get(productName) ?? 0;
  }
}

const storeWarehouse = new Warehouse();
storeWarehouse.addStock("Keyboard", 10);
storeWarehouse.addStock("Mouse", 5);
console.log("keyboards in stock:", storeWarehouse.quantityOf("Keyboard"));

console.log("after selling 4 keyboards:", storeWarehouse.removeStock("Keyboard", 4));

try {
  storeWarehouse.removeStock("Mouse", 50);
} catch (error) {
  console.log(`caught ${error.name}: ${error.message}`);
}

console.log("mouse stock is unaffected by the failed removal:", storeWarehouse.quantityOf("Mouse"));

// ---- OUTPUT ----
// keyboards in stock: 10
// after selling 4 keyboards: 6
// caught OutOfStockError: only 5 of Mouse left
// mouse stock is unaffected by the failed removal: 5

// ---- ANSWER ----
// The Warehouse composes plain products, keeps counts behind a private Map,
// and signals a failed removal with a dedicated OutOfStockError.
