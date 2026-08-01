/* =============================================================
   15-Classes-OOP / 06-encapsulation-and-private / Q01
   ============================================================= */

// ---- QUESTION ----
// Does prefixing a field with an underscore, like _balance, actually make it
// private?

// ---- EXPLANATION ----
// _balance is just a normal property with an unusual name -> JavaScript
// attaches no special rules to a leading underscore at all.
// It is only a convention that tells other developers "please treat this as
// internal", but nothing stops outside code from reading or overwriting it
// directly anyway.
// The trap is trusting the underscore as protection -> it is purely social,
// enforced by nobody but the reader's good manners.

// ---- CODE ----
class OldStyleAccount {
  constructor(startingBalance) {
    this._balance = startingBalance;
  }

  deposit(amount) {
    this._balance += amount;
  }
}

const account = new OldStyleAccount(1000);
console.log("balance via the intended API:", account._balance);

// nothing stops direct outside access or tampering
account._balance = 999999;
console.log("underscore did not stop outside code from overwriting it:", account._balance);
console.log("it shows up in Object.keys like any normal property:", Object.keys(account));

// ---- OUTPUT ----
// balance via the intended API: 1000
// underscore did not stop outside code from overwriting it: 999999
// it shows up in Object.keys like any normal property: [ '_balance' ]

// ---- ANSWER ----
// The underscore prefix is only a naming convention; JavaScript still treats
// _balance as a fully public, freely writable property.
