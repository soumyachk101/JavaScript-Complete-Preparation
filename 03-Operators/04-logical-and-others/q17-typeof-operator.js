/* =============================================================
   03-Operators / 04-logical-and-others / Q17
   ============================================================= */

// ---- QUESTION ----
// What does typeof return for each kind of value, and where does it surprise you?

// ---- EXPLANATION ----
// typeof is a unary operator that returns a STRING naming the operand's type -
// it never throws, even on a variable that was never declared.
// It has three well-known quirks: typeof null is "object" (a decades-old bug
// kept for compatibility), typeof for a function is "function" even though
// functions are really objects, and typeof NaN is "number" since NaN is still
// numerically typed.
// typeof is the standard way to guard against calling something that might not
// be a function, and to check for undefined without throwing a ReferenceError.

// ---- CODE ----
console.log("typeof 42        :", typeof 42);
console.log("typeof 'hi'      :", typeof "hi");
console.log("typeof true      :", typeof true);
console.log("typeof undefined :", typeof undefined);
console.log("typeof Symbol()  :", typeof Symbol());
console.log("typeof 10n       :", typeof 10n);

console.log("typeof null      :", typeof null, " (the historic bug)");
console.log("typeof {}        :", typeof {});
console.log("typeof []        :", typeof []);
console.log("typeof function(){} :", typeof function () {});
console.log("typeof NaN       :", typeof NaN);

// Safe even on a name that was never declared - no ReferenceError.
console.log("typeof neverDeclaredVariable:", typeof neverDeclaredVariable);

// Practical guard before calling something.
function callIfFunction(maybeFunction) {
  return typeof maybeFunction === "function" ? maybeFunction() : "not callable";
}
console.log(callIfFunction(() => "called"));
console.log(callIfFunction("not a function"));

// ---- OUTPUT ----
// typeof 42        : number
// typeof 'hi'      : string
// typeof true      : boolean
// typeof undefined : undefined
// typeof Symbol()  : symbol
// typeof 10n       : bigint
// typeof null      : object  (the historic bug)
// typeof {}        : object
// typeof []        : object
// typeof function(){} : function
// typeof NaN       : number
// typeof neverDeclaredVariable: undefined
// called
// not callable

// ---- ANSWER ----
// typeof returns a type name as a string and never throws; remember its two
// quirks, typeof null === "object" and typeof someFunction === "function".
