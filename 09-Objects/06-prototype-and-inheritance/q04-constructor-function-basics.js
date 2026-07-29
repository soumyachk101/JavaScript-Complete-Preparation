/* =============================================================
   09-Objects / 06-prototype-and-inheritance / Q04
   ============================================================= */

// ---- QUESTION ----
// What is a constructor function and how is it different from a normal function?

// ---- EXPLANATION ----
// A constructor function is just a normal function that is meant to be called with
// `new`; by convention its name starts with a capital letter.
// Inside it, `this` refers to the freshly created object, so assignments like
// this.userName create own properties on every instance.
// Common trap: calling it WITHOUT `new` in non-strict module code makes `this`
// undefined in strict mode or the global object otherwise, so the properties go
// nowhere and the call returns undefined.

// ---- CODE ----
"use strict";

function BankAccount(ownerName, startingBalance) {
  this.ownerName = ownerName;
  this.balance = startingBalance;
}

const savingsAccount = new BankAccount("rahul", 500);
console.log("owner:", savingsAccount.ownerName);
console.log("balance:", savingsAccount.balance);
console.log("own keys:", Object.getOwnPropertyNames(savingsAccount));
console.log("instance of BankAccount:", savingsAccount instanceof BankAccount);

try {
  const brokenAccount = BankAccount("mira", 100);
  console.log("called without new, returned:", brokenAccount);
} catch (creationError) {
  console.log("caught error when called without new:", creationError.message);
}

// ---- OUTPUT ----
// owner: rahul
// balance: 500
// own keys: [ 'ownerName', 'balance' ]
// instance of BankAccount: true
// caught error when called without new: Cannot set properties of undefined (setting 'ownerName')

// ---- ANSWER ----
// A constructor function is an ordinary function invoked with `new` so that `this`
// becomes the new instance and its assignments become own properties.
