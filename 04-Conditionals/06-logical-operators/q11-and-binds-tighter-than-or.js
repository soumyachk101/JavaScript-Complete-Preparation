/* =============================================================
   04-Conditionals / 06-logical-operators / Q11
   ============================================================= */

// ---- QUESTION ----
// Which of `&&` and `||` has higher precedence, and how does that silently
// change the meaning of a condition written without parentheses?

// ---- BEKKHA (Bangla) ----
// && er precedence || theke beshi, mane && age group hoy.
// A || B && C ke JS pore A || (B && C) hishebe.
// Onek beginner bhabe (A || B) && C - sekhanei bug.
// Niyom: mishano condition-e bracket dao, guess korte diyo na.

// ---- CODE ----
const isMember = true;
const hasCoupon = false;
const isFirstOrder = true;

console.log("isMember =", isMember, "| hasCoupon =", hasCoupon, "| isFirstOrder =", isFirstOrder);

const noBrackets = isMember || hasCoupon && isFirstOrder;
const asJsReadsIt = isMember || (hasCoupon && isFirstOrder);
const whatBeginnersThink = (isMember || hasCoupon) && isFirstOrder;

console.log("isMember || hasCoupon && isFirstOrder   =", noBrackets);
console.log("isMember || (hasCoupon && isFirstOrder) =", asJsReadsIt);
console.log("(isMember || hasCoupon) && isFirstOrder =", whatBeginnersThink);
console.log("noBrackets === asJsReadsIt ->", noBrackets === asJsReadsIt);

console.log("false || true && false =", false || true && false);
console.log("(false || true) && false =", (false || true) && false);

// ---- OUTPUT ----
// TO_FILL

// ---- UTTOR (short answer) ----
// && age bandhe, tai A || B && C mane A || (B && C).
// Bracket na dile mane bodle jete pare - always bracket dao.
