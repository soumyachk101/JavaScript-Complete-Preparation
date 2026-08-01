/* =============================================================
   15-Classes-OOP / 04-getters-setters-static / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you decide whether a method should be static or an instance method?

// ---- EXPLANATION ----
// If the method needs `this` to read or change a particular object's fields,
// it belongs on the instance.
// If the method only works with its parameters, or builds/compares instances
// from the outside, it belongs on the class as static.
// The trap is making everything static "to be safe" -> then instance state
// has to be passed around manually as extra arguments instead of just being
// `this`.

// ---- CODE ----
class BankAccount {
  constructor(balance) {
    this.balance = balance;
  }

  // instance method: needs this.balance
  deposit(amount) {
    this.balance += amount;
    return this.balance;
  }

  // static method: compares two accounts passed in, needs no single "this"
  static richerOf(accountOne, accountTwo) {
    return accountOne.balance >= accountTwo.balance ? accountOne : accountTwo;
  }
}

const accountA = new BankAccount(500);
const accountB = new BankAccount(800);

accountA.deposit(100);
console.log("instance method changed its own balance:", accountA.balance);

const richerAccount = BankAccount.richerOf(accountA, accountB);
console.log("static method compared two accounts, richer balance:", richerAccount.balance);

// ---- OUTPUT ----
// instance method changed its own balance: 600
// static method compared two accounts, richer balance: 800

// ---- ANSWER ----
// Use an instance method when the work needs a specific object's own fields;
// use static when the work only needs its arguments or compares instances.
