/* =============================================================
   09-Objects / 01-object-basics / Q19
   ============================================================= */

// ---- QUESTION ----
// Why is Object.hasOwn() preferred over obj.hasOwnProperty()?

// ---- EXPLANATION ----
// Object.hasOwn(obj, key) checks only the object's OWN property, not the prototype chain.
// The older obj.hasOwnProperty() does the same job, but if the object has a
// key literally named "hasOwnProperty", that overwrites the method and crashes.
// An object made with Object.create(null) doesn't even have hasOwnProperty available.
// So using Object.hasOwn in modern code is the safer choice.

// ---- CODE ----
const trickyObject = {
  realData: 10,
  hasOwnProperty: "I'm a string, not a method",
};

console.log("Object.hasOwn realData ->", Object.hasOwn(trickyObject, "realData"));
console.log("Object.hasOwn missing  ->", Object.hasOwn(trickyObject, "missing"));

try {
  console.log(trickyObject.hasOwnProperty("realData"));
} catch (methodError) {
  console.log("old style broke =", methodError.constructor.name);
}

// ---- OUTPUT ----
// Object.hasOwn realData -> true
// Object.hasOwn missing  -> false
// old style broke = TypeError

// ---- ANSWER ----
// Object.hasOwn checks only own properties and doesn't break when overwritten.
