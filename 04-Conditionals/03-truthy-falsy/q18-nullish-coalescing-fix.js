/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q18
   ============================================================= */

// ---- QUESTION ----
// How does the nullish coalescing operator `??` fix the `||` default trap, and
// exactly which values make it fall back to the default?

// ---- EXPLANATION ----
// `??` only checks for null and undefined, no other falsy value.
// `a ?? b` means: if a is null or undefined, use b, otherwise use a.
// So 0, "", false, NaN all keep their own value - the default doesn't override them.
// Rule of thumb: use `??` to mean "value is missing", use `||` to mean "falsy means missing".
// Careful: writing `a || b ?? c` together throws a SyntaxError, you need parentheses.

// ---- CODE ----
const userLimit = 0;
console.log("userLimit || 10 =", userLimit || 10, "(wrong)");
console.log("userLimit ?? 10 =", userLimit ?? 10, "(correct)");

const userNickname = "";
console.log('userNickname || "Guest" =', userNickname || "Guest", "(wrong)");
console.log('userNickname ?? "Guest" =', userNickname ?? "Guest", "(correct, kept the empty string)");

const isSubscribed = false;
console.log("isSubscribed ?? true =", isSubscribed ?? true, "(false stayed correctly)");

const missingSetting = undefined;
const nulledSetting = null;
console.log("missingSetting ?? 'default' =", missingSetting ?? "default");
console.log("nulledSetting ?? 'default' =", nulledSetting ?? "default");

console.log("NaN ?? 5 =", NaN ?? 5, "(NaN is not null, so it stays NaN)");

// ---- OUTPUT ----
// userLimit || 10 = 10 (wrong)
// userLimit ?? 10 = 0 (correct)
// userNickname || "Guest" = Guest (wrong)
// userNickname ?? "Guest" =  (correct, kept the empty string)
// isSubscribed ?? true = false (false stayed correctly)
// missingSetting ?? 'default' = default
// nulledSetting ?? 'default' = default
// NaN ?? 5 = NaN (NaN is not null, so it stays NaN)

// ---- ANSWER ----
// ?? only falls back to the default for null and undefined, ignoring every other falsy value.
// Always use ?? instead of || when defaulting numbers or strings.
