/* =============================================================
   09-Objects / 03-object-static-methods / Q22
   ============================================================= */

// ---- QUESTION ----
// How does structuredClone() give a true deep copy?

// ---- BEKKHA (Bangla) ----
// structuredClone(obj) protita level-e notun object banay, reference share kore na.
// Tai nested object bodlale original ekdom-i bodlay na - Object.assign ba spread-er
// cheye ekhane-i eta jite.
// Bonus: Date, Map, Set, ar circular reference-o thik bhabe copy kore.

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
console.log("nested alada? ->", originalOrder.customer !== clonedOrder.customer);
console.log("Date thik ache? ->", clonedOrder.placedOn instanceof Date);
console.log("Date value =", clonedOrder.placedOn.toISOString());

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// structuredClone shob level-e notun object banay, Date/Map/Set-o bachiye rakhe.
