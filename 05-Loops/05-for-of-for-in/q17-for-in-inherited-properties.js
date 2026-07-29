/* =============================================================
   05-Loops / 05-for-of-for-in / Q17
   ============================================================= */

// ---- QUESTION ----
// Does for...in only show the object's own properties?

// ---- EXPLANATION ----
// No - for...in walks every enumerable string key it can reach, including the
// ones inherited through the prototype chain. That surprises people when an
// object was built with Object.create() or given properties on a prototype.
// Two clean fixes exist: guard each key with Object.hasOwn or hasOwnProperty,
// or skip for...in entirely and loop Object.keys(), which lists own keys only.

// ---- CODE ----
const defaultSettings = { theme: "dark", language: "en" };
const userSettings = Object.create(defaultSettings);
userSettings.fontSize = 14;
userSettings.theme = "light";

for (const settingName in userSettings) {
  console.log("for-in sees:", settingName, "=", userSettings[settingName]);
}

for (const settingName in userSettings) {
  if (Object.hasOwn(userSettings, settingName)) {
    console.log("own only:", settingName);
  }
}

console.log("Object.keys gives:", Object.keys(userSettings).join(", "));

// ---- OUTPUT ----
// for-in sees: fontSize = 14
// for-in sees: theme = light
// for-in sees: language = en
// own only: fontSize
// own only: theme
// Object.keys gives: fontSize, theme

// ---- ANSWER ----
// for...in also lists inherited enumerable keys; filter with Object.hasOwn or
// hasOwnProperty, or use Object.keys() which returns own keys only.
