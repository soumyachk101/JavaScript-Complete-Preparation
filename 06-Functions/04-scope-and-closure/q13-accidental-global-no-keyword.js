/* =============================================================
   06-Functions / 04-scope-and-closure / Q13
   ============================================================= */

// ---- QUESTION ----
// What happens when you assign to a variable inside a function without using var, let, or const?

// ---- EXPLANATION ----
// In non-strict mode, assigning without a keyword silently creates a GLOBAL variable in JavaScript.
// That variable stays alive even after the function ends and sits on globalThis - this is an "accidental global".
// A typo or a forgotten let can overwrite a same-named value used elsewhere across the whole app.
// Common bug: writing "counter = 0" in a loop, then two functions' counters mix together, giving a wrong result.
// With "use strict", this throws a ReferenceError instead, so it's good to keep strict mode or ESLint on.

// ---- CODE ----
function saveSettings() {
  savedTheme = "dark";
  console.log("inside function, savedTheme ->", savedTheme);
}

saveSettings();
console.log("outside function, savedTheme ->", savedTheme);
console.log("leaked onto globalThis? ->", "savedTheme" in globalThis);

function anotherModule() {
  console.log("a totally different function can see it ->", savedTheme);
  savedTheme = "light";
}

anotherModule();
console.log("value silently overwritten ->", savedTheme);

function saveSettingsStrict() {
  "use strict";
  try {
    strictTheme = "blue";
  } catch (error) {
    console.log("strict mode blocks it ->", error.name + ": " + error.message);
  }
}

saveSettingsStrict();

// ---- OUTPUT ----
// inside function, savedTheme -> dark
// outside function, savedTheme -> dark
// leaked onto globalThis? -> true
// a totally different function can see it -> dark
// value silently overwritten -> light
// strict mode blocks it -> ReferenceError: strictTheme is not defined

// ---- ANSWER ----
// Assigning without a keyword creates an accidental global in non-strict mode, which can overwrite other code's values.
// With "use strict", this becomes a ReferenceError.
