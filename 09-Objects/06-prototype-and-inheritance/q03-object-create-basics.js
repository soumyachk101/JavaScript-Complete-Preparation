/* =============================================================
   09-Objects / 06-prototype-and-inheritance / Q03
   ============================================================= */

// ---- QUESTION ----
// How does Object.create build an object with a chosen prototype?

// ---- EXPLANATION ----
// Object.create(protoObject) returns a brand new empty object whose prototype link
// is set to protoObject, with no constructor function involved at all.
// A second argument can define own properties using property descriptors.
// Real-world use: making a default settings object that many configs inherit from.
// Common trap: the new object starts with ZERO own properties, so changing the
// prototype later is visible from every object created from it.

// ---- CODE ----
const defaultSettings = {
  theme: "light",
  fontSize: 14
};

const editorSettings = Object.create(defaultSettings, {
  fontSize: { value: 18, enumerable: true, writable: true }
});

console.log("own keys:", Object.getOwnPropertyNames(editorSettings));
console.log("fontSize (own value wins):", editorSettings.fontSize);
console.log("theme (inherited):", editorSettings.theme);

defaultSettings.theme = "dark";
console.log("theme after changing the prototype:", editorSettings.theme);
console.log("prototype is defaultSettings:", Object.getPrototypeOf(editorSettings) === defaultSettings);

// ---- OUTPUT ----
// own keys: [ 'fontSize' ]
// fontSize (own value wins): 18
// theme (inherited): light
// theme after changing the prototype: dark
// prototype is defaultSettings: true

// ---- ANSWER ----
// Object.create makes a fresh object linked to the prototype you pass, optionally
// with own properties supplied through descriptors.
