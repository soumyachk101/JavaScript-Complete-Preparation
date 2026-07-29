/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q14
   ============================================================= */

// ---- QUESTION ----
// Why are functions and every kind of object always truthy in JavaScript, even
// objects that look "empty" or "false"?

// ---- EXPLANATION ----
// The falsy list only contains primitive values: false, 0, -0, 0n, "", null, undefined, NaN.
// Nothing of object type is in the falsy list.
// So functions, arrays, {}, new Date(), even `new Boolean(false)` - all are truthy.
// `new Boolean(false)` is truthy but its `.valueOf()` is false -> this is why you should never use `new Boolean`.
// Useful trick: instead of `if (typeof callback === "function")`, you can just check `if (callback)`.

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
  console.log("callback exists -> calling it:", optionalCallback());
}

const missingCallback = null;
if (missingCallback) {
  console.log("This line won't print");
} else {
  console.log("No callback (null is falsy) -> skipping");
}

// ---- OUTPUT ----
// Boolean(saveUser) = true
// Boolean(emptyFunction) = true
// Boolean(arrowFunction) = true
// Boolean(new Date()) = true
// Boolean(new Boolean(false)) = true
// new Boolean(false).valueOf() = false
// callback exists -> calling it: saved
// No callback (null is falsy) -> skipping

// ---- ANSWER ----
// Objects and functions are never in the falsy list, so they're always truthy.
// Even new Boolean(false) is truthy - so never use the wrapper object.
