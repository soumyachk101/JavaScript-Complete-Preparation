/* =============================================================
   04-Conditionals / 01-if-basics / Q03
   ============================================================= */

// ---- QUESTION ----
// Does the condition inside an `if` have to be a real boolean value?
// What happens when you pass a string or a number instead?

// ---- BEKKHA (Bangla) ----
// Na, condition boolean hoyai lagbe na. JS nijei value-take boolean-e
// convert kore ney - eke bole coercion.
// Je value convert hoye true hoy take bole truthy, false hole falsy.
// Falsy list choto: false, 0, -0, "", null, undefined, NaN, 0n. Baki sob truthy.
// Boolean(value) diye nijer chokhe dekhe nite paro kon ta ki.

// ---- CODE ----
const userName = "Soumya";
const emptyName = "";
const itemCount = 0;
const stockCount = 7;

console.log("Boolean(userName) =", Boolean(userName));
console.log("Boolean(emptyName) =", Boolean(emptyName));
console.log("Boolean(itemCount) =", Boolean(itemCount));
console.log("Boolean(stockCount) =", Boolean(stockCount));

if (userName) {
  console.log("userName truthy -> block chollo");
}

if (emptyName) {
  console.log("Ei line chhapbe na, empty string falsy");
}

if (itemCount) {
  console.log("Ei line-o chhapbe na, 0 falsy");
}

if (stockCount) {
  console.log("stockCount truthy -> stock ache");
}

// ---- OUTPUT ----
// Boolean(userName) = true
// Boolean(emptyName) = false
// Boolean(itemCount) = false
// Boolean(stockCount) = true
// userName truthy -> block chollo
// stockCount truthy -> stock ache

// ---- UTTOR (short answer) ----
// Condition boolean na hoyeo cholé, JS coercion kore truthy/falsy dekhe.
// "" ar 0 falsy, tai oder if block cholé na.
