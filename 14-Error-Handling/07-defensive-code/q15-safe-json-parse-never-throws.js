/* =============================================================
   14-Error-Handling / 07-defensive-code / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you write a JSON-parsing helper that a caller can use without ever
// needing its own try/catch?

// ---- EXPLANATION ----
// `JSON.parse` throws a SyntaxError on malformed text, which means every
// caller either needs a try/catch of its own or risks crashing.
// A `safeJsonParse(text, fallbackValue)` helper wraps that one risky line in
// its own try/catch and returns the fallback on failure, so callers get a
// plain function call with no exception ever leaving it.
// The trap: swallowing the parse error completely (no log at all) hides real
// data corruption - log the failure even while still returning the fallback.

// ---- CODE ----
function safeJsonParse(text, fallbackValue) {
  try {
    return JSON.parse(text);
  } catch (error) {
    console.log(`safeJsonParse: could not parse input, using fallback (${error.message})`);
    return fallbackValue;
  }
}

console.log("valid JSON  :", safeJsonParse('{"mode":"dark"}', {}));
console.log("invalid JSON:", safeJsonParse("{not valid json}", {}));
console.log("this line always runs - safeJsonParse never throws");

// ---- OUTPUT ----
// valid JSON  : { mode: 'dark' }
// safeJsonParse: could not parse input, using fallback (Expected property name or '}' in JSON at position 1 (line 1 column 2))
// invalid JSON: {}
// this line always runs - safeJsonParse never throws

// ---- ANSWER ----
// Wrap JSON.parse in its own try/catch inside a helper that logs and returns a
// fallback, so callers never need to handle a parse exception themselves.
