/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q01
   ============================================================= */

// ---- QUESTION ----
// What do the words "truthy" and "falsy" mean in JavaScript, and why can an
// `if` statement accept values that are not real booleans?

// ---- BEKKHA (Bangla) ----
// if (condition) likhle condition boolean na holeo cholé.
// JS nijei sei value-take boolean-e coercion kore ney.
// Coercion-er por je value true hoy take bole truthy.
// Coercion-er por je value false hoy take bole falsy.
// Tai number, string, array, object sob kichu if-er bhitore dewa jay.
// Mone rekho: truthy/falsy mane exactly true/false noy, "boolean-e converted" mane.

// ---- CODE ----
const userName = "Soumya";
const emptyName = "";

console.log("userName =", userName);
if (userName) {
  console.log("userName truthy -> block chollo");
}

console.log("emptyName =", JSON.stringify(emptyName));
if (emptyName) {
  console.log("Ei line kokhono chhapbe na");
} else {
  console.log("emptyName falsy -> else block chollo");
}

const itemCount = 3;
console.log("itemCount =", itemCount, "-> boolean hishebe", Boolean(itemCount));

const zeroCount = 0;
console.log("zeroCount =", zeroCount, "-> boolean hishebe", Boolean(zeroCount));

// ---- OUTPUT ----
// userName = Soumya
// userName truthy -> block chollo
// emptyName = ""
// emptyName falsy -> else block chollo
// itemCount = 3 -> boolean hishebe true
// zeroCount = 0 -> boolean hishebe false

// ---- UTTOR (short answer) ----
// Truthy = boolean-e convert korle true, falsy = convert korle false.
// if condition-e JS automatic coercion kore, tai non-boolean value-o cholé.
