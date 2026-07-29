/* =============================================================
   06-Functions / 08-practice-problems / Q20
   ============================================================= */

// ---- QUESTION ----
// What does `typeof` report for a function declared later versus a `const`
// declared later, and can a named IIFE be called by its own name from outside?

// ---- EXPLANATION ----
// A function declaration is fully hoisted, so `typeof` early on gives "function".
// `const`/`let` are hoisted but stay in the TDZ -- reading with `typeof` still
// throws a ReferenceError (though for var, it would give "undefined").
// A named IIFE's name is only visible INSIDE itself, that name isn't declared
// in the outer scope -> calling it from outside gives "is not defined".
// Common bug: always assuming `typeof` is safe -- it's not safe for const/let.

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

// ---- ANSWER ----
// A function declaration is ready ahead of time, const is in the TDZ -- even typeof throws.
// A named IIFE's name doesn't exist in the outer scope.
