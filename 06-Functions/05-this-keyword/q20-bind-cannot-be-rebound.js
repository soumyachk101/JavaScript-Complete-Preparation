/* =============================================================
   06-Functions / 05-this-keyword / Q20
   ============================================================= */

// ---- QUESTION ----
// Can a function that is already bound have its `this` changed again with call or bind?

// ---- BEKKHA (Bangla) ----
// Na. Ekbar bind kora hole sei this permanent hoye jay - pore call, apply ba
// abar bind kore-o bodlano jay na. Chup chap ignore hoy, kono error dey na.
// Tai debugging-e confusion hoy: mone hocche this bodlacche, asole na.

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

// ---- UTTOR (short answer) ----
// Ekbar bind kora this ar bodlano jay na, call/bind chup chap ignore hoy.
