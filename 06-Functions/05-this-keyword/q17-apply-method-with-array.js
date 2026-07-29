/* =============================================================
   06-Functions / 05-this-keyword / Q17
   ============================================================= */

// ---- QUESTION ----
// How is `apply` different from `call` when passing arguments?

// ---- EXPLANATION ----
// apply() and call() do the same job - both run a function immediately.
// The only difference is how arguments are given: comma separated for call, an ARRAY for apply.
// Trick to remember: A for apply, A for array. Nowadays call is used with the
// spread operator, so apply is used less.

// ---- CODE ----
function describeAccount(currencyLabel, extraNote) {
  console.log(this.ownerName, "-> balance", currencyLabel, this.balance, extraNote);
}

const soumyaAccount = { ownerName: "Soumya", balance: 500 };
const argumentList = ["INR", "(via apply)"];

describeAccount.apply(soumyaAccount, argumentList);
describeAccount.call(soumyaAccount, ...argumentList);

// ---- OUTPUT ----
// Soumya -> balance INR 500 (via apply)
// Soumya -> balance INR 500 (via apply)

// ---- ANSWER ----
// apply takes an array, call takes comma-separated arguments - everything else is the same.
