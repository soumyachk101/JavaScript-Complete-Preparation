/* =============================================================
   15-Classes-OOP / 06-encapsulation-and-private / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you design a BankAccount class that only exposes deposit, withdraw,
// and getBalance, keeping the raw number completely hidden?

// ---- EXPLANATION ----
// The account number lives entirely in a #balance private field -> there is
// no public field or getter that just hands back a raw, unguarded reference
// to it.
// deposit() and withdraw() are the only two ways the number changes, so every
// rule about valid amounts lives in exactly those two places.
// getBalance() is a read-only window (a method here, a getter would work
// too), so outside code always sees the current balance but can never assign
// to it directly.

// ---- CODE ----
class BankAccount {
  #balance;

  constructor(openingBalance) {
    this.#balance = openingBalance;
  }

  deposit(amount) {
    if (amount <= 0) {
      throw new RangeError("deposit amount must be positive");
    }
    this.#balance += amount;
    return this.getBalance();
  }

  withdraw(amount) {
    if (amount > this.#balance) {
      throw new RangeError("insufficient funds");
    }
    this.#balance -= amount;
    return this.getBalance();
  }

  getBalance() {
    return this.#balance;
  }
}

const account = new BankAccount(1000);
console.log("opening balance:", account.getBalance());
console.log("after deposit:", account.deposit(500));
console.log("after withdraw:", account.withdraw(200));
console.log("no raw number property exists publicly:", Object.keys(account));

try {
  account.withdraw(999999);
} catch (error) {
  console.log("caught:", error.message);
}

// ---- OUTPUT ----
// opening balance: 1000
// after deposit: 1500
// after withdraw: 1300
// no raw number property exists publicly: []
// caught: insufficient funds

// ---- ANSWER ----
// The raw number lives only behind #balance; deposit, withdraw, and
// getBalance are the entire controlled surface outside code can use.
