/* =============================================================
   04-Conditionals / 06-logical-operators / Q09
   ============================================================= */

// ---- QUESTION ----
// Why is `||` a dangerous way to supply a default when the real value can
// legitimately be `0`, an empty string, or `false`?

// ---- EXPLANATION ----
// || doesn't just look for undefined/null, it rejects every falsy value.
// 0, "", false are also falsy -> even though they're valid data, the default overrides them.
// The bug creeps in silently: the user gave 0, but the screen shows the default number.
// Solution: either do an explicit check, or use ?? (covered in the next question).

// ---- CODE ----
const userDiscount = 0;
const userNickname = "";
const wantsEmails = false;

console.log("userDiscount || 10       =", userDiscount || 10, "<- the 0 got lost");
console.log("userNickname || 'Anonymous' =", userNickname || "Anonymous", "<- the empty string got lost");
console.log("wantsEmails || true      =", wantsEmails || true, "<- the false got lost");

// Correct approach: only default when it's undefined / null
const safeDiscount = userDiscount === undefined || userDiscount === null ? 10 : userDiscount;
console.log("safeDiscount =", safeDiscount);

const safeEmails = wantsEmails === undefined || wantsEmails === null ? true : wantsEmails;
console.log("safeEmails   =", safeEmails);

// ---- OUTPUT ----
// userDiscount || 10       = 10 <- the 0 got lost
// userNickname || 'Anonymous' = Anonymous <- the empty string got lost
// wantsEmails || true      = true <- the false got lost
// safeDiscount = 0
// safeEmails   = false

// ---- ANSWER ----
// || replaces every falsy value with the default, so using || is dangerous
// when 0 / "" / false are valid data.
