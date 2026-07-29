/* =============================================================
   09-Objects / 01-object-basics / Q03
   ============================================================= */

// ---- QUESTION ----
// How do you read and write object properties using dot notation?

// ---- EXPLANATION ----
// Dot notation is the most common: objectName.keyName.
// You can read with it, and change the value using the same syntax too.
// Remember that whatever you write after the dot is the literal key name, not a variable.
// So the key must be known at the time you're writing the code.

// ---- CODE ----
const laptopSpec = {
  brand: "Dell",
  ramInGb: 8,
  price: 55000,
};

console.log("reading brand =", laptopSpec.brand);
laptopSpec.ramInGb = 16;
console.log("updated ram =", laptopSpec.ramInGb);
console.log("object after update =", laptopSpec);

// ---- OUTPUT ----
// reading brand = Dell
// updated ram = 16
// object after update = { brand: 'Dell', ramInGb: 16, price: 55000 }

// ---- ANSWER ----
// obj.key does both read and write, but the key must be hardcoded.
