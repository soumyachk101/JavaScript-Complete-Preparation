/* =============================================================
   04-Conditionals / 06-logical-operators / Q13
   ============================================================= */

// ---- QUESTION ----
// Why does `!userScore > 50` mean something completely different from
// `!(userScore > 50)`?

// ---- EXPLANATION ----
// `!`'s precedence is much higher than a comparison operator (> < ===).
// So `!userScore > 50` first does `!userScore`, then compares that boolean with 50.
// `false > 50` -> false is treated as 0 -> the answer is almost always false.
// To flip an entire comparison, you must use parentheses: `!(a > b)`.

// ---- CODE ----
const userScore = 30;
console.log("userScore =", userScore);

console.log("!userScore        =", !userScore);
console.log("!userScore > 50   =", !userScore > 50, "<- wrong meaning");
console.log("!(userScore > 50) =", !(userScore > 50), "<- correct meaning");

const userRole = "guest";
console.log("userRole =", userRole);
console.log("!userRole === 'admin'   =", !userRole === "admin", "<- wrong meaning");
console.log("!(userRole === 'admin') =", !(userRole === "admin"), "<- correct meaning");
console.log("userRole !== 'admin'    =", userRole !== "admin", "<- the clearest option");

// ---- OUTPUT ----
// userScore = 30
// !userScore        = false
// !userScore > 50   = false <- wrong meaning
// !(userScore > 50) = true <- correct meaning
// userRole = guest
// !userRole === 'admin'   = false <- wrong meaning
// !(userRole === 'admin') = true <- correct meaning
// userRole !== 'admin'    = true <- the clearest option

// ---- ANSWER ----
// ! runs before the comparison. To flip an entire comparison, use !(...) with parentheses.
// For equality checks, writing !== is the clearest option.
