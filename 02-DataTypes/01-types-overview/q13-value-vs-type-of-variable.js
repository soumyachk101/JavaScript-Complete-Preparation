/* =============================================================
   02-DataTypes / 01-types-overview / Q13
   ============================================================= */

// ---- QUESTION ----
// Does const stop the TYPE of a value from changing?

// ---- EXPLANATION ----
// No. const only locks the binding - the variable cannot be pointed at
// something else. It says nothing about the type of what it already holds,
// and it does not freeze an object's contents.
// So a const object can gain, lose and change properties freely, including
// changing a property's type.

// ---- CODE ----
const configuration = { retries: 3 };

configuration.retries = "three";        // type of the property changed
configuration.timeout = 30;             // new property added
delete configuration.retries;           // property removed

console.log("const object after edits:", configuration);

try {
  // Reassigning the binding is what const actually blocks:
  eval("configuration = {}");
} catch (error) {
  console.log("reassigning the binding:", error.constructor.name);
}

// ---- OUTPUT ----
// const object after edits: { timeout: 30 }
// reassigning the binding: TypeError

// ---- ANSWER ----
// No - const locks the binding, not the value's type or an object's contents.
