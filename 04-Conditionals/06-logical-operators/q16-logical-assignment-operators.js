/* =============================================================
   04-Conditionals / 06-logical-operators / Q16
   ============================================================= */

// ---- QUESTION ----
// What do the logical assignment operators `||=`, `&&=` and `??=` do, and how
// do they differ from each other?

// ---- EXPLANATION ----
// `x ||= y` -> x = y only happens when x is falsy.
// `x &&= y` -> x = y only happens when x is truthy.
// `x ??= y` -> x = y only happens when x is exactly undefined or null.
// These short circuit too, meaning if the condition doesn't match, the assignment doesn't even happen.

// ---- CODE ----
const userSettings = { theme: "", fontSize: 0, language: null, userName: "Soumya" };
console.log("start:", userSettings);

userSettings.theme ||= "light";
console.log("theme ||= 'light'      ->", userSettings.theme, "<- was an empty string, changed");

userSettings.fontSize ??= 14;
console.log("fontSize ??= 14        ->", userSettings.fontSize, "<- 0 is valid, so it stayed");

userSettings.language ??= "en";
console.log("language ??= 'en'      ->", userSettings.language, "<- was null, changed");

userSettings.userName &&= userSettings.userName.toUpperCase();
console.log("userName &&= upperCase ->", userSettings.userName, "<- was truthy, so it ran");

let missingName = "";
missingName &&= missingName.toUpperCase();
console.log("empty name &&= upperCase ->", JSON.stringify(missingName), "<- was falsy, nothing happened");

console.log("final:", userSettings);

// ---- OUTPUT ----
// start: { theme: '', fontSize: 0, language: null, userName: 'Soumya' }
// theme ||= 'light'      -> light <- was an empty string, changed
// fontSize ??= 14        -> 0 <- 0 is valid, so it stayed
// language ??= 'en'      -> en <- was null, changed
// userName &&= upperCase -> SOUMYA <- was truthy, so it ran
// empty name &&= upperCase -> "" <- was falsy, nothing happened
// final: { theme: 'light', fontSize: 0, language: 'en', userName: 'SOUMYA' }

// ---- ANSWER ----
// ||= assigns when falsy, &&= assigns when truthy, ??= assigns only when null/undefined.
// If the condition doesn't match, the assignment is skipped entirely.
