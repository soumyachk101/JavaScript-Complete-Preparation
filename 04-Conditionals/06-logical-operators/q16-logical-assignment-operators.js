/* =============================================================
   04-Conditionals / 06-logical-operators / Q16
   ============================================================= */

// ---- QUESTION ----
// What do the logical assignment operators `||=`, `&&=` and `??=` do, and how
// do they differ from each other?

// ---- BEKKHA (Bangla) ----
// x ||= y  -> x falsy hole tobe-i x = y.
// x &&= y  -> x truthy hole tobe-i x = y.
// x ??= y  -> x sudhu undefined ba null hole tobe-i x = y.
// Egulo short circuit kore, mane condition na milley assignment-i hoy na.

// ---- CODE ----
const userSettings = { theme: "", fontSize: 0, language: null, userName: "Soumya" };
console.log("start:", userSettings);

userSettings.theme ||= "light";
console.log("theme ||= 'light'      ->", userSettings.theme, "<- khali string chhilo, bodle gelo");

userSettings.fontSize ??= 14;
console.log("fontSize ??= 14        ->", userSettings.fontSize, "<- 0 valid, taai roye gelo");

userSettings.language ??= "en";
console.log("language ??= 'en'      ->", userSettings.language, "<- null chhilo, bodle gelo");

userSettings.userName &&= userSettings.userName.toUpperCase();
console.log("userName &&= upperCase ->", userSettings.userName, "<- truthy chhilo, tai chollo");

let missingName = "";
missingName &&= missingName.toUpperCase();
console.log("khali name &&= upperCase ->", JSON.stringify(missingName), "<- falsy chhilo, kichhu holo na");

console.log("shesh:", userSettings);

// ---- OUTPUT ----
// TO_FILL

// ---- UTTOR (short answer) ----
// ||= falsy hole boshay, &&= truthy hole boshay, ??= sudhu null / undefined hole boshay.
// Condition na milley assignment-i skip hoy.
