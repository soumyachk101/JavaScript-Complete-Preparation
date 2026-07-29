/* =============================================================
   09-Objects / 03-object-static-methods / Q22
   ============================================================= */

// ---- QUESTION ----
// How does structuredClone() give a true deep copy?

// ---- EXPLANATION ----
// structuredClone(obj) creates new objects at every level, sharing no references.
// So changing a nested object doesn't touch the original at all — this is
// where it beats Object.assign or spread.
// Bonus: it correctly clones Date, Map, Set, and even circular references.

// ---- CODE ----
const originalOrder = {
  orderId: 5,
  customer: { name: "Soumya", tags: ["vip", "repeat"] },
  placedOn: new Date("2024-01-15T00:00:00Z"),
};

const clonedOrder = structuredClone(originalOrder);
clonedOrder.customer.name = "Riya";
clonedOrder.customer.tags.push("new");

console.log("original name =", originalOrder.customer.name);
console.log("original tags =", originalOrder.customer.tags);
console.log("nested is different? ->", originalOrder.customer !== clonedOrder.customer);
console.log("Date is correct? ->", clonedOrder.placedOn instanceof Date);
console.log("Date value =", clonedOrder.placedOn.toISOString());

// ---- OUTPUT ----
// original name = Soumya
// original tags = [ 'vip', 'repeat' ]
// nested is different? -> true
// Date is correct? -> true
// Date value = 2024-01-15T00:00:00.000Z

// ---- ANSWER ----
// structuredClone creates new objects at every level, preserving Date/Map/Set correctly.
