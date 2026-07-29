/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q01
   ============================================================= */

// ---- QUESTION ----
// Does === on two strings compare their content or their memory reference?

// ---- EXPLANATION ----
// Strings are primitives, so === compares content — even text built in two
// different places ends up equal. But creating an object with new String()
// makes it an object, and then === compares by reference -> false.
// Trap: using an object wrapper breaks equality, so never use it.

// ---- CODE ----
const firstName = "Soumya";
const rebuiltName = "Sou" + "mya";
console.log("firstName === rebuiltName ->", firstName === rebuiltName);

const spacedName = "Soumya ";
console.log("firstName === spacedName ->", firstName === spacedName);

const wrappedName = new String("Soumya");
console.log("typeof wrappedName ->", typeof wrappedName);
console.log("firstName === wrappedName ->", firstName === wrappedName);
console.log("firstName === wrappedName.valueOf() ->", firstName === wrappedName.valueOf());

// ---- OUTPUT ----
// firstName === rebuiltName -> true
// firstName === spacedName -> false
// typeof wrappedName -> object
// firstName === wrappedName -> false
// firstName === wrappedName.valueOf() -> true

// ---- ANSWER ----
// With string primitives, === compares content.
// new String() creates an object, so it compares by reference -> false.
