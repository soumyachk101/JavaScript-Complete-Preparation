/* =============================================================
   04-Conditionals / 06-logical-operators / Q10
   ============================================================= */

// ---- QUESTION ----
// What does the nullish coalescing operator `??` do, and exactly how is it
// different from `||`?

// ---- EXPLANATION ----
// `??` only treats two values as "missing": undefined and null.
// So 0, "", false, NaN keep their own value with ??.
// || instead sends every falsy value to the default.
// For defaulting config or settings, ?? is the right choice most of the time.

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
// userDiscount || 10 = 10
// userDiscount ?? 10 = 0
// userNickname || 'Anonymous' = Anonymous
// userNickname ?? 'Anonymous' =
// undefined ?? 'default' = default
// null ?? 'default'      = default
// NaN ?? 5 = NaN
// NaN || 5 = 5

// ---- ANSWER ----
// ?? only falls to the right side for undefined and null, || falls through for every falsy value.
// Use ?? when you want to keep a valid 0 / "" / false.
