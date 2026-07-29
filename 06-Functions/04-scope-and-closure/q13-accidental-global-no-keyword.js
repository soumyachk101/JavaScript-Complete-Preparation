/* =============================================================
   06-Functions / 04-scope-and-closure / Q13
   ============================================================= */

// ---- QUESTION ----
// What happens when you assign to a variable inside a function without using var, let, or const?

// ---- BEKKHA (Bangla) ----
// Non-strict mode e keyword chara assign korle JavaScript chupchap ekta GLOBAL variable baniye dey.
// Sei variable function ses hoyeo bache thake ar globalThis e boshe thake - eta i "accidental global".
// Ekta typo ba bhule jaowa let pura app er onno jaygar same naam er value overwrite kore dite pare.
// Common bug: loop e "counter = 0" likha, tarpor duita function er counter mishe giye wrong result.
// "use strict" dile ei jinis ReferenceError dey, tai strict mode ba ESLint on rakha bhalo.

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

// ---- UTTOR (short answer) ----
// Keyword chara assign korle non-strict mode e accidental global toiri hoy, ja onno code er value overwrite kore.
// "use strict" dile ta ReferenceError hoye jay.
