/* =============================================================
   15-Classes-OOP / 08-practice-oop / Q03
   ============================================================= */

// ---- QUESTION ----
// How do deposit and withdraw methods guard a private balance from bad input?

// ---- EXPLANATION ----
// Because the balance is private, the only way in is through the two methods, so
// every rule you write there is a rule that cannot be bypassed.
// Each method validates first and mutates second, which means a rejected call
// leaves the account exactly as it was.
// The trap is subtracting first and checking afterwards -> the account is already
// negative by the time you notice.

// ---- CODE ----
class CheckingAccount {
  #balanceInRupees = 0;

  constructor(ownerName, openingBalance) {
    this.ownerName = ownerName;
    this.#balanceInRupees = openingBalance;
  }

  get balance() {
    return this.#balanceInRupees;
  }

  deposit(amountInRupees) {
    if (typeof amountInRupees !== "number" || Number.isNaN(amountInRupees)) {
      throw new TypeError("deposit amount must be a number");
    }
    if (amountInRupees <= 0) {
      throw new RangeError("deposit amount must be greater than zero");
    }
    this.#balanceInRupees += amountInRupees;
    return this.#balanceInRupees;
  }

  withdraw(amountInRupees) {
    if (amountInRupees <= 0) {
      throw new RangeError("withdraw amount must be greater than zero");
    }
    if (amountInRupees > this.#balanceInRupees) {
      throw new RangeError("insufficient funds");
    }
    this.#balanceInRupees -= amountInRupees;
    return this.#balanceInRupees;
  }
}

const riyaAccount = new CheckingAccount("Riya", 5000);
console.log("balance after depositing 1500:", riyaAccount.deposit(1500));
console.log("balance after withdrawing 2000:", riyaAccount.withdraw(2000));

const badCalls = [
  () => riyaAccount.deposit("500"),
  () => riyaAccount.deposit(-100),
  () => riyaAccount.withdraw(0),
  () => riyaAccount.withdraw(99999),
];

for (const attempt of badCalls) {
  try {
    attempt();
  } catch (accountError) {
    console.log("rejected:", accountError.constructor.name, "-", accountError.message);
  }
}

console.log("balance is untouched by the failures:", riyaAccount.balance);

// ---- OUTPUT ----

// ---- ANSWER ----
// Validate before mutating inside the only methods that can reach the private
// field, so every rejected call leaves the balance unchanged.
