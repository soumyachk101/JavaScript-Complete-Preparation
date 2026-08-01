/* =============================================================
   14-Error-Handling / 05-custom-errors / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you catch only ONE specific custom error type and let every other
// kind of error keep propagating, unhandled, past this catch block?

// ---- EXPLANATION ----
// JavaScript's catch has no built-in "catch only this type" syntax the way
// some languages do, so you catch everything and then check the type
// yourself with `instanceof`.
// If it matches the type you actually know how to handle, deal with it and
// stop there. If it does not match, `throw error` immediately to send it back
// up unchanged - do not silently absorb an error type this block was never
// meant to handle.
// The trap: a catch block that handles every error the same way regardless of
// type hides real bugs (like a TypeError from broken code) behind the same
// generic "something went wrong" message as an expected business error.

// ---- CODE ----
class OutOfStockError extends Error {
  constructor(itemName) {
    super(`${itemName} is out of stock`);
    this.name = "OutOfStockError";
  }
}

function reserveItem(itemName, stockLevel) {
  if (stockLevel <= 0) {
    throw new OutOfStockError(itemName);
  }
  if (typeof itemName !== "string") {
    throw new TypeError("reserveItem: itemName must be a string"); // a real bug, not a business case
  }
  return `reserved ${itemName}`;
}

function reserveWithFallback(itemName, stockLevel) {
  try {
    return reserveItem(itemName, stockLevel);
  } catch (error) {
    if (error instanceof OutOfStockError) {
      return "added to waitlist instead"; // known, handled case
    }
    throw error; // anything else is not this function's job to handle
  }
}

console.log(reserveWithFallback("Kettle", 3));
console.log(reserveWithFallback("Toaster", 0));

try {
  reserveWithFallback(42, 5);
} catch (error) {
  console.log(`propagated (${error.constructor.name}):`, error.message);
}

// ---- OUTPUT ----
// reserved Kettle
// added to waitlist instead
// propagated (TypeError): reserveItem: itemName must be a string

// ---- ANSWER ----
// Catch broadly, check with instanceof, handle the type you expect, and
// `throw error` unchanged for every other type so it keeps propagating.
