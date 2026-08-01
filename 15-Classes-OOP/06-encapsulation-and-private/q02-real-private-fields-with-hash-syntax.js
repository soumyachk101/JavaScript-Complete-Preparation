/* =============================================================
   15-Classes-OOP / 06-encapsulation-and-private / Q02
   ============================================================= */

// ---- QUESTION ----
// How do real private fields with the # syntax differ from the underscore
// convention?

// ---- EXPLANATION ----
// A field declared with a leading # is enforced by the JavaScript engine
// itself, not just a naming hint -> outside code has no way to read or write
// it at all.
// It must be declared in the class body (usually at the top) and always
// accessed with the # prefix, inside that same class's methods.
// The trap is expecting #balance and _balance to behave similarly, just with
// different names -> # is real language-level privacy, underscore is not.

// ---- CODE ----
class ModernAccount {
  #balance;

  constructor(startingBalance) {
    this.#balance = startingBalance;
  }

  deposit(amount) {
    this.#balance += amount;
  }

  get balance() {
    return this.#balance;
  }
}

const account = new ModernAccount(1000);
account.deposit(500);
console.log("balance via the public getter:", account.balance);
console.log("private field is absent from Object.keys:", Object.keys(account));

// ---- OUTPUT ----
// balance via the public getter: 1500
// private field is absent from Object.keys: []

// ---- ANSWER ----
// A #-prefixed field is truly private, enforced by JavaScript itself, unlike
// the underscore convention which is just a naming hint.
