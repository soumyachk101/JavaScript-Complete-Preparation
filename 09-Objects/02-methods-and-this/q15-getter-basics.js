/* =============================================================
   09-Objects / 02-methods-and-this / Q15
   ============================================================= */

// ---- QUESTION ----
// What is a getter and how is it used differently from a method?

// ---- EXPLANATION ----
// A function written with the get keyword can be read like a property — no
// parentheses needed.
// Writing obj.fullName runs a function internally, but looks like a normal property.
// Benefit: a computed value can be presented as if it were plain data.
// Trap: adding parentheses (obj.fullName()) crashes, because the result is already a string.

// ---- CODE ----
const personRecord = {
  firstName: "Soumya",
  lastName: "Chakraborty",
  get fullName() {
    return this.firstName + " " + this.lastName;
  },
  fullNameMethod() {
    return this.firstName + " " + this.lastName;
  },
};

console.log("getter (no parentheses) =", personRecord.fullName);
console.log("method (with parentheses) =", personRecord.fullNameMethod());

personRecord.firstName = "Riya";
console.log("changing data also changes the getter =", personRecord.fullName);

// ---- OUTPUT ----
// getter (no parentheses) = Soumya Chakraborty
// method (with parentheses) = Soumya Chakraborty
// changing data also changes the getter = Riya Chakraborty

// ---- ANSWER ----
// A getter runs a function but is read like a property — no parentheses needed.
