/* =============================================================
   06-Functions / 05-this-keyword / Q17
   ============================================================= */

// ---- QUESTION ----
// How is `apply` different from `call` when passing arguments?

// ---- BEKKHA (Bangla) ----
// apply() ar call() ek-i kaaj kore - dujon-i function-ke sathe sathe chalay.
// Parthokko sudhu argument dewar dhoron: call-e comma separated, apply-te ekta
// ARRAY. Mone rakhar trick: A for apply, A for array. Ajkal spread operator
// diye call-ei kaaj hoy, tai apply kom lage.

// ---- CODE ----
function describeAccount(currencyLabel, extraNote) {
  console.log(this.ownerName, "-> balance", currencyLabel, this.balance, extraNote);
}

const soumyaAccount = { ownerName: "Soumya", balance: 500 };
const argumentList = ["INR", "(apply diye)"];

describeAccount.apply(soumyaAccount, argumentList);
describeAccount.call(soumyaAccount, ...argumentList);

// ---- OUTPUT ----
// Soumya -> balance INR 500 (apply diye)
// Soumya -> balance INR 500 (apply diye)

// ---- UTTOR (short answer) ----
// apply array niye, call comma separated niye - baki sob ek.
