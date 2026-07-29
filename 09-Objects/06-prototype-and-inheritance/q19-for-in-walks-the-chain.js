/* =============================================================
   09-Objects / 06-prototype-and-inheritance / Q19
   ============================================================= */

// ---- QUESTION ----
// Does for...in list inherited properties, and how does that differ from Object.keys?

// ---- EXPLANATION ----
// for...in visits every ENUMERABLE key on the object and on its whole prototype
// chain, while Object.keys lists only the object's own enumerable keys.
// Built-in prototype members such as toString are non-enumerable, so they stay
// hidden, but anything you add yourself with plain assignment is enumerable.
// Common trap: for...in over a data object silently picks up inherited helpers —
// guard with Object.hasOwn or just use Object.keys.

// ---- CODE ----
const baseTemplate = { templateName: "invoice" };
const invoiceDocument = Object.create(baseTemplate);
invoiceDocument.documentId = "INV-1";
invoiceDocument.totalAmount = 250;

const seenByForIn = [];
for (const currentKey in invoiceDocument) {
  seenByForIn.push(currentKey);
}

console.log("keys seen by for...in:", seenByForIn);
console.log("keys seen by Object.keys:", Object.keys(invoiceDocument));

const ownOnly = [];
for (const currentKey in invoiceDocument) {
  if (Object.hasOwn(invoiceDocument, currentKey)) ownOnly.push(currentKey);
}
console.log("for...in filtered to own keys:", ownOnly);
console.log("toString showed up in for...in:", seenByForIn.includes("toString"));

// ---- OUTPUT ----
// keys seen by for...in: [ 'documentId', 'totalAmount', 'templateName' ]
// keys seen by Object.keys: [ 'documentId', 'totalAmount' ]
// for...in filtered to own keys: [ 'documentId', 'totalAmount' ]
// toString showed up in for...in: false

// ---- ANSWER ----
// for...in walks the prototype chain and lists inherited enumerable keys too, while
// Object.keys returns only own enumerable keys.
