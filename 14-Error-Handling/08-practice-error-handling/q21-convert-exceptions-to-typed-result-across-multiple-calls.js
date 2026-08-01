/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q21
   ============================================================= */

// ---- QUESTION ----
// If you apply the typed-result conversion from Q20 across a whole batch of
// calls, how do you summarise how many succeeded versus which specific kinds
// of failure showed up?

// ---- EXPLANATION ----
// Running `toTypedResult` over a list of inputs turns "some throw, some
// don't" into a uniform array of result objects, which is much easier to
// summarise than a mix of successful values and unpredictable exceptions.
// From there, plain array methods do the reporting: `.filter(r => r.ok)` for
// successes, and grouping the failed ones by `.kind` to count how many of
// each failure type occurred.
// The trap: without the typed `kind` field, all you could report is "3 out of
// 5 failed" - with it, you can report "2 not found, 1 validation error",
// which is what someone fixing the batch actually needs to know.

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
    return { ok: false, kind: error.name, message: error.message };
  }
}

const productCatalog = { "sku-1": 25, "sku-2": 40 };

function getPrice(sku) {
  if (sku.length === 0) {
    throw new ValidationError("sku must not be empty");
  }
  if (!(sku in productCatalog)) {
    throw new NotFoundError(`no product with sku '${sku}'`);
  }
  return productCatalog[sku];
}

const skusToLookUp = ["sku-1", "sku-99", "sku-2", "", "sku-100"];
const results = skusToLookUp.map((sku) => toTypedResult(() => getPrice(sku)));

const successCount = results.filter((r) => r.ok).length;
const failureKindCounts = {};
for (const result of results) {
  if (!result.ok) {
    failureKindCounts[result.kind] = (failureKindCounts[result.kind] ?? 0) + 1;
  }
}

console.log("succeeded:", successCount, "out of", results.length);
console.log("failure breakdown:", failureKindCounts);

// ---- OUTPUT ----
// succeeded: 2 out of 5
// failure breakdown: { NotFoundError: 2, ValidationError: 1 }

// ---- ANSWER ----
// Map every input through toTypedResult, then group the failed results by
// their `kind` field to report exactly which failure types occurred and how often.
