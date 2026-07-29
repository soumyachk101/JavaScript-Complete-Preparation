/* =============================================================
   06-Functions / 08-practice-problems / Q16
   ============================================================= */

// ---- QUESTION ----
// A method is copied into a plain variable and then called. What does it print
// compared to calling it on the object, and how does bind fix it?

// ---- EXPLANATION ----
// `this` isn't tied to the object -- it's decided by the call site.
// In `bankAccount.showOwner()`, whatever object is to the left of the dot is `this`.
// But doing `const extracted = bankAccount.showOwner` only copies the function
// reference, the dot is lost -> in non-strict mode, `this` becomes globalThis
// and `this.ownerName` comes back undefined (a silent bug, no error at all).
// Using `bind()` permanently attaches the context so it works correctly.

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

// ---- ANSWER ----
// Copying a method into a variable loses this, no error occurs -- undefined comes back.
// Use bind() before passing it as a callback.
