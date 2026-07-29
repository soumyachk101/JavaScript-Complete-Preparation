/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q16
   ============================================================= */

// ---- QUESTION ----
// How can an object be checked for emptiness using `Object.keys().length`, and
// what should the check look like when the object might be null?

// ---- BEKKHA (Bangla) ----
// Object-er kono .length property nei, tai array-r moto check kora jay na.
// Object.keys(obj) sob own enumerable key-r ekta array dey.
// Sei array-r length 0 hole object khali.
// obj null hole Object.keys(null) TypeError dey, tai age null check koro.
// Chhoto helper likhe fella shob theke porishkar upay.

// ---- CODE ----
const emptySettings = {};
const userSettings = { theme: "dark", fontSize: 16 };
const missingSettings = null;

console.log("Object.keys(emptySettings) =", Object.keys(emptySettings));
console.log("Object.keys(userSettings) =", Object.keys(userSettings));

function isEmptyObject(candidate) {
  return Boolean(candidate) && Object.keys(candidate).length === 0;
}

console.log("isEmptyObject(emptySettings) =", isEmptyObject(emptySettings));
console.log("isEmptyObject(userSettings) =", isEmptyObject(userSettings));
console.log("isEmptyObject(missingSettings) =", isEmptyObject(missingSettings));

try {
  console.log(Object.keys(missingSettings).length);
} catch (keysError) {
  console.log("null-e Object.keys dile crash ->", keysError.name);
}

if (Object.keys(userSettings).length > 0) {
  console.log("Thik way -> userSettings te ache:", Object.keys(userSettings).join(", "));
}

// ---- OUTPUT ----
// Object.keys(emptySettings) = []
// Object.keys(userSettings) = [ 'theme', 'fontSize' ]
// isEmptyObject(emptySettings) = true
// isEmptyObject(userSettings) = false
// isEmptyObject(missingSettings) = false
// null-e Object.keys dile crash -> TypeError
// Thik way -> userSettings te ache: theme, fontSize

// ---- UTTOR (short answer) ----
// Object khali ki na bujhte Object.keys(obj).length === 0 use koro.
// Age object-ta null/undefined na eta check koro, na hole TypeError.
