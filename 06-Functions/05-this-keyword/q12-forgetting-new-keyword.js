/* =============================================================
   06-Functions / 05-this-keyword / Q12
   ============================================================= */

// ---- QUESTION ----
// What goes wrong if you forget the `new` keyword when calling a constructor function?

// ---- BEKKHA (Bangla) ----
// `new` chara call korle seta sadharon function call, tai non-strict mode-e
// this hoy globalThis. Fole property gulo global object-e leak kore ar function
// undefined return kore - kono error-o hoy na, chup chap bug thake.
// new.target check kore ei bug thekano jay.

// ---- CODE ----
function BankAccount(ownerName) {
  this.ownerName = ownerName;
}

const brokenAccount = BankAccount("Soumya");
console.log("returned value ->", brokenAccount);
console.log("globalThis-e leak hoyeche ->", globalThis.ownerName);

function SafeAccount(ownerName) {
  if (!new.target) {
    return new SafeAccount(ownerName);
  }
  this.ownerName = ownerName;
}

console.log("safe version ->", SafeAccount("Soumya").ownerName);

// ---- OUTPUT ----
// returned value -> undefined
// globalThis-e leak hoyeche -> Soumya
// safe version -> Soumya

// ---- UTTOR (short answer) ----
// `new` bhule gele this globalThis hoy ar property global-e leak kore.
