/* =============================================================
   06-Functions / 05-this-keyword / Q12
   ============================================================= */

// ---- QUESTION ----
// What goes wrong if you forget the `new` keyword when calling a constructor function?

// ---- EXPLANATION ----
// Calling without `new` makes it a plain function call, so in non-strict mode this becomes globalThis.
// This means properties leak onto the global object and the function returns
// undefined - no error occurs, the bug stays silent.
// Checking new.target can prevent this bug.

// ---- CODE ----
function BankAccount(ownerName) {
  this.ownerName = ownerName;
}

const brokenAccount = BankAccount("Soumya");
console.log("returned value ->", brokenAccount);
console.log("leaked onto globalThis ->", globalThis.ownerName);

function SafeAccount(ownerName) {
  if (!new.target) {
    return new SafeAccount(ownerName);
  }
  this.ownerName = ownerName;
}

console.log("safe version ->", SafeAccount("Soumya").ownerName);

// ---- OUTPUT ----
// returned value -> undefined
// leaked onto globalThis -> Soumya
// safe version -> Soumya

// ---- ANSWER ----
// Forgetting `new` makes this become globalThis, and the property leaks onto the global object.
