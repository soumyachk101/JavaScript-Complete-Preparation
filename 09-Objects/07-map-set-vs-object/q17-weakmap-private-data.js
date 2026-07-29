/* =============================================================
   09-Objects / 07-map-set-vs-object / Q17
   ============================================================= */

// ---- QUESTION ----
// Why does WeakMap exist — what problem does it actually solve?

// ---- EXPLANATION ----
// Two reasons. First, memory: a normal Map keeps a strong reference to every
// key, so a cache keyed by DOM nodes or request objects keeps them alive
// forever and leaks. A WeakMap lets the key and its entry be collected once the
// rest of the program forgets the key.
// Second, privacy: data stored in a module-level WeakMap is attached to an
// object without becoming a visible property, so Object.keys and JSON.stringify
// never expose it.
// Common trap: expecting a WeakMap to be a general store you can inspect or
// count. There is no way to list what is inside — it is write and look up only.

// ---- CODE ----
const privateBalance = new WeakMap();

function BankAccount(ownerName, openingBalance) {
  this.ownerName = ownerName;
  privateBalance.set(this, openingBalance);
}

BankAccount.prototype.deposit = function (amount) {
  privateBalance.set(this, privateBalance.get(this) + amount);
  return this;
};

BankAccount.prototype.getBalance = function () {
  return privateBalance.get(this);
};

const savingsAccount = new BankAccount("Meera", 1000);
console.log("balance via method =", savingsAccount.getBalance());

savingsAccount.deposit(500).deposit(250);
console.log("balance after deposits =", savingsAccount.getBalance());

console.log("visible own keys =", Object.keys(savingsAccount));
console.log("direct property access =", savingsAccount.balance);
console.log("JSON view =", JSON.stringify(savingsAccount));

// each instance gets its own private entry
const salaryAccount = new BankAccount("Arjun", 4000);
console.log("second account balance =", salaryAccount.getBalance());
console.log("first account untouched =", savingsAccount.getBalance());

// ---- OUTPUT ----
// balance via method = 1000
// balance after deposits = 1750
// visible own keys = [ 'ownerName' ]
// direct property access = undefined
// JSON view = {"ownerName":"Meera"}
// second account balance = 4000
// first account untouched = 1750

// ---- ANSWER ----
// WeakMap exists to avoid memory leaks in object-keyed caches and to hold truly private per-object data that never shows up as a property.
