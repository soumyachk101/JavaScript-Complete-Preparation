/* =============================================================
   09-Objects / 08-practice-problems / Q04
   ============================================================= */

// ---- QUESTION ----
// Write a deep merge function that merges nested objects instead of replacing them.

// ---- EXPLANATION ----
// A deep merge walks both objects key by key; when both sides hold a plain
// object for the same key it recurses, otherwise the source value wins.
// The trap is treating arrays and null as plain objects — typeof null is
// "object", so a null check is required before recursing.
// This is what config files need: user settings should override only the keys
// they mention, not wipe out the whole nested block.

// ---- CODE ----
function isPlainObject(candidateValue) {
  return typeof candidateValue === "object" && candidateValue !== null && !Array.isArray(candidateValue);
}

function deepMerge(baseObject, overrideObject) {
  const mergedResult = { ...baseObject };
  for (const [currentKey, overrideValue] of Object.entries(overrideObject)) {
    if (isPlainObject(mergedResult[currentKey]) && isPlainObject(overrideValue)) {
      mergedResult[currentKey] = deepMerge(mergedResult[currentKey], overrideValue);
    } else {
      mergedResult[currentKey] = overrideValue;
    }
  }
  return mergedResult;
}

const defaultSettings = {
  theme: { mode: "light", accent: "blue" },
  editor: { fontSize: 14, tabWidth: 2 },
};
const userSettings = {
  theme: { mode: "dark" },
  editor: { fontSize: 16 },
};

console.log("defaults =", JSON.stringify(defaultSettings));
console.log("user overrides =", JSON.stringify(userSettings));
console.log("deep merged =", JSON.stringify(deepMerge(defaultSettings, userSettings)));

// ---- OUTPUT ----
// defaults = {"theme":{"mode":"light","accent":"blue"},"editor":{"fontSize":14,"tabWidth":2}}
// user overrides = {"theme":{"mode":"dark"},"editor":{"fontSize":16}}
// deep merged = {"theme":{"mode":"dark","accent":"blue"},"editor":{"fontSize":16,"tabWidth":2}}

// ---- ANSWER ----
// Recurse whenever both sides hold a plain object for the same key; otherwise the override value replaces the base.
