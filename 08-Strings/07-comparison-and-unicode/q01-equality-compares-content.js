/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q01
   ============================================================= */

// ---- QUESTION ----
// Does === on two strings compare their content or their memory reference?

// ---- BEKKHA (Bangla) ----
// String primitive, tai === content compare kore - dui alada jaygay banano
// same text-o equal hoy. Kintu new String() diye object banale seta object
// hoye jay, ar === tokhon reference compare kore -> false.
// Trap: object wrapper use korle equality bhenge jay, tai never use korbe.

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

// ---- UTTOR (short answer) ----
// String primitive-e === content compare kore.
// new String() object banay, tai reference compare hoy -> false.
