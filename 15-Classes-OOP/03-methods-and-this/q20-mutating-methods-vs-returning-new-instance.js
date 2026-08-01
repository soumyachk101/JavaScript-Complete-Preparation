/* =============================================================
   15-Classes-OOP / 03-methods-and-this / Q20
   ============================================================= */

// ---- QUESTION ----
// What is the difference between a method that mutates `this` and one that
// returns a brand new instance?

// ---- EXPLANATION ----
// A mutating method changes the fields on the current object and the caller's
// reference sees the change immediately.
// An immutable-style method leaves `this` untouched and returns a new
// instance built from the current values plus the change.
// The trap is mixing the two styles on the same class -> callers can no
// longer tell, just by reading the call site, whether the original object
// just changed under them.

// ---- CODE ----
class Wallet {
  constructor(balance) {
    this.balance = balance;
  }

  depositMutating(amount) {
    this.balance += amount;
    return this;
  }

  depositImmutable(amount) {
    return new Wallet(this.balance + amount);
  }
}

const mutableWallet = new Wallet(100);
mutableWallet.depositMutating(50);
console.log("mutating style changed the original:", mutableWallet.balance);

const immutableWallet = new Wallet(100);
const walletAfterDeposit = immutableWallet.depositImmutable(50);
console.log("immutable style left the original alone:", immutableWallet.balance);
console.log("immutable style returned a new object:", walletAfterDeposit.balance);
console.log("original and result are different objects:", immutableWallet !== walletAfterDeposit);

// ---- OUTPUT ----
// mutating style changed the original: 150
// immutable style left the original alone: 100
// immutable style returned a new object: 150
// original and result are different objects: true

// ---- ANSWER ----
// A mutating method edits `this` in place; an immutable-style method leaves
// `this` alone and hands back a fresh instance with the updated value.
