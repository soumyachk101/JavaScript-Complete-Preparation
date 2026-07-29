/* =============================================================
   06-Functions / 05-this-keyword / Q02
   ============================================================= */

// ---- QUESTION ----
// If the same function is attached to two different objects, what is `this` in each call?

// ---- EXPLANATION ----
// It's the same function, but attached as a property to two different objects.
// Different call sites mean `this` is different too. This is why it's said
// `this` is decided at call time, not at definition time. The function's own
// code stays the same, but the output differs.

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

// ---- ANSWER ----
// `this` changes for the same function because the call site changes.
