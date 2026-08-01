/* =============================================================
   14-Error-Handling / 04-built-in-error-types / Q17
   ============================================================= */

// ---- QUESTION ----
// Is `value instanceof Error` true for every built-in error type, and what does
// that mean for the order of your checks?

// ---- EXPLANATION ----
// Every built-in error constructor has Error.prototype on its prototype chain,
// so every instance passes `instanceof Error`.
// That makes Error the perfect catch-all test, but a useless first test: if you
// check it before the specific types, every branch after it is dead code.
// AggregateError joins the family in the same way and adds an .errors array.
// Walking the list makes the shared parent obvious in one glance.

// ---- CODE ----
const errorSamples = [
  new Error("plain"),
  new EvalError("legacy"),
  new RangeError("out of range"),
  new ReferenceError("missing name"),
  new SyntaxError("bad source"),
  new TypeError("wrong type"),
  new URIError("bad escape"),
  new AggregateError([], "several at once"),
];

for (const sample of errorSamples) {
  const label = sample.name.padEnd(15);
  console.log(label, "instanceof Error:", sample instanceof Error);
}

const specificMatches = errorSamples.filter((sample) => sample instanceof TypeError);
console.log("how many are TypeErrors:", specificMatches.length);
console.log("all inherit from Error :", errorSamples.every((sample) => sample instanceof Error));

// ---- OUTPUT ----
// Error           instanceof Error: true
// EvalError       instanceof Error: true
// RangeError      instanceof Error: true
// ReferenceError  instanceof Error: true
// SyntaxError     instanceof Error: true
// TypeError       instanceof Error: true
// URIError        instanceof Error: true
// AggregateError  instanceof Error: true
// how many are TypeErrors: 1
// all inherit from Error : true

// ---- ANSWER ----
// Every built-in error passes `instanceof Error`, so it belongs at the end of a
// check chain as the catch-all, never at the front.
