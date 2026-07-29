/* =============================================================
   01-Basics-Variables / 04-naming-and-values / Q03
   ============================================================= */

// ---- QUESTION ----
// What naming conventions do JavaScript developers follow?

// ---- EXPLANATION ----
// camelCase for variables and functions (totalPrice, calculateTax).
// PascalCase for classes and constructor functions (UserAccount).
// UPPER_SNAKE_CASE for fixed configuration constants (TAX_RATE, MAX_RETRIES).
// A leading underscore (_internalCache) is an old hint meaning "private, do
// not touch from outside" - it is only a convention, not enforced.

// ---- CODE ----
const totalPrice = 1200;               // camelCase variable
const TAX_RATE = 0.18;                 // fixed config constant

function calculateTax(amount) {        // camelCase function
  return amount * TAX_RATE;
}

class UserAccount {                    // PascalCase class
  constructor(ownerName) {
    this.ownerName = ownerName;
  }
}

console.log("tax on totalPrice:", calculateTax(totalPrice));
console.log("account owner:", new UserAccount("Soumya").ownerName);

// ---- OUTPUT ----
// tax on totalPrice: 216
// account owner: Soumya

// ---- ANSWER ----
// camelCase for variables and functions, PascalCase for classes,
// UPPER_SNAKE_CASE for fixed constants.
