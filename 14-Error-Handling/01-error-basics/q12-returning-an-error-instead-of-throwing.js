/* =============================================================
   14-Error-Handling / 01-error-basics / Q12
   ============================================================= */

// ---- QUESTION ----
// What changes if a function returns an error rather than throwing it?

// ---- EXPLANATION ----
// Returning an error makes the failure part of the normal return value, so the
// caller must inspect it instead of wrapping the call in try/catch. It suits
// expected failures such as bad user input, where a crash would be overkill.
// The cost is that a caller who forgets to check carries on with an Error
// object where a number was expected. The trap is exactly that silent
// continuation.

// ---- CODE ----
function parseAge(rawValue) {
  const parsedAge = Number(rawValue);
  if (!Number.isInteger(parsedAge)) {
    return new TypeError(`age must be a whole number, received "${rawValue}"`);
  }
  return parsedAge;
}

const goodResult = parseAge("34");
const badResult = parseAge("thirty");

console.log("good result is an Error?", goodResult instanceof Error);
console.log("good value:", goodResult);
console.log("bad result is an Error?", badResult instanceof Error);
console.log("bad message:", badResult.message);

const checkedAge = badResult instanceof Error ? 0 : badResult;
console.log("caller checked, safe age:", checkedAge);

const uncheckedAge = badResult + 1;
console.log("caller forgot to check:", typeof uncheckedAge);

// ---- OUTPUT ----
// good result is an Error? false
// good value: 34
// bad result is an Error? true
// bad message: age must be a whole number, received "thirty"
// caller checked, safe age: 0
// caller forgot to check: string

// ---- ANSWER ----
// Returning an error turns failure into a value the caller must inspect; skip
// the check and the error silently flows on as data.
