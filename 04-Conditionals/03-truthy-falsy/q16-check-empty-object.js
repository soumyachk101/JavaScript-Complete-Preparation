/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q16
   ============================================================= */

// ---- QUESTION ----
// How can an object be checked for emptiness using `Object.keys().length`, and
// what should the check look like when the object might be null?

// ---- EXPLANATION ----
// Objects have no `.length` property, so they can't be checked like arrays.
// `Object.keys(obj)` gives an array of all its own enumerable keys.
// If that array's length is 0, the object is empty.
// If obj is null, `Object.keys(null)` throws a TypeError, so check for null first.
// Writing a small helper function is the clearest way to do this.

// ---- CODE ----
const emptySettings = {};
const userSettings = { theme: "dark", fontSize: 16 };
const missingSettings = null;

console.log("Object.keys(emptySettings) =", Object.keys(emptySettings));
console.log("Object.keys(userSettings) =", Object.keys(userSettings));

function isEmptyObject(candidate) {
  return Boolean(candidate) && Object.keys(candidate).length === 0;
}

console.log("isEmptyObject(emptySettings) =", isEmptyObject(emptySettings));
console.log("isEmptyObject(userSettings) =", isEmptyObject(userSettings));
console.log("isEmptyObject(missingSettings) =", isEmptyObject(missingSettings));

try {
  console.log(Object.keys(missingSettings).length);
} catch (keysError) {
  console.log("Calling Object.keys on null crashes ->", keysError.name);
}

if (Object.keys(userSettings).length > 0) {
  console.log("Correct way -> userSettings has:", Object.keys(userSettings).join(", "));
}

// ---- OUTPUT ----
// Object.keys(emptySettings) = []
// Object.keys(userSettings) = [ 'theme', 'fontSize' ]
// isEmptyObject(emptySettings) = true
// isEmptyObject(userSettings) = false
// isEmptyObject(missingSettings) = false
// Calling Object.keys on null crashes -> TypeError
// Correct way -> userSettings has: theme, fontSize

// ---- ANSWER ----
// To check if an object is empty, use Object.keys(obj).length === 0.
// Check first that the object isn't null/undefined, otherwise you get a TypeError.
