/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you record a transaction history that callers can read but not edit?

// ---- EXPLANATION ----
// Keeping the log in a private array means only the class can append to it.
// A getter that returns a COPY of the array lets callers read and loop safely,
// while their push calls land on the throwaway copy and never on the real log.
// The trap is returning the private array itself -> the caller now holds the same
// reference and can splice your audit trail apart.

// ---- CODE ----
class LoggedAccount {
  #balanceInRupees;
  #transactionLog = [];

  constructor(ownerName, openingBalance) {
    this.ownerName = ownerName;
    this.#balanceInRupees = openingBalance;
    this.#transactionLog.push({ kind: "open", amount: openingBalance, balanceAfter: openingBalance });
  }

  get balance() {
    return this.#balanceInRupees;
  }

  get history() {
    return this.#transactionLog.map((entry) => ({ ...entry }));
  }

  deposit(amountInRupees) {
    this.#balanceInRupees += amountInRupees;
    this.#transactionLog.push({ kind: "deposit", amount: amountInRupees, balanceAfter: this.#balanceInRupees });
    return this;
  }

  withdraw(amountInRupees) {
    if (amountInRupees > this.#balanceInRupees) {
      throw new RangeError("insufficient funds");
    }
    this.#balanceInRupees -= amountInRupees;
    this.#transactionLog.push({ kind: "withdraw", amount: amountInRupees, balanceAfter: this.#balanceInRupees });
    return this;
  }
}

const arjunAccount = new LoggedAccount("Arjun", 8000);
arjunAccount.deposit(2000).withdraw(3500).deposit(500);

for (const entry of arjunAccount.history) {
  console.log("entry:", entry.kind, "amount", entry.amount, "-> balance", entry.balanceAfter);
}

const stolenHistory = arjunAccount.history;
stolenHistory.push({ kind: "fake", amount: 100000, balanceAfter: 100000 });
stolenHistory[0].amount = -1;

console.log("entries the caller sees after tampering:", stolenHistory.length);
console.log("entries really stored:", arjunAccount.history.length);
console.log("first real entry amount:", arjunAccount.history[0].amount);
console.log("final balance:", arjunAccount.balance);

// ---- OUTPUT ----

// ---- ANSWER ----
// Store the log in a private array and hand out copies from the getter, so reads
// work and outside writes hit a disposable clone.
