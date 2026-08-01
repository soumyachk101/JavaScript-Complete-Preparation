/* =============================================================
   15-Classes-OOP / 06-encapsulation-and-private / Q20
   ============================================================= */

// ---- QUESTION ----
// Recap: how can private fields, a private method, a static private counter,
// a frozen instance, and a public API all work together on one class?

// ---- EXPLANATION ----
// This ties the folder together: #pin is private state, #verifyPin is a
// private helper only withdraw() can call, static #cardsIssued is a private
// class-wide counter, and Object.freeze(this) in the constructor stops any
// new public property from being bolted on afterward.
// The only public surface is withdraw() and getBalance() -> everything else
// stays hidden, exactly the "controlled public API" idea from earlier,
// combined with every other lesson in this folder.
// Reading this top to bottom is the real recap -> spotting which earlier
// lesson each piece is doing.

// ---- CODE ----
class DebitCard {
  static #cardsIssued = 0;

  #balance;
  #pin;

  constructor(openingBalance, pin) {
    this.#balance = openingBalance;
    this.#pin = pin;
    DebitCard.#cardsIssued += 1;
    Object.freeze(this);
  }

  #verifyPin(enteredPin) {
    return enteredPin === this.#pin;
  }

  withdraw(amount, enteredPin) {
    if (!this.#verifyPin(enteredPin)) {
      throw new Error("incorrect PIN");
    }
    if (amount > this.#balance) {
      throw new RangeError("insufficient funds");
    }
    this.#balance -= amount;
    return this.getBalance();
  }

  getBalance() {
    return this.#balance;
  }

  static get cardsIssued() {
    return DebitCard.#cardsIssued;
  }
}

const card = new DebitCard(2000, "4321");
console.log("public API surface only:", Object.keys(card));
console.log("cards issued:", DebitCard.cardsIssued);

console.log("withdraw with correct pin:", card.withdraw(500, "4321"));

try {
  card.withdraw(100, "0000");
} catch (error) {
  console.log("caught:", error.message);
}

card.extraField = "should not stick";
console.log("frozen instance rejects new properties:", card.extraField);

// ---- OUTPUT ----
// public API surface only: []
// cards issued: 1
// withdraw with correct pin: 1500
// caught: incorrect PIN
// frozen instance rejects new properties: undefined

// ---- ANSWER ----
// Private fields, a private helper, a static private counter, and a frozen
// instance can all cooperate behind a small, deliberate public API.
