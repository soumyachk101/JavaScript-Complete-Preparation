/* =============================================================
   14-Error-Handling / 04-built-in-error-types / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you check inside a catch block which built-in error type you actually
// caught?

// ---- EXPLANATION ----
// A catch block receives whatever was thrown, and that can be any of the error
// types - or even a value that is not an error at all.
// instanceof asks whether the constructor's prototype is on the value's
// prototype chain, so `caught instanceof TypeError` answers the question.
// Order matters in an if/else chain: test the specific types first, because
// every built-in also passes `instanceof Error`.
// Always keep a final else, since throw can be given a string or a number.

// ---- CODE ----
function describeThrownValue(riskyOperation) {
  try {
    riskyOperation();
    return "no error";
  } catch (caught) {
    if (caught instanceof TypeError) return "a TypeError";
    if (caught instanceof RangeError) return "a RangeError";
    if (caught instanceof Error) return `some other Error: ${caught.name}`;
    return `not an Error at all: ${typeof caught}`;
  }
}

console.log(describeThrownValue(() => null.missingProperty));
console.log(describeThrownValue(() => new Array(-1)));
console.log(describeThrownValue(() => decodeURIComponent("%zz")));
console.log(describeThrownValue(() => {
  throw "plain string thrown";
}));
console.log(describeThrownValue(() => "nothing goes wrong"));

// ---- OUTPUT ----
// a TypeError
// a RangeError
// some other Error: URIError
// not an Error at all: string
// no error

// ---- ANSWER ----
// instanceof identifies the caught error type; check the specific types before
// Error, and keep a final branch for values that are not errors.
