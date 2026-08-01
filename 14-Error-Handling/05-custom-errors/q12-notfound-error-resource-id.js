/* =============================================================
   14-Error-Handling / 05-custom-errors / Q12
   ============================================================= */

// ---- QUESTION ----
// How do you build a `NotFoundError` that carries which resource was missing,
// not just a generic "not found" message?

// ---- EXPLANATION ----
// A generic "not found" error tells a caller that SOMETHING failed, but not
// WHICH lookup failed - useless once several lookups happen in the same
// request.
// Attaching a `resourceId` (and ideally a `resourceType`) field lets any
// catch block, log line or API response report exactly what was searched for,
// without parsing it back out of a sentence.
// The trap: cramming the id only into the message string means anyone who
// wants the id programmatically has to regex it back out - give it its own
// field instead.

// ---- CODE ----
class NotFoundError extends Error {
  constructor(resourceType, resourceId) {
    super(`${resourceType} with id '${resourceId}' was not found`);
    this.name = "NotFoundError";
    this.resourceType = resourceType;
    this.resourceId = resourceId;
  }
}

const productCatalog = { "sku-1": "Kettle", "sku-2": "Toaster" };

function findProductBySku(sku) {
  if (!(sku in productCatalog)) {
    throw new NotFoundError("Product", sku);
  }
  return productCatalog[sku];
}

console.log("found:", findProductBySku("sku-1"));

try {
  findProductBySku("sku-99");
} catch (error) {
  console.log("name        :", error.name);
  console.log("message     :", error.message);
  console.log("resourceType:", error.resourceType);
  console.log("resourceId  :", error.resourceId);
}

// ---- OUTPUT ----
// found: Kettle
// name        : NotFoundError
// message     : Product with id 'sku-99' was not found
// resourceType: Product
// resourceId  : sku-99

// ---- ANSWER ----
// Give NotFoundError its own resourceType/resourceId fields so callers can use
// the missing id programmatically instead of parsing the message text.
