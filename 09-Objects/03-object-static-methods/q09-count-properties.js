/* =============================================================
   09-Objects / 03-object-static-methods / Q09
   ============================================================= */

// ---- QUESTION ----
// Why does an object have no .length, and how do you count its properties?

// ---- BEKKHA (Bangla) ----
// Array-r length ache, object-er nei - object.length dile undefined pabe.
// Ginte hole Object.keys(obj).length use koro.
// Mone rakho eta sudhu own enumerable key gonone - symbol key ba prototype-er
// key ekhane dhora pore na.

// ---- CODE ----
const formFields = {
  name: "Soumya",
  email: "s@example.com",
  phone: "9999999999",
};

console.log("obj.length =", formFields.length);
console.log("Object.keys().length =", Object.keys(formFields).length);

formFields[Symbol("hidden")] = "lukono";
console.log("symbol add-er por count =", Object.keys(formFields).length);
console.log("symbol soho count =", Object.keys(formFields).length + Object.getOwnPropertySymbols(formFields).length);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Object-er length nei; Object.keys(obj).length diye property gono.
