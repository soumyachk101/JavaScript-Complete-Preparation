/* =============================================================
   04-Conditionals / 06-logical-operators / Q10
   ============================================================= */

// ---- QUESTION ----
// What does the nullish coalescing operator `??` do, and exactly how is it
// different from `||`?

// ---- BEKKHA (Bangla) ----
// ?? sudhu dui-ta value-ke "nai" bole dhore: undefined ar null.
// Tai 0, "", false, NaN eguloke ?? nijer value hishebe rekhe dey.
// || kintu shob falsy value-ke default-e pathay.
// Config ba settings-er default dite ?? beshirbhag khetre thik choice.

// ---- CODE ----
const userDiscount = 0;
const userNickname = "";

console.log("userDiscount || 10 =", userDiscount || 10);
console.log("userDiscount ?? 10 =", userDiscount ?? 10);

console.log("userNickname || 'Anonymous' =", userNickname || "Anonymous");
console.log("userNickname ?? 'Anonymous' =", userNickname ?? "Anonymous");

const missingSetting = undefined;
const emptySetting = null;
console.log("undefined ?? 'default' =", missingSetting ?? "default");
console.log("null ?? 'default'      =", emptySetting ?? "default");

console.log("NaN ?? 5 =", NaN ?? 5);
console.log("NaN || 5 =", NaN || 5);

// ---- OUTPUT ----
// TO_FILL

// ---- UTTOR (short answer) ----
// ?? sudhu undefined ar null hole dan pash-e jay, || shob falsy value-tei jay.
// Valid 0 / "" / false rakhte chaile ?? use koro.
