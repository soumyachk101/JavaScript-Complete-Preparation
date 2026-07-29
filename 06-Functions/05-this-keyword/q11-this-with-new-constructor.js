/* =============================================================
   06-Functions / 05-this-keyword / Q11
   ============================================================= */

// ---- QUESTION ----
// What does `this` point to when a function is called with the `new` keyword?

// ---- EXPLANATION ----
// Writing `new` makes JavaScript create a new empty object, set it as `this`,
// run the function's body, and return that object at the end.
// So writing this.property = value inside a constructor sets it on the new object.
// Without an explicit return, that new object is automatically obtained.

// ---- CODE ----
function BankAccount(ownerName, startingBalance) {
  this.ownerName = ownerName;
  this.balance = startingBalance;
}

const soumyaAccount = new BankAccount("Soumya", 500);

console.log("owner ->", soumyaAccount.ownerName);
console.log("balance ->", soumyaAccount.balance);
console.log("instanceof check ->", soumyaAccount instanceof BankAccount);

// ---- OUTPUT ----
// owner -> Soumya
// balance -> 500
// instanceof check -> true

// ---- ANSWER ----
// `new` creates a new empty object and gives it as `this`.
