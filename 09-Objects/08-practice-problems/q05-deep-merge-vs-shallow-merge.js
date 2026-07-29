/* =============================================================
   09-Objects / 08-practice-problems / Q05
   ============================================================= */

// ---- QUESTION ----
// Why does a spread merge lose nested settings that a deep merge keeps?

// ---- EXPLANATION ----
// Spread and Object.assign copy one level only, so a nested object on the
// right side replaces the whole nested object on the left.
// Every sibling key inside that block disappears, which is why "the theme
// accent vanished" is such a common config bug.
// Deep merge recurses into the nested object and keeps the untouched keys.

// ---- CODE ----
function isPlainObject(candidateValue) {
  return typeof candidateValue === "object" && candidateValue !== null && !Array.isArray(candidateValue);
}

function deepMerge(baseObject, overrideObject) {
  const mergedResult = { ...baseObject };
  for (const [currentKey, overrideValue] of Object.entries(overrideObject)) {
    mergedResult[currentKey] =
      isPlainObject(mergedResult[currentKey]) && isPlainObject(overrideValue)
        ? deepMerge(mergedResult[currentKey], overrideValue)
        : overrideValue;
  }
  return mergedResult;
}

const defaultSettings = { theme: { mode: "light", accent: "blue" }, language: "en" };
const userSettings = { theme: { mode: "dark" } };

const shallowMerged = { ...defaultSettings, ...userSettings };

console.log("shallow merged =", JSON.stringify(shallowMerged));
console.log("accent after shallow merge =", shallowMerged.theme.accent);
console.log("deep merged =", JSON.stringify(deepMerge(defaultSettings, userSettings)));
console.log("accent after deep merge =", deepMerge(defaultSettings, userSettings).theme.accent);

// ---- OUTPUT ----
// shallow merged = {"theme":{"mode":"dark"},"language":"en"}
// accent after shallow merge = undefined
// deep merged = {"theme":{"mode":"dark","accent":"blue"},"language":"en"}
// accent after deep merge = blue

// ---- ANSWER ----
// Spread replaces a nested object wholesale, so its other keys are lost; deep merge recurses and preserves them.
