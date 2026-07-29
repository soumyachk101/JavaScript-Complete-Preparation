/* =============================================================
   15-Classes-OOP / 07-prototypes-behind-classes / Q08
   ============================================================= */

// ---- QUESTION ----
// Step by step, where does JavaScript look when you read a property?

// ---- EXPLANATION ----
// Lookup starts on the object itself. If the key is not an own property, the engine
// moves to the prototype, then to that prototype's prototype, and so on.
// The first object in the chain that owns the key wins, and everything further up
// is ignored.
// If nothing in the chain owns the key, the result is `undefined` -> not an error.
// The trap is assuming a deeper prototype value is used; the nearest one always
// shadows it.

// ---- CODE ----
const baseSettings = { theme: "light", language: "en", region: "IN" };
const teamSettings = Object.create(baseSettings);
teamSettings.theme = "dark";
const userSettings = Object.create(teamSettings);
userSettings.language = "bn";

function findOwnerLevel(startObject, keyName) {
  let currentObject = startObject;
  let stepNumber = 0;
  while (currentObject !== null) {
    if (Object.prototype.hasOwnProperty.call(currentObject, keyName)) {
      return "found at step " + stepNumber;
    }
    currentObject = Object.getPrototypeOf(currentObject);
    stepNumber = stepNumber + 1;
  }
  return "not found in the chain";
}

console.log("language value:", userSettings.language, "->", findOwnerLevel(userSettings, "language"));
console.log("theme value:", userSettings.theme, "->", findOwnerLevel(userSettings, "theme"));
console.log("region value:", userSettings.region, "->", findOwnerLevel(userSettings, "region"));
console.log("missing value:", userSettings.fontSize, "->", findOwnerLevel(userSettings, "fontSize"));

// ---- OUTPUT ----

// ---- ANSWER ----
// The engine walks up the chain and stops at the first object that owns the key,
// returning undefined if no object does.
