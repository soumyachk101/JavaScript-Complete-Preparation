/* =============================================================
   04-Conditionals / 06-logical-operators / Q22
   ============================================================= */

// ---- QUESTION ----
// Take one long messy condition full of `&&`, `||` and `!` and refactor it into
// named boolean variables. Does the behaviour stay the same?

// ---- BEKKHA (Bangla) ----
// Ek line-e 6-7 ta condition thakle keu porte pare na, debug-o kora jay na.
// Prottek chhoto tukro-ke ekta bhalo naam dao: isAdult, hasValidCard ityadi.
// Tarpor final condition sei naam-gulo diye lekho - bakko-r moto pora jabe.
// Result ek-i thake, sudhu porar khoroch kome ar bug taratari dhora pore.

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
console.log("dutoi ek-i result ->", messyCheck === cleanCheck);

if (cleanCheck) {
  console.log("Order confirm kora holo");
} else {
  console.log("Order confirm kora gelo na");
}

// ---- OUTPUT ----
// TO_FILL

// ---- UTTOR (short answer) ----
// Boro condition-ke naam deowa chhoto boolean-e bhenge felo. Behaviour ek-i thake,
// kintu kon tukro fail korchhe ta sathe sathe bojha jay.
