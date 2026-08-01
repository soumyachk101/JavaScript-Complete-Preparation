/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q11
   ============================================================= */

// ---- QUESTION ----
// Instead of throwing, how do you write a helper that always returns a plain
// `{ ok, value, error }` object, so the caller never needs a try/catch?

// ---- EXPLANATION ----
// A "Result" wraps every outcome - success or failure - in the same shape of
// object: `{ ok: true, value }` on success, `{ ok: false, error }` on
// failure. The caller checks `.ok` with a plain if, exactly like checking any
// other boolean field.
// This trades exceptions (which unwind the call stack and must be caught) for
// data (which flows through normal return values) - useful when a caller
// wants to handle failure as part of its regular logic, not as an exceptional
// event.
// The trap: this only helps if EVERY caller actually checks `.ok` - a Result
// nobody checks just hides the failure inside an ignored return value.

// ---- CODE ----
function toResult(fn) {
  try {
    return { ok: true, value: fn(), error: null };
  } catch (error) {
    return { ok: false, value: null, error };
  }
}

function parsePositiveInteger(text) {
  const parsed = Number(text);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error(`'${text}' is not a positive integer`);
  }
  return parsed;
}

const goodResult = toResult(() => parsePositiveInteger("42"));
const badResult = toResult(() => parsePositiveInteger("abc"));

console.log("good result:", goodResult);
console.log("bad result :", badResult.ok, badResult.error.message);

if (goodResult.ok) {
  console.log("used value:", goodResult.value * 2);
}
if (!badResult.ok) {
  console.log("handled failure without a try/catch at the call site");
}

// ---- OUTPUT ----
// good result: { ok: true, value: 42, error: null }
// bad result : false 'abc' is not a positive integer
// used value: 84
// handled failure without a try/catch at the call site

// ---- ANSWER ----
// toResult(fn) turns a throw into a { ok, value, error } object so the caller
// can branch on .ok like any other value instead of needing try/catch.
