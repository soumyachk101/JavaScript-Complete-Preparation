/* =============================================================
   04-Conditionals / 06-logical-operators / Q22
   ============================================================= */

// ---- QUESTION ----
// Take one long messy condition full of `&&`, `||` and `!` and refactor it into
// named boolean variables. Does the behaviour stay the same?

// ---- EXPLANATION ----
// When a line has 6-7 conditions, nobody can read it, and it can't be debugged either.
// Give each small piece a good name: isAdult, hasValidCard, etc.
// Then write the final condition using those names - it reads like a sentence.
// The result stays the same, only reading effort drops and bugs get caught faster.

// ---- CODE ----
const customerAge = 22;
const accountBalance = 1200;
const isBlacklisted = false;
const cardExpiryYear = 2030;
const currentYear = 2026;
const orderTotal = 900;

const messyCheck =
  customerAge >= 18 && !isBlacklisted && (accountBalance >= orderTotal || cardExpiryYear > currentYear) && orderTotal > 0;
console.log("messyCheck =", messyCheck);

const isAdult = customerAge >= 18;
const isAllowedCustomer = !isBlacklisted;
const hasEnoughBalance = accountBalance >= orderTotal;
const hasValidCard = cardExpiryYear > currentYear;
const canPay = hasEnoughBalance || hasValidCard;
const isRealOrder = orderTotal > 0;

const cleanCheck = isAdult && isAllowedCustomer && canPay && isRealOrder;
console.log("isAdult =", isAdult, "| isAllowedCustomer =", isAllowedCustomer);
console.log("hasEnoughBalance =", hasEnoughBalance, "| hasValidCard =", hasValidCard, "| canPay =", canPay);
console.log("isRealOrder =", isRealOrder);
console.log("cleanCheck =", cleanCheck);
console.log("are both results the same ->", messyCheck === cleanCheck);

if (cleanCheck) {
  console.log("Order confirmed");
} else {
  console.log("Order could not be confirmed");
}

// ---- OUTPUT ----
// messyCheck = true
// isAdult = true | isAllowedCustomer = true
// hasEnoughBalance = true | hasValidCard = true | canPay = true
// isRealOrder = true
// cleanCheck = true
// are both results the same -> true
// Order confirmed

// ---- ANSWER ----
// Break a large condition into small named booleans. The behavior stays the
// same, but you can immediately see which piece is failing.
