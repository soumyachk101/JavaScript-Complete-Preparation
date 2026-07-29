/* =============================================================
   08-Strings / 01-string-basics / Q12
   ============================================================= */

// ---- QUESTION ----
// What goes wrong when you create a string with new String("hi") instead of just "hi"?

// ---- EXPLANATION ----
// new String() doesn't give you a primitive, it gives you an object, so
// typeof reports "object". Comparing it to a primitive with === gives
// false, because the types are different. Comparing with == gives true,
// because coercion happens and the values are compared. The trap is that
// objects are always truthy, so even new String("") is true in an if
// statement. That's why you should never use new String() in practical code.

// ---- CODE ----
const primitiveText = "hi";
const objectText = new String("hi");

console.log("typeof primitiveText ->", typeof primitiveText);
console.log("typeof objectText ->", typeof objectText);
console.log("=== compare ->", primitiveText === objectText);
console.log("== compare ->", primitiveText == objectText);
console.log("valueOf() ->", objectText.valueOf());

const emptyObjectText = new String("");
console.log("new String('') truthy? ->", Boolean(emptyObjectText));
console.log("plain '' truthy? ->", Boolean(""));

// ---- OUTPUT ----
// typeof primitiveText -> string
// typeof objectText -> object
// === compare -> false
// == compare -> true
// valueOf() -> hi
// new String('') truthy? -> true
// plain '' truthy? -> false

// ---- ANSWER ----
// new String() creates an object; typeof is "object" and === fails — avoid using it.
