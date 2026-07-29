/* =============================================================
   01-Basics-Variables / 04-naming-and-values / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you give a variable a fallback value, and why is ?? safer than ||?

// ---- EXPLANATION ----
// value || fallback replaces anything FALSY - so 0, "" and false get replaced
// too, which is usually a bug when zero is a legitimate value.
// value ?? fallback only steps in for null and undefined, leaving 0 and ""
// intact. Reach for ?? unless you really do want every falsy value replaced.

// ---- CODE ----
const itemQuantity = 0;
const userNickname = "";

console.log("with || :", itemQuantity || 10, "|", userNickname || "Guest");
console.log("with ?? :", itemQuantity ?? 10, "|", JSON.stringify(userNickname ?? "Guest"));

const missingValue = undefined;
console.log("undefined with ?? :", missingValue ?? "fallback used");

// ---- OUTPUT ----
// with || : 10 | Guest
// with ?? : 0 | ""
// undefined with ?? : fallback used

// ---- ANSWER ----
// Use ?? - it only falls back on null and undefined, while || also replaces 0,
// "" and false.
