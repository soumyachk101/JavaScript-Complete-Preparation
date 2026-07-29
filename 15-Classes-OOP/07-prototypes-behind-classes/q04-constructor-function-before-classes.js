/* =============================================================
   15-Classes-OOP / 07-prototypes-behind-classes / Q04
   ============================================================= */

// ---- QUESTION ----
// How did people write "classes" before the class keyword existed?

// ---- EXPLANATION ----
// They used a normal function called with `new`, known as a constructor function.
// `new` creates an empty object, links it to `TheFunction.prototype`, runs the
// function with `this` set to that object, and returns it.
// Fields go on `this` inside the function; shared methods go on
// `TheFunction.prototype` outside it.
// The trap is forgetting `new` -> then `this` is not the new object and the fields
// go nowhere useful.

// ---- CODE ----
function BankAccount(ownerName, startingBalance) {
  this.ownerName = ownerName;
  this.balance = startingBalance;
}

BankAccount.prototype.deposit = function (amount) {
  this.balance = this.balance + amount;
  return this.balance;
};

const savingsAccount = new BankAccount("Soumya", 1000);
console.log("owner:", savingsAccount.ownerName);
console.log("balance after deposit:", savingsAccount.deposit(500));
console.log("created by BankAccount?", savingsAccount instanceof BankAccount);

const forgottenNew = BankAccount("Riya", 50);
console.log("calling without new returns:", forgottenNew);

// ---- OUTPUT ----

// ---- ANSWER ----
// A constructor function plus methods on its .prototype was the original class
// pattern, and `new` is what wires the instance to that prototype.
