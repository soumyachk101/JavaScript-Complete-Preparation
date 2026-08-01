/* =============================================================
   12-ES6-Features / 04-destructuring / Q10
   ============================================================= */

// ---- QUESTION ----
// How do default values behave when destructuring an object?

// ---- EXPLANATION ----
// Write key = fallback in the pattern and the fallback is used whenever the
// property lookup produces undefined.
// That covers both a completely absent key and a key explicitly set to
// undefined, which are indistinguishable to destructuring.
// Defaults were added so an options object can carry only the settings a caller
// actually cares about.
// The trap is that a stored null is a real value, so it is kept and the default
// is skipped - the same rule as ?? rather than ||.

// ---- CODE ----
const userPreferences = { theme: "dark", volume: 0, nickname: null };

const { theme = "light", language = "en" } = userPreferences;
console.log("theme present:", theme);
console.log("language absent, default used:", language);

const { volume = 50, nickname = "guest" } = userPreferences;
console.log("volume 0 is kept:", volume);
console.log("nickname null is kept:", nickname);

// an explicit undefined behaves exactly like a missing key
const partialForm = { city: undefined };
const { city = "unknown" } = partialForm;
console.log("explicit undefined takes default:", city);
console.log("key really exists:", "city" in partialForm);

// a default can reference a binding created earlier in the same pattern
const { widthInPixels = 100, heightInPixels = widthInPixels * 2 } = { widthInPixels: 30 };
console.log("derived default:", widthInPixels, heightInPixels);

// ---- OUTPUT ----
// theme present: dark
// language absent, default used: en
// volume 0 is kept: 0
// nickname null is kept: null
// explicit undefined takes default: unknown
// key really exists: true
// derived default: 30 60

// ---- ANSWER ----
// A default fires only for undefined - absent keys and explicit undefined - so
// null, 0 and "" survive, and later defaults can build on earlier bindings.
