/* =============================================================
   02-DataTypes / 03-strings-and-booleans / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you compare two strings for equality, and what about case and
// whitespace?

// ---- EXPLANATION ----
// === compares content exactly - same characters, same case, same spaces. It
// is a value comparison, not a reference one, so two separately built strings
// with the same text are equal.
// For user input, normalise first: trim the whitespace and lowercase both
// sides.

// ---- CODE ----
const storedEmail = "Soumya@Example.com ";
const typedEmail = "soumya@example.com";

console.log("raw comparison:", storedEmail === typedEmail);
console.log("normalised:", storedEmail.trim().toLowerCase() === typedEmail.trim().toLowerCase());

const builtString = "Sou" + "mya";
console.log("separately built strings:", builtString === "Soumya");

// new String() creates an object, not a primitive:
const stringObject = new String("Soumya");
console.log("new String() === primitive:", stringObject === "Soumya");
console.log("typeof new String():", typeof stringObject);

// ---- OUTPUT ----
// raw comparison: false
// normalised: true
// separately built strings: true
// new String() === primitive: false
// typeof new String(): object

// ---- ANSWER ----
// === compares content exactly; trim and lowercase user input first, and never
// use new String().
