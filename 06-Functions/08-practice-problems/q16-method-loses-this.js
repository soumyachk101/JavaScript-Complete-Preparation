/* =============================================================
   06-Functions / 08-practice-problems / Q16
   ============================================================= */

// ---- QUESTION ----
// A method is copied into a plain variable and then called. What does it print
// compared to calling it on the object, and how does bind fix it?

// ---- BEKKHA (Bangla) ----
// `this` object er sathe atkano thake na -- ta thik hoy call site theke.
// `bankAccount.showOwner()` e dot er bam pashe je object, sei-i `this`.
// Kintu `const extracted = bankAccount.showOwner` korle sudhu function reference
// copy hoy, dot hariye jay -> non-strict e `this` globalThis hoye jay ar
// `this.ownerName` undefined ashe (silent bug, kono error nay).
// `bind()` diye permanent kore context lagiye dile thik kaj kore.

// ---- CODE ----
const bankAccount = {
  ownerName: "Soumya",
  showOwner() {
    return "owner is " + this.ownerName;
  },
};

console.log("direct call ->", bankAccount.showOwner());

const extractedShowOwner = bankAccount.showOwner;
console.log("extracted call ->", extractedShowOwner());

const boundShowOwner = bankAccount.showOwner.bind(bankAccount);
console.log("bound call ->", boundShowOwner());

const callbackResult = [1].map(bankAccount.showOwner);
console.log("passed as callback ->", callbackResult);

// ---- OUTPUT ----
// direct call -> owner is Soumya
// extracted call -> owner is undefined
// bound call -> owner is Soumya
// passed as callback -> [ 'owner is undefined' ]

// ---- UTTOR (short answer) ----
// Method ke variable e copy korle `this` hariye jay, error hoy na -- undefined ashe.
// Callback hisebe pathanor age `bind()` kore nao.
