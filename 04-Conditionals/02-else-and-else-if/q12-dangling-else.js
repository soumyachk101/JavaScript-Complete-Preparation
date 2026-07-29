/* =============================================================
   04-Conditionals / 02-else-and-else-if / Q12
   ============================================================= */

// ---- QUESTION ----
// In a nested `if` written without braces, which `if` does a following
// `else` actually belong to?

// ---- BEKKHA (Bangla) ----
// Eta "dangling else" problem. Rule ekdom simple: else sob somoy SOB THEKE
// KACHER (nearest) je if-er sathe ekhono else nei, tar sathe jure jay.
// Indentation joto sundor-i hok, JS indentation dekhe na, brace ar order dekhe.
// Niche brace chhara version-e else bhitorer if-er sathe geche.
// Brace dile tumi nijei thik kore dite paro else konta-r.

// ---- CODE ----
const isMember = true;
const hasCoupon = false;
console.log("isMember =", isMember, "| hasCoupon =", hasCoupon);

console.log("--- Brace chhara: else nearest if-er sathe jure geche ---");
if (isMember)
  if (hasCoupon) console.log("Member + coupon discount");
  else console.log("Ei else BHITORER if-er (hasCoupon)");

console.log("--- Brace diye: else baire-r if-er sathe ---");
if (isMember) {
  if (hasCoupon) {
    console.log("Member + coupon discount");
  }
} else {
  console.log("Ei else BAIRE-R if-er (isMember)");
}
console.log("isMember true chilo tai baire-r else cholé nai");

// ---- OUTPUT ----
// isMember = true | hasCoupon = false
// --- Brace chhara: else nearest if-er sathe jure geche ---
// Ei else BHITORER if-er (hasCoupon)
// --- Brace diye: else baire-r if-er sathe ---
// isMember true chilo tai baire-r else cholé nai

// ---- UTTOR (short answer) ----
// else sob somoy nearest else-hin if-er sathe bind hoy, indentation-er sathe noy.
// Confusion edate sob if/else-e brace { } use kora-i safest obhyash.
