/* =============================================================
   14-Error-Handling / 05-custom-errors / Q11
   ============================================================= */

// ---- QUESTION ----
// Why give a custom error a machine-readable `code` field instead of just
// relying on the human-readable `message` text?

// ---- EXPLANATION ----
// A message is written for a person and can change wording at any time
// without breaking anything - nobody should write code that parses message
// text to decide what to do.
// A `code` is a small, stable string (or constant) meant for the PROGRAM to
// branch on: `if (error.code === "OUT_OF_STOCK")` survives a message rewrite,
// while `if (error.message === "we ran out of stock")` does not.
// The trap: comparing on `.message` is fragile - a typo fix or a translation
// pass silently breaks every place that compared against the old wording.

// ---- CODE ----
class OrderError extends Error {
  constructor(message, code) {
    super(message);
    this.name = "OrderError";
    this.code = code;
  }
}

function placeOrder(itemsInStock, itemsRequested) {
  if (itemsRequested > itemsInStock) {
    throw new OrderError(
      `only ${itemsInStock} left, cannot order ${itemsRequested}`,
      "OUT_OF_STOCK"
    );
  }
  return "order placed";
}

try {
  placeOrder(2, 5);
} catch (error) {
  // robust: branches on the stable code, not the human-readable wording
  if (error.code === "OUT_OF_STOCK") {
    console.log("handled by code -> show a restock notice");
  }
  console.log("message shown to the user:", error.message);
}

// ---- OUTPUT ----
// handled by code -> show a restock notice
// message shown to the user: only 2 left, cannot order 5

// ---- ANSWER ----
// Use a stable `code` for the program to branch on, and keep `message` as
// human-readable text that is free to change wording at any time.
