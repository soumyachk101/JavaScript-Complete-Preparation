/* =============================================================
   12-ES6-Features / 08-modern-syntax-round-up / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you declare a truly private field on a class, accessible only from
// inside the class body, and what happens if outside code tries to read it?

// ---- EXPLANATION ----
// Prefixing a field name with `#` (e.g. `#balance`) makes it a private
// class field: readable and writable only from inside that class's own
// methods. It is not just a naming convention like the old `_balance`
// underscore trick - it is enforced by the language. Private fields do not
// show up in `Object.keys()` or `for...in`. Trap: `instance.#balance` from
// outside the class body is not merely `undefined`, it is a hard
// SyntaxError - you cannot even write that expression outside the class, so
// the only way to expose it is through a public method like a getter.

// ---- CODE ----
class BankAccount {
  #balance;

  constructor(openingBalance) {
    this.#balance = openingBalance;
  }

  // public getter is the sanctioned way to read the private field
  getBalance() {
    return this.#balance;
  }

  deposit(amount) {
    this.#balance += amount;
    return this.#balance;
  }
}

const savingsAccount = new BankAccount(1000);
console.log("balance via public getter ->", savingsAccount.getBalance());
console.log("after deposit ->", savingsAccount.deposit(500));

console.log("Object.keys(instance) hides private field ->", Object.keys(savingsAccount));
console.log(
  "JSON.stringify hides it too ->",
  JSON.stringify(savingsAccount)
);

// Note: writing `savingsAccount.#balance` here would be a SyntaxError, not
// a runtime error - it cannot even be typed outside the class body, so it
// is intentionally left out of this file to keep it runnable.

// ---- OUTPUT ----
// balance via public getter -> 1000
// after deposit -> 1500
// Object.keys(instance) hides private field -> []
// JSON.stringify hides it too -> {}

// ---- ANSWER ----
// `#field` is enforced-private by the engine: readable only via the class's
// own methods, invisible to Object.keys/JSON, and outside access syntax is
// a SyntaxError, not just undefined.
