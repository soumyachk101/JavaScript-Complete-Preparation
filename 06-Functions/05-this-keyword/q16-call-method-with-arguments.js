/* =============================================================
   06-Functions / 05-this-keyword / Q16
   ============================================================= */

// ---- QUESTION ----
// How does `call` let you run a function with a chosen `this` and normal arguments?

// ---- EXPLANATION ----
// call() runs the function IMMEDIATELY. The first argument is this, and the
// remaining arguments are given separately with commas.
// Without keeping the function inside the object, it can still be run with
// that object's data - this is called borrowing.

// ---- CODE ----
function describeAccount(currencyLabel, extraNote) {
  console.log(this.ownerName, "-> balance", currencyLabel, this.balance, extraNote);
}

const soumyaAccount = { ownerName: "Soumya", balance: 500 };
const rahulAccount = { ownerName: "Rahul", balance: 1200 };

describeAccount.call(soumyaAccount, "INR", "(via call)");
describeAccount.call(rahulAccount, "INR", "(via call)");

// ---- OUTPUT ----
// Soumya -> balance INR 500 (via call)
// Rahul -> balance INR 1200 (via call)

// ---- ANSWER ----
// call(thisValue, arg1, arg2) runs a function immediately with a chosen this.
