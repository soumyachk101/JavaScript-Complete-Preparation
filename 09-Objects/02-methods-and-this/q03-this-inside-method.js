/* =============================================================
   09-Objects / 02-methods-and-this / Q03
   ============================================================= */

// ---- QUESTION ----
// What does `this` refer to inside a normal object method?

// ---- EXPLANATION ----
// In a normal method, this means "whatever object was to the left of the dot".
// So calling obj.method() makes this === obj. It's better to use this
// instead of hardcoding the object's name, because the code keeps working
// even if the object gets renamed.
// Remember that this is decided at CALL time, not at definition time.

// ---- CODE ----
const bankAccount = {
  ownerName: "Soumya",
  balance: 5000,
  showSummary() {
    console.log("this === bankAccount ->", this === bankAccount);
    return this.ownerName + "'s balance is " + this.balance;
  },
};

console.log(bankAccount.showSummary());

const renamedAccount = bankAccount;
console.log(renamedAccount.showSummary());

// ---- OUTPUT ----
// this === bankAccount -> true
// Soumya's balance is 5000
// this === bankAccount -> true
// Soumya's balance is 5000

// ---- ANSWER ----
// In a normal method, this = the object before the dot that was used to call it.
