/* =============================================================
   14-Error-Handling / 03-throwing-errors / Q04
   ============================================================= */

// ---- QUESTION ----
// Throwing a plain object at least lets you attach fields like a code, so why
// is it still a poor choice?

// ---- EXPLANATION ----
// A plain object has the fields you gave it and nothing else: no name, no
// message, no stack, and it fails instanceof Error just like a string does.
// Converting it to text for a log gives the useless "[object Object]".
// You do not have to choose between structure and being a real Error: create
// an Error and attach your own fields to it, or subclass Error.
// The trap is a logger that prints error.message and silently records nothing.

// ---- CODE ----
function reserveStockWithObjectThrow(productId, requestedUnits) {
  if (requestedUnits > 2) {
    throw { code: "OUT_OF_STOCK", productId: productId };
  }
  return requestedUnits;
}

try {
  reserveStockWithObjectThrow("sku-42", 5);
} catch (thrownValue) {
  console.log("thrown with a plain object:");
  console.log("  instanceof Error? :", thrownValue instanceof Error);
  console.log("  .code             :", thrownValue.code);
  console.log("  .message          :", thrownValue.message);
  console.log("  typeof .stack     :", typeof thrownValue.stack);
  console.log("  as log text       :", String(thrownValue));
}

function reserveStockProperly(productId, requestedUnits) {
  if (requestedUnits > 2) {
    const stockError = new Error("only 2 units left of " + productId);
    stockError.code = "OUT_OF_STOCK";
    stockError.productId = productId;
    throw stockError;
  }
  return requestedUnits;
}

try {
  reserveStockProperly("sku-42", 5);
} catch (error) {
  console.log("thrown with an Error plus fields:");
  console.log("  instanceof Error? :", error instanceof Error);
  console.log("  .code             :", error.code);
  console.log("  .message          :", error.message);
  console.log("  typeof .stack     :", typeof error.stack);
  console.log("  as log text       :", String(error));
}

// ---- OUTPUT ----
// FILL

// ---- ANSWER ----
// A thrown plain object loses name, message and stack and logs as
// [object Object]; throw an Error and hang your extra fields on it.
