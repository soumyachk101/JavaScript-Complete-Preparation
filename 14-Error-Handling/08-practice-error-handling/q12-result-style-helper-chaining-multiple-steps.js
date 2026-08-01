/* =============================================================
   14-Error-Handling / 08-practice-error-handling / Q12
   ============================================================= */

// ---- QUESTION ----
// If several steps each return a Result, how do you chain them so the first
// failure stops the pipeline without any nested if statements?

// ---- EXPLANATION ----
// A small `andThen(result, nextStep)` helper checks `.ok` once: if the result
// already failed, it passes the failure straight through unchanged; if it
// succeeded, it runs the next step on `.value` and returns whatever Result
// that produces.
// Chaining calls to `andThen` reads top to bottom like a pipeline, and the
// moment any step fails, every step after it is skipped automatically -
// nobody has to write `if (result.ok) { if (next.ok) { ... } }`.
// The trap: `nextStep` itself must also return a Result (not throw or return
// a bare value), otherwise the chain's shape breaks partway through.

// ---- CODE ----
function ok(value) {
  return { ok: true, value, error: null };
}
function fail(error) {
  return { ok: false, value: null, error };
}

function andThen(result, nextStep) {
  if (!result.ok) return result;
  return nextStep(result.value);
}

function parseAmount(text) {
  const amount = Number(text);
  return Number.isFinite(amount) ? ok(amount) : fail(new Error(`'${text}' is not a number`));
}

function ensurePositive(amount) {
  return amount > 0 ? ok(amount) : fail(new Error(`${amount} is not positive`));
}

function applyDiscount(amount) {
  return ok(amount * 0.9);
}

function processAmount(text) {
  let result = parseAmount(text);
  result = andThen(result, ensurePositive);
  result = andThen(result, applyDiscount);
  return result;
}

function describeResult(result) {
  return result.ok ? { ok: true, value: result.value } : { ok: false, error: result.error.message };
}

console.log("valid input   :", describeResult(processAmount("100")));
console.log("negative input:", describeResult(processAmount("-5")));
console.log("bad number    :", describeResult(processAmount("abc")));

// ---- OUTPUT ----
// valid input   : { ok: true, value: 90 }
// negative input: { ok: false, error: '-5 is not positive' }
// bad number    : { ok: false, error: "'abc' is not a number" }

// ---- ANSWER ----
// andThen(result, nextStep) passes a failure through untouched and only runs
// the next step on success, so chained calls stop automatically at the first failure.
