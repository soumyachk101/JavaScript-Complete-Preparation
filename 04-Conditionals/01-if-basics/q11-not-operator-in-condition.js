/* =============================================================
   04-Conditionals / 01-if-basics / Q11
   ============================================================= */

// ---- QUESTION ----
// How does the NOT operator `!` work inside an `if` condition, and what
// does the double NOT `!!` do to a value?

// ---- BEKKHA (Bangla) ----
// ! operator boolean ulte dey: true hoy false, false hoy true.
// Non-boolean value-eo cholé - age truthy/falsy dekhe, tarpor ulte dey.
// !isLoggedIn mane "jodi login kora na thake" - eta khub common guard.
// !! (double NOT) sudhu value-take boolean-e convert kore, Boolean() er moto.
// Beginner trap: !userAge > 5 ar !(userAge > 5) ek jinis noy, brace-e khyal rakho.

// ---- CODE ----
const isLoggedIn = false;
const userName = "";
const stockCount = 5;

console.log("!isLoggedIn ->", !isLoggedIn);

if (!isLoggedIn) {
  console.log("User logged in noy -> login page dekhao");
}

if (!userName) {
  console.log("userName empty -> naam chao");
}

console.log("!stockCount ->", !stockCount);
console.log("!!stockCount ->", !!stockCount);

if (!!stockCount) {
  console.log("Double NOT value-take boolean-e convert kore");
}

if (!(stockCount > 10)) {
  console.log("Bracket diye pura comparison-take NOT kora holo");
}

// ---- OUTPUT ----
// !isLoggedIn -> true
// User logged in noy -> login page dekhao
// userName empty -> naam chao
// !stockCount -> false
// !!stockCount -> true
// Double NOT value-take boolean-e convert kore
// Bracket diye pura comparison-take NOT kora holo

// ---- UTTOR (short answer) ----
// ! condition-ke ulte dey, ar non-boolean value-o age truthy/falsy hoye ney.
// !! sudhu boolean-e convert kore, Boolean() er shortcut.
