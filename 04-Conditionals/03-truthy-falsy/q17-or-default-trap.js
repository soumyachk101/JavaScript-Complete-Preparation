/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q17
   ============================================================= */

// ---- QUESTION ----
// What is the `||` default-value trap, and why does `const count = input || 10`
// break when the real input is `0` or an empty string?

// ---- EXPLANATION ----
// `a || b` means: if a is truthy, use a, otherwise use b.
// It's often used to set a default like this: `const limit = userLimit || 10`.
// But if userLimit = 0, 0 is falsy -> the default 10 takes over, which is wrong.
// The same bug happens with "" (empty string) and false.
// So || can't tell apart "value is missing" from "value exists but is falsy".
// The correct fix for this is ?? (nullish coalescing) - covered in the next question.

// ---- CODE ----
const userLimit = 0;
const limitWithOr = userLimit || 10;
console.log("userLimit =", userLimit);
console.log("userLimit || 10 =", limitWithOr, "(BUG: the user wanted 0)");

const userNickname = "";
const nicknameWithOr = userNickname || "Guest";
console.log("userNickname =", JSON.stringify(userNickname));
console.log('userNickname || "Guest" =', nicknameWithOr, "(BUG: the empty name got overwritten too)");

const isSubscribed = false;
console.log("isSubscribed || true =", isSubscribed || true, "(BUG: false got lost)");

const missingLimit = undefined;
console.log("missingLimit || 10 =", (missingLimit || 10), "(here || worked correctly)");

// ---- OUTPUT ----
// userLimit = 0
// userLimit || 10 = 10 (BUG: the user wanted 0)
// userNickname = ""
// userNickname || "Guest" = Guest (BUG: the empty name got overwritten too)
// isSubscribed || true = true (BUG: false got lost)
// missingLimit || 10 = 10 (here || worked correctly)

// ---- ANSWER ----
// || treats every falsy value as "missing", so 0, "" and false get replaced by the default too.
// Only use || when you genuinely want every falsy value treated as "missing".
