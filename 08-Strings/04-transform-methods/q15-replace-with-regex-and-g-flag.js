/* =============================================================
   08-Strings / 04-transform-methods / Q15
   ============================================================= */

// ---- QUESTION ----
// How do the /g and /i flags on a regex change what replace() cleans up?

// ---- EXPLANATION ----
// /g means global — keep going after the first match instead of stopping.
// /i means case insensitive, so "Red" and "RED" match the same pattern.
// Combined as /red/gi you get every occurrence in any casing, which a plain
// string pattern could never do in a single call.
// Trap: without /i the differently cased words survive and you think the
// replacement silently failed.

// ---- CODE ----
const mixedCaseText = "Red apple, red car, RED flag";

console.log("no flags ->", mixedCaseText.replace(/red/, "blue"));
console.log("g only   ->", mixedCaseText.replace(/red/g, "blue"));
console.log("i only   ->", mixedCaseText.replace(/red/i, "blue"));
console.log("g and i  ->", mixedCaseText.replace(/red/gi, "blue"));

const digitHeavyText = "order 12 has 345 items";
console.log("digits masked ->", digitHeavyText.replace(/\d/g, "#"));
console.log("digit groups  ->", digitHeavyText.replace(/\d+/g, "#"));

// ---- OUTPUT ----
// no flags -> Red apple, blue car, RED flag
// g only   -> Red apple, blue car, RED flag
// i only   -> blue apple, red car, RED flag
// g and i  -> blue apple, blue car, blue flag
// digits masked -> order ## has ### items
// digit groups  -> order # has # items

// ---- ANSWER ----
// /g replaces every match instead of one, /i ignores casing.
// /gi together is what makes a full case-insensitive cleanup possible.
