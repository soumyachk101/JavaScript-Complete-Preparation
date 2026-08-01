/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you convert a throwing function into a "typed" result object that
// also names WHICH kind of failure happened, not just that one occurred?

// ---- EXPLANATION ----
// A plain Result (`{ ok, value, error }`) tells you success or failure, but
// treating every failure the same loses information a caller could branch on.
// A "typed" result adds a `kind` field derived from the error - here, the
// error's own `.name` - so a caller can distinguish `"NotFoundError"` from
// `"ValidationError"` just by reading the result, no `instanceof` needed.
// The trap: `kind` is only useful if it stays a small, predictable set of
// values - deriving it from `error.message` instead of `error.name` would
// make `kind` different every time the wording changes slightly.

// ---- CODE ----
class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.name = "NotFoundError";
  }
}
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

function toTypedResult(fn) {
  try {
    return { ok: true, kind: null, value: fn() };
  } catch (error) {
    return { ok: false, kind: error.name, value: null, message: error.message };
  }
}

const productCatalog = { "sku-1": 25 };

function getPrice(sku) {
  if (!(sku in productCatalog)) {
    throw new NotFoundError(`no product with sku '${sku}'`);
  }
  if (typeof sku !== "string" || sku.length === 0) {
    throw new ValidationError("sku must be a non-empty string");
  }
  return productCatalog[sku];
}

console.log(toTypedResult(() => getPrice("sku-1")));
console.log(toTypedResult(() => getPrice("sku-99")));

const missingResult = toTypedResult(() => getPrice("sku-99"));
if (missingResult.kind === "NotFoundError") {
  console.log("dispatched on kind -> show a 404-style message");
}

// ---- OUTPUT ----
// { ok: true, kind: null, value: 25 }
// {
//   ok: false,
//   kind: 'NotFoundError',
//   value: null,
//   message: "no product with sku 'sku-99'"
// }
// dispatched on kind -> show a 404-style message

// ---- ANSWER ----
// Derive a `kind` field from error.name so a Result carries not just
// success/failure but which specific failure type occurred.
