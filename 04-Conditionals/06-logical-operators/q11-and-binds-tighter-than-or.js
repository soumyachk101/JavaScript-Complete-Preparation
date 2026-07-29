/* =============================================================
   04-Conditionals / 06-logical-operators / Q11
   ============================================================= */

// ---- QUESTION ----
// Which of `&&` and `||` has higher precedence, and how does that silently
// change the meaning of a condition written without parentheses?

// ---- EXPLANATION ----
// && has higher precedence than ||, meaning && groups first.
// JS reads `A || B && C` as `A || (B && C)`.
// Many beginners think it's `(A || B) && C` - that's exactly where the bug is.
// Rule: use parentheses in a combined condition, don't leave it to guessing.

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
// isMember = true | hasCoupon = false | isFirstOrder = true
// isMember || hasCoupon && isFirstOrder   = true
// isMember || (hasCoupon && isFirstOrder) = true
// (isMember || hasCoupon) && isFirstOrder = true
// noBrackets === asJsReadsIt -> true
// false || true && false = false
// (false || true) && false = false

// ---- ANSWER ----
// && binds first, so A || B && C means A || (B && C).
// Without parentheses, the meaning can change - always add parentheses.
