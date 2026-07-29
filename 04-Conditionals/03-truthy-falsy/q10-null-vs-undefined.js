/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q10
   ============================================================= */

// ---- QUESTION ----
// Both `null` and `undefined` are falsy, so why are they not equal with `===`,
// and when should each one be used?

// ---- BEKKHA (Bangla) ----
// null mane "icche kore khali rakha hoyeche" - developer set koreche.
// undefined mane "kono value dewa-i hoyni" - JS nijer theke diyeche.
// Dujon-i falsy, tai if (value) dujon-eir jonno-i else-e jabe.
// Kintu null === undefined -> false, karon type alada (object vs undefined).
// null == undefined -> true, karon loose equality type coercion kore.
// Type check korte typeof ba === use koro, sudhu truthiness noy.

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
  console.log("Dujon-i falsy -> dujon-eir jonno same branch chollo");
}

if (missingValue === null) {
  console.log("Thik way -> eta specifically null");
}
if (notAssignedValue === undefined) {
  console.log("Thik way -> eta specifically undefined");
}

// ---- OUTPUT ----
// missingValue = null -> Boolean = false
// notAssignedValue = undefined -> Boolean = false
// typeof missingValue = object
// typeof notAssignedValue = undefined
// null === undefined -> false
// null == undefined -> true
// Dujon-i falsy -> dujon-eir jonno same branch chollo
// Thik way -> eta specifically null
// Thik way -> eta specifically undefined

// ---- UTTOR (short answer) ----
// null ar undefined dujon-i falsy, kintu type alada tai === diye soman noy.
// null == undefined true, null === undefined false.
