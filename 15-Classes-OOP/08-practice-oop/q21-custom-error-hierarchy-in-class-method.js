/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you define a hierarchy of custom error classes and throw them from
// inside a class method?

// ---- EXPLANATION ----
// A custom error class extends the built-in Error and calls super(message) so
// it still has a proper message and stack.
// Building a small hierarchy (a base AppError, then more specific subclasses)
// lets calling code catch broadly with instanceof AppError, or narrowly with
// instanceof InsufficientFundsError, whichever it needs.
// The trap is throwing plain strings or plain Error instances -> callers then
// have no reliable way to tell one failure kind from another.

// ---- CODE ----
class AppError extends Error {
  constructor(message) {
    super(message);
    this.name = this.constructor.name;
  }
}

class InsufficientFundsError extends AppError {}
class InvalidAmountError extends AppError {}

class Wallet {
  #balance;

  constructor(openingBalance) {
    this.#balance = openingBalance;
  }

  withdraw(amount) {
    if (amount <= 0) {
      throw new InvalidAmountError("withdrawal amount must be positive");
    }
    if (amount > this.#balance) {
      throw new InsufficientFundsError("not enough balance for this withdrawal");
    }
    this.#balance -= amount;
    return this.#balance;
  }
}

const wallet = new Wallet(500);

try {
  wallet.withdraw(-10);
} catch (error) {
  console.log(`caught ${error.name}: ${error.message}`);
  console.log("is an AppError:", error instanceof AppError);
}

try {
  wallet.withdraw(1000);
} catch (error) {
  console.log(`caught ${error.name}: ${error.message}`);
  console.log("is an InvalidAmountError:", error instanceof InvalidAmountError);
}

console.log("balance after a successful withdrawal:", wallet.withdraw(200));

// ---- OUTPUT ----
// caught InvalidAmountError: withdrawal amount must be positive
// is an AppError: true
// caught InsufficientFundsError: not enough balance for this withdrawal
// is an InvalidAmountError: false
// balance after a successful withdrawal: 300

// ---- ANSWER ----
// Custom error subclasses of Error let a method throw specific failure types
// that callers can catch broadly by the base class or narrowly by the exact
// subclass.
