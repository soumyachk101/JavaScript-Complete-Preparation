/* =============================================================
   06-Functions / 01-function-basics / Q09
   ============================================================= */

// ---- QUESTION ----
// In a named function expression, where can the inner name be used?

// ---- BEKKHA (Bangla) ----
// Named function expression mane `const outer = function innerName() {}`.
// Ei `innerName` shudhu function-er nijer bhitore dekha jay - baire noy.
// Bhitore theke recursion kora jay, ar stack trace-e bhalo naam ashe.
// Bug: keu baire theke `innerName()` call korte gele ReferenceError khay.

// ---- CODE ----
const calculateFactorial = function factorialHelper(currentNumber) {
  if (currentNumber <= 1) {
    return 1;
  }
  return currentNumber * factorialHelper(currentNumber - 1);
};

console.log("factorial 5 ->", calculateFactorial(5));
console.log("function-er naam ->", calculateFactorial.name);

try {
  factorialHelper(3);
} catch (caughtError) {
  console.log("baire theke call ->", caughtError.message);
}

// ---- OUTPUT ----
// factorial 5 -> 120
// function-er naam -> factorialHelper
// baire theke call -> factorialHelper is not defined

// ---- UTTOR (short answer) ----
// Inner naam shudhu function-er nijer scope-e bache, baire theke access nei.
