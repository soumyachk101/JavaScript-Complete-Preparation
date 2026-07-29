/* =============================================================
   06-Functions / 05-this-keyword / Q02
   ============================================================= */

// ---- QUESTION ----
// If the same function is attached to two different objects, what is `this` in each call?

// ---- BEKKHA (Bangla) ----
// Ekta-i function, kintu duto alada object-er property hishebe boshano. Call-site
// alada bole `this`-o alada hoy. Ei jonno bola hoy `this` is decided at call time,
// not at definition time. Function-er bhitorer code ek-i thake, output alada ashe.

// ---- CODE ----
function showOwnerName() {
  console.log("owner name =", this.ownerName);
}

const firstAccount = { ownerName: "Soumya", show: showOwnerName };
const secondAccount = { ownerName: "Rahul", show: showOwnerName };

firstAccount.show();
secondAccount.show();

// ---- OUTPUT ----
// owner name = Soumya
// owner name = Rahul

// ---- UTTOR (short answer) ----
// Ek-i function-e `this` bodlay karon call-site bodlay.
