/* =============================================================
   04-Conditionals / 01-if-basics / Q07
   ============================================================= */

// ---- QUESTION ----
// Inside an `if` condition, what is the difference between == and ===
// when comparing the string "18" with the number 18?

// ---- BEKKHA (Bangla) ----
// == (loose equality) age type coercion kore, tarpor value milay.
// === (strict equality) type ar value dutoi milay, kono coercion nei.
// "18" == 18 -> true, karon string-ta number-e convert hoye jay.
// "18" === 18 -> false, karon string ar number alada type.
// Rule: sob somoy === use koro. Type convert korar dorkar hole nije Number() koro.

// ---- CODE ----
const inputAge = "18";
const requiredAge = 18;

console.log("inputAge =", inputAge, "-> type:", typeof inputAge);
console.log("requiredAge =", requiredAge, "-> type:", typeof requiredAge);
console.log("inputAge == requiredAge ->", inputAge == requiredAge);
console.log("inputAge === requiredAge ->", inputAge === requiredAge);

if (inputAge == requiredAge) {
  console.log("== use korle true, karon coercion hoyeche");
}

if (inputAge === requiredAge) {
  console.log("Ei line chhapbe na, === type-o milay");
}

if (Number(inputAge) === requiredAge) {
  console.log("Age Number() kore tarpor === -> ei ta safe way");
}

// ---- OUTPUT ----
// inputAge = 18 -> type: string
// requiredAge = 18 -> type: number
// inputAge == requiredAge -> true
// inputAge === requiredAge -> false
// == use korle true, karon coercion hoyeche
// Age Number() kore tarpor === -> ei ta safe way

// ---- UTTOR (short answer) ----
// == coercion kore tulona kore, === type ar value dutoi milay.
// Condition-e sob somoy === lekho, dorkar hole nije type convert koro.
