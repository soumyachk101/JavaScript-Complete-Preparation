/* =============================================================
   08-Strings / 01-string-basics / Q19
   ============================================================= */

// ---- QUESTION ----
// How do == and === behave differently when comparing strings with other values?

// ---- EXPLANATION ----
// === checks the type first; if the types differ, it's immediately false.
// == converts types first and then compares, so "5" == 5 gives true.
// When comparing two strings, both give the same result, because the type
// is already the same.
// The trap is that "0" == false also gives true, which creates logic bugs.
// So by default you should always use ===.

// ---- CODE ----
const textFive = "5";
const numberFive = 5;

console.log('"5" == 5 ->', textFive == numberFive);
console.log('"5" === 5 ->', textFive === numberFive);
console.log('"abc" == "abc" ->', "abc" == "abc");
console.log('"abc" === "abc" ->', "abc" === "abc");
console.log('"0" == false ->', "0" == false);
console.log('"0" === false ->', "0" === false);
console.log('" " == 0 ->', " " == 0);
console.log('"Abc" === "abc" ->', "Abc" === "abc");

// ---- OUTPUT ----
// "5" == 5 -> true
// "5" === 5 -> false
// "abc" == "abc" -> true
// "abc" === "abc" -> true
// "0" == false -> true
// "0" === false -> false
// " " == 0 -> true
// "Abc" === "abc" -> false

// ---- ANSWER ----
// == converts and compares, === checks type too; always prefer ===.
