/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q10
   ============================================================= */

// ---- QUESTION ----
// Both `null` and `undefined` are falsy, so why are they not equal with `===`,
// and when should each one be used?

// ---- EXPLANATION ----
// null means "intentionally left empty" - the developer set it.
// undefined means "no value was ever given" - JS set it on its own.
// Both are falsy, so `if (value)` sends both of them to the else branch.
// But `null === undefined` -> false, because their types differ (object vs undefined).
// `null == undefined` -> true, because loose equality coerces types.
// To check the type, use typeof or ===, not just truthiness.

// ---- CODE ----
const missingValue = null;
let notAssignedValue;

console.log("missingValue =", missingValue, "-> Boolean =", Boolean(missingValue));
console.log("notAssignedValue =", notAssignedValue, "-> Boolean =", Boolean(notAssignedValue));

console.log("typeof missingValue =", typeof missingValue);
console.log("typeof notAssignedValue =", typeof notAssignedValue);

console.log("null === undefined ->", null === undefined);
console.log("null == undefined ->", null == undefined);

if (!missingValue && !notAssignedValue) {
  console.log("Both are falsy -> the same branch ran for both");
}

if (missingValue === null) {
  console.log("Correct way -> this is specifically null");
}
if (notAssignedValue === undefined) {
  console.log("Correct way -> this is specifically undefined");
}

// ---- OUTPUT ----
// missingValue = null -> Boolean = false
// notAssignedValue = undefined -> Boolean = false
// typeof missingValue = object
// typeof notAssignedValue = undefined
// null === undefined -> false
// null == undefined -> true
// Both are falsy -> the same branch ran for both
// Correct way -> this is specifically null
// Correct way -> this is specifically undefined

// ---- ANSWER ----
// null and undefined are both falsy, but their types differ so === says they're not equal.
// null == undefined is true, null === undefined is false.
