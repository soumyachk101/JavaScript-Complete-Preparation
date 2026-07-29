/* =============================================================
   06-Functions / 05-this-keyword / Q20
   ============================================================= */

// ---- QUESTION ----
// Can a function that is already bound have its `this` changed again with call or bind?

// ---- EXPLANATION ----
// No. Once bound, that this becomes permanent - it can't be changed later with
// call, apply, or even bind again.
// It's silently ignored, no error is thrown.
// This causes confusion in debugging: it seems like this is changing, but it actually isn't.

// ---- CODE ----
function showOwnerName() {
  console.log("ownerName =", this.ownerName);
}

const firstOwner = { ownerName: "Soumya" };
const secondOwner = { ownerName: "Rahul" };

const boundToFirst = showOwnerName.bind(firstOwner);

boundToFirst();
boundToFirst.call(secondOwner);
const reBoundAttempt = boundToFirst.bind(secondOwner);
reBoundAttempt();

// ---- OUTPUT ----
// ownerName = Soumya
// ownerName = Soumya
// ownerName = Soumya

// ---- ANSWER ----
// Once bound, this can't be changed again, call/bind is silently ignored.
