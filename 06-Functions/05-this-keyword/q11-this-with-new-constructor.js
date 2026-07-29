/* =============================================================
   06-Functions / 05-this-keyword / Q11
   ============================================================= */

// ---- QUESTION ----
// What does `this` point to when a function is called with the `new` keyword?

// ---- BEKKHA (Bangla) ----
// `new` likhle JavaScript ekta notun faka object banay, sei object-ke `this`
// hishebe set kore, function-er body chalay, ar sesh-e sei object-ta return kore.
// Tai constructor-er bhitore this.property = value likhle sob notun object-e boshe.
// Explicit return na dile automatic sei notun object-i pawa jay.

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

// ---- UTTOR (short answer) ----
// `new` notun faka object banay ar seta-ke `this` hishebe dey.
