/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q14
   ============================================================= */

// ---- QUESTION ----
// Why are functions and every kind of object always truthy in JavaScript, even
// objects that look "empty" or "false"?

// ---- BEKKHA (Bangla) ----
// Falsy list-e sudhu primitive value ache: false, 0, -0, 0n, "", null, undefined, NaN.
// Object type-er kono kichu-i falsy list-e nei.
// Tai function, array, {}, new Date(), emonki new Boolean(false) - sob truthy.
// new Boolean(false) truthy kintu tar .valueOf() false -> ei jonno new Boolean use korte nei.
// Kaje lage: if (typeof callback === "function") noy, sudhu if (callback) diyeo check kora jay.

// ---- CODE ----
function saveUser() {
  return "saved";
}
const emptyFunction = function () {};
const arrowFunction = () => {};

console.log("Boolean(saveUser) =", Boolean(saveUser));
console.log("Boolean(emptyFunction) =", Boolean(emptyFunction));
console.log("Boolean(arrowFunction) =", Boolean(arrowFunction));

console.log("Boolean(new Date()) =", Boolean(new Date()));
console.log("Boolean(new Boolean(false)) =", Boolean(new Boolean(false)));
console.log("new Boolean(false).valueOf() =", new Boolean(false).valueOf());

const optionalCallback = saveUser;
if (optionalCallback) {
  console.log("callback ache -> call korchi:", optionalCallback());
}

const missingCallback = null;
if (missingCallback) {
  console.log("Ei line ashbe na");
} else {
  console.log("callback nei (null falsy) -> skip korchi");
}

// ---- OUTPUT ----
// Boolean(saveUser) = true
// Boolean(emptyFunction) = true
// Boolean(arrowFunction) = true
// Boolean(new Date()) = true
// Boolean(new Boolean(false)) = true
// new Boolean(false).valueOf() = false
// callback ache -> call korchi: saved
// callback nei (null falsy) -> skip korchi

// ---- UTTOR (short answer) ----
// Object ar function kokhono falsy list-e nei, tai sob somoy truthy.
// Emonki new Boolean(false) truthy - tai wrapper object kokhono use korbe na.
