/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you destructure a value that sits inside a nested object?

// ---- EXPLANATION ----
// Put another pattern on the right of the colon: "address: { city }". The colon
// followed by braces means "go inside", it does NOT create a variable called address.
// Array patterns can be nested in the same way with square brackets.
// Common trap: people expect "address" to be available afterwards and get a
// ReferenceError. If you need both, list it twice: "address, address: { city }".

// ---- CODE ----
const employeeRecord = {
  employeeName: "Meera",
  address: { city: "Kolkata", pinCode: "700001" },
  skillList: ["javascript", "sql", "docker"],
};

const {
  employeeName,
  address: { city, pinCode },
  skillList: [primarySkill],
} = employeeRecord;

console.log("employeeName:", employeeName);
console.log("city:", city);
console.log("pinCode:", pinCode);
console.log("primarySkill:", primarySkill);

// "address" itself was never created as a variable.
try {
  console.log(address);
} catch (error) {
  console.log("caught:", error.message);
}

// Ask for the container and its parts together.
const { address: addressObject, address: { city: cityAgain } } = employeeRecord;
console.log("addressObject:", addressObject);
console.log("cityAgain:", cityAgain);

// ---- OUTPUT ----
// employeeName: Meera
// city: Kolkata
// pinCode: 700001
// primarySkill: javascript
// caught: address is not defined
// addressObject: { city: 'Kolkata', pinCode: '700001' }
// cityAgain: Kolkata

// ---- ANSWER ----
// Nest a pattern after the colon; that colon only navigates inward, so the
// container name is not created unless you also list it on its own.
