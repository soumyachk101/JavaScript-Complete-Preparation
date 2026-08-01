/* =============================================================
   14-Error-Handling / 04-built-in-error-types / Q10
   ============================================================= */

// ---- QUESTION ----
// Which error type does JSON.parse throw on malformed input, and how should you
// guard a parse you do not control?

// ---- EXPLANATION ----
// JSON.parse reads text, so a broken document is a SyntaxError - the same type
// the engine uses for source code it cannot parse.
// JSON is stricter than JavaScript object literals: keys need double quotes,
// single-quoted strings are invalid and a trailing comma is a hard error.
// Never parse data from a file, a network call or localStorage without a
// try/catch, and return a fallback value instead of letting the app die.

// ---- CODE ----
const validJson = '{"name":"Ada","active":true}';
console.log("valid parse:", JSON.parse(validJson).name);

const malformedJson = "{ name: 'Ada' }";

try {
  JSON.parse(malformedJson);
} catch (error) {
  console.log("name       :", error.name);
  console.log("constructor:", error.constructor.name);
  console.log("message    :", error.message);
}

function parseJsonOrDefault(text, fallbackValue) {
  try {
    return JSON.parse(text);
  } catch (error) {
    console.log("falling back because of:", error.name);
    return fallbackValue;
  }
}

console.log("guarded result:", parseJsonOrDefault('{"a":1,}', { a: 0 }));

// ---- OUTPUT ----
// valid parse: Ada
// name       : SyntaxError
// constructor: SyntaxError
// message    : Expected property name or '}' in JSON at position 2 (line 1 column 3)
// falling back because of: SyntaxError
// guarded result: { a: 0 }

// ---- ANSWER ----
// Malformed JSON throws a SyntaxError, so always wrap JSON.parse of untrusted
// text in a try/catch that returns a sensible fallback.
