/* =============================================================
   08-Strings / 01-string-basics / Q12
   ============================================================= */

// ---- QUESTION ----
// What goes wrong when you create a string with new String("hi") instead of just "hi"?

// ---- BEKKHA (Bangla) ----
// new String() primitive dey na, dey ekta object, tai typeof ashe "object".
// === diye primitive-er sathe milale false ashe, karon type-i alada.
// == diye milale true ashe, karon coercion hoye value compare hoy.
// Trap holo: object always truthy, tai new String("") o if-e true dey.
// Tai practical code-e new String() kokhono use korte nei.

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

// ---- UTTOR (short answer) ----
// new String() object banay, typeof "object" ar === fail kore; use korio na.
