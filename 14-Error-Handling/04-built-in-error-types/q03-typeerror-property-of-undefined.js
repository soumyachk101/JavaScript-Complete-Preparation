/* =============================================================
   14-Error-Handling / 04-built-in-error-types / Q03
   ============================================================= */

// ---- QUESTION ----
// Why does reading a property of undefined or null throw, and which error type
// is it?

// ---- EXPLANATION ----
// undefined and null are the only two values that have no properties at all.
// Any property read on them is a TypeError, because the value is the wrong
// type to be treated as an object.
// Reading one level too deep is the classic cause: userProfile.address is
// undefined, so userProfile.address.city fails on the second dot.
// Optional chaining (?.) short-circuits to undefined instead of throwing.

// ---- CODE ----
const userProfile = { name: "Ada", email: "ada@example.com" };

try {
  console.log(userProfile.address.city);
} catch (error) {
  console.log("deep read failed with:", error.name);
  console.log("constructor          :", error.constructor.name);
}

const missingRecord = null;

try {
  console.log(missingRecord.length);
} catch (error) {
  console.log("null read failed with:", error.name);
}

console.log("optional chaining instead:", userProfile.address?.city);
console.log("with a default value     :", userProfile.address?.city ?? "unknown");

// ---- OUTPUT ----
// deep read failed with: TypeError
// constructor          : TypeError
// null read failed with: TypeError
// optional chaining instead: undefined
// with a default value     : unknown

// ---- ANSWER ----
// Reading a property of undefined or null is a TypeError; optional chaining
// gives you undefined instead of an exception.
