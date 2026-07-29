/* =============================================================
   02-DataTypes / 01-types-overview / Q03
   ============================================================= */

// ---- QUESTION ----
// What does it mean that JavaScript is dynamically typed?

// ---- EXPLANATION ----
// The TYPE belongs to the value, not to the variable. The same variable can
// hold a number now and a string a line later, and JavaScript will not
// complain until something actually breaks at runtime.
// That flexibility is why type mistakes surface late, and why TypeScript
// exists.

// ---- CODE ----
let flexibleValue = 42;
console.log("holding a number:", flexibleValue, "|", typeof flexibleValue);

flexibleValue = "now a string";
console.log("holding a string:", flexibleValue, "|", typeof flexibleValue);

flexibleValue = [1, 2, 3];
console.log("holding an array:", flexibleValue, "|", typeof flexibleValue);

// The failure only shows up when the value is used:
try {
  flexibleValue = 5;
  console.log(flexibleValue.toUpperCase());
} catch (error) {
  console.log("runtime failure:", error.constructor.name);
}

// ---- OUTPUT ----
// holding a number: 42 | number
// holding a string: now a string | string
// holding an array: [ 1, 2, 3 ] | object
// runtime failure: TypeError

// ---- ANSWER ----
// Types belong to values, not variables, so a variable can change type and
// errors only appear at runtime.
