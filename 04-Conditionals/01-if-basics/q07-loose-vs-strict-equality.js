/* =============================================================
   04-Conditionals / 01-if-basics / Q07
   ============================================================= */

// ---- QUESTION ----
// Inside an `if` condition, what is the difference between == and ===
// when comparing the string "18" with the number 18?

// ---- EXPLANATION ----
// `==` (loose equality) coerces types first, then compares values.
// `===` (strict equality) compares both type and value, no coercion at all.
// `"18" == 18` -> true, because the string gets converted to a number.
// `"18" === 18` -> false, because a string and a number are different types.
// Rule: always use ===. If you need to convert types, do it yourself with Number().

// ---- CODE ----
const inputAge = "18";
const requiredAge = 18;

console.log("inputAge =", inputAge, "-> type:", typeof inputAge);
console.log("requiredAge =", requiredAge, "-> type:", typeof requiredAge);
console.log("inputAge == requiredAge ->", inputAge == requiredAge);
console.log("inputAge === requiredAge ->", inputAge === requiredAge);

if (inputAge == requiredAge) {
  console.log("Using == gives true, because coercion happened");
}

if (inputAge === requiredAge) {
  console.log("This line won't print, === compares type too");
}

if (Number(inputAge) === requiredAge) {
  console.log("Convert with Number() first, then === -> this is the safe way");
}

// ---- OUTPUT ----
// inputAge = 18 -> type: string
// requiredAge = 18 -> type: number
// inputAge == requiredAge -> true
// inputAge === requiredAge -> false
// Using == gives true, because coercion happened
// Convert with Number() first, then === -> this is the safe way

// ---- ANSWER ----
// == compares after coercion, === compares both type and value.
// Always write === in conditions, and convert types yourself when needed.
