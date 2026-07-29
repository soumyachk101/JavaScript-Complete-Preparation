/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q02
   ============================================================= */

// ---- QUESTION ----
// How do you give a destructured value a different variable name?

// ---- EXPLANATION ----
// Write "key: newName" inside the pattern. The left side is the key being read
// and the right side is the new variable being created - it reads backwards
// compared to normal object literals, which is what confuses most people.
// Real-world use: an API returns cryptic short keys and you want readable names.
// Common trap: after renaming, the original key name is NOT a variable at all,
// so using it throws a ReferenceError.

// ---- CODE ----
const apiResponse = { id: 101, nm: "Laptop", pr: 55000 };

const { id: productId, nm: productName, pr: productPrice } = apiResponse;

console.log("productId:", productId);
console.log("productName:", productName);
console.log("productPrice:", productPrice);

// The old short names were never declared as variables.
try {
  console.log(nm);
} catch (error) {
  console.log("caught:", error.message);
}

// Renaming also helps avoid a clash with a name already in use.
const productName2 = "existing variable";
const { nm: incomingProductName } = apiResponse;
console.log("kept both:", productName2, "and", incomingProductName);

// ---- OUTPUT ----
// productId: 101
// productName: Laptop
// productPrice: 55000
// caught: nm is not defined
// kept both: existing variable and Laptop

// ---- ANSWER ----
// Use the "key: newVariableName" form; only the new name exists afterwards,
// touching the original key name throws a ReferenceError.
