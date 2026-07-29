/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q03
   ============================================================= */

// ---- QUESTION ----
// When exactly does a destructuring default value kick in?

// ---- EXPLANATION ----
// A default written as "key = fallback" is used ONLY when the read value is
// strictly undefined - either the key is missing or its value is undefined.
// It is not a general "falsy" fallback like the || operator.
// Common trap: 0, "", false and null are real values, so they are kept as they
// are. null in particular surprises people because it looks like "no value".

// ---- CODE ----
const displaySettings = { theme: "dark", fontSize: 0, language: undefined };

const {
  theme = "light",
  fontSize = 14,
  language = "en",
  layoutMode = "grid",
} = displaySettings;

console.log("theme (present):", theme);
console.log("fontSize (zero is kept):", fontSize);
console.log("language (undefined -> default):", language);
console.log("layoutMode (missing -> default):", layoutMode);

// null does not trigger the default.
const { pageCount = 10 } = { pageCount: null };
console.log("pageCount (null is kept):", pageCount);

// Compare with the || operator, which does replace every falsy value.
console.log("using || on fontSize:", displaySettings.fontSize || 14);

// ---- OUTPUT ----
// theme (present): dark
// fontSize (zero is kept): 0
// language (undefined -> default): en
// layoutMode (missing -> default): grid
// pageCount (null is kept): null
// using || on fontSize: 14

// ---- ANSWER ----
// Defaults apply only when the value is undefined; 0, "", false and null are
// kept unchanged, unlike the || operator.
