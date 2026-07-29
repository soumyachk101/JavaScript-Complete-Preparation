/* =============================================================
   06-Functions / 05-this-keyword / Q16
   ============================================================= */

// ---- QUESTION ----
// How does `call` let you run a function with a chosen `this` and normal arguments?

// ---- BEKKHA (Bangla) ----
// call() function-ta SATHE SATHE chalay. Prothom argument hoy this, tarpor baki
// argument gulo comma diye alada kore dewa hoy. Object-er bhitore function ta
// na rekhe-o oi object-er data diye chalate para jay - eta borrowing bola hoy.

// ---- CODE ----
function describeAccount(currencyLabel, extraNote) {
  console.log(this.ownerName, "-> balance", currencyLabel, this.balance, extraNote);
}

const soumyaAccount = { ownerName: "Soumya", balance: 500 };
const rahulAccount = { ownerName: "Rahul", balance: 1200 };

describeAccount.call(soumyaAccount, "INR", "(call diye)");
describeAccount.call(rahulAccount, "INR", "(call diye)");

// ---- OUTPUT ----
// Soumya -> balance INR 500 (call diye)
// Rahul -> balance INR 1200 (call diye)

// ---- UTTOR (short answer) ----
// call(thisValue, arg1, arg2) function-ke sathe sathe chalay chosen this diye.
