/* =============================================================
   09-Objects / 03-object-static-methods / Q09
   ============================================================= */

// ---- QUESTION ----
// Why does an object have no .length, and how do you count its properties?

// ---- EXPLANATION ----
// Arrays have a length, objects don't — object.length gives undefined.
// To count them, use Object.keys(obj).length.
// Remember that this only counts own enumerable keys — symbol keys or
// prototype keys aren't caught here.

// ---- CODE ----
const formFields = {
  name: "Soumya",
  email: "s@example.com",
  phone: "9999999999",
};

console.log("obj.length =", formFields.length);
console.log("Object.keys().length =", Object.keys(formFields).length);

formFields[Symbol("hidden")] = "hidden";
console.log("count after adding a symbol =", Object.keys(formFields).length);
console.log("count including symbols =", Object.keys(formFields).length + Object.getOwnPropertySymbols(formFields).length);

// ---- OUTPUT ----
// obj.length = undefined
// Object.keys().length = 3
// count after adding a symbol = 3
// count including symbols = 4

// ---- ANSWER ----
// Objects have no length; count properties with Object.keys(obj).length.
