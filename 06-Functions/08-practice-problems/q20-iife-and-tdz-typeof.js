/* =============================================================
   06-Functions / 08-practice-problems / Q20
   ============================================================= */

// ---- QUESTION ----
// What does `typeof` report for a function declared later versus a `const`
// declared later, and can a named IIFE be called by its own name from outside?

// ---- BEKKHA (Bangla) ----
// Function declaration puro hoist hoy, tai age `typeof` dile "function" pao.
// `const`/`let` hoist hoy kintu TDZ e thake -- `typeof` porleo ReferenceError
// throw kore (var er khetre kintu "undefined" ashto).
// Named IIFE er name sudhu tar NIJER bhitore visible thake, bairer scope e oi
// name declare hoy na -> baire call korle "is not defined".
// Common bug: `typeof` ke sob somoy safe vaba -- const/let er khetre safe noy.

// ---- CODE ----
console.log("typeof laterDeclaredFunction ->", typeof laterDeclaredFunction);

try {
  console.log("typeof laterConstValue ->", typeof laterConstValue);
} catch (error) {
  console.log("caught for const:", error.message);
}

const iifeResult = (function () {
  const secretValue = 42;
  return secretValue * 2;
})();
console.log("iifeResult ->", iifeResult);

const namedIifeResult = (function calculateTotal() {
  return "done";
})();
console.log("namedIifeResult ->", namedIifeResult);

try {
  calculateTotal();
} catch (error) {
  console.log("caught for named IIFE:", error.message);
}

function laterDeclaredFunction() {
  return "declared at the bottom";
}
const laterConstValue = 10;

console.log("bottom function works ->", laterDeclaredFunction());

// ---- OUTPUT ----
// typeof laterDeclaredFunction -> function
// caught for const: Cannot access 'laterConstValue' before initialization
// iifeResult -> 84
// namedIifeResult -> done
// caught for named IIFE: calculateTotal is not defined
// bottom function works -> declared at the bottom

// ---- UTTOR (short answer) ----
// Function declaration age theke ready, const TDZ e -- typeof porleo throw kore.
// Named IIFE er name bairer scope e thake na.
