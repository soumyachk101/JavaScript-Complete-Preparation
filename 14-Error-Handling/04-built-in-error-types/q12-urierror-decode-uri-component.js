/* =============================================================
   14-Error-Handling / 04-built-in-error-types / Q12
   ============================================================= */

// ---- QUESTION ----
// When does decodeURIComponent throw a URIError, and how do you decode a query
// value safely?

// ---- EXPLANATION ----
// Percent encoding uses a % followed by exactly two hex digits. A lone % or a
// truncated sequence is not decodable, and the engine throws a URIError.
// URIError is the rarest built-in - only the four URI functions produce it:
// encodeURI, decodeURI, encodeURIComponent and decodeURIComponent.
// User-typed URLs and hand-edited query strings hit this all the time, so wrap
// the decode and fall back to the raw text when it fails.

// ---- CODE ----
console.log("normal decode:", decodeURIComponent("hello%20world"));

try {
  decodeURIComponent("%");
} catch (error) {
  console.log("name       :", error.name);
  console.log("constructor:", error.constructor.name);
  console.log("message    :", error.message);
}

function decodeOrKeepRaw(rawValue) {
  try {
    return decodeURIComponent(rawValue);
  } catch (error) {
    return `${rawValue} (kept raw after ${error.name})`;
  }
}

console.log("safe good input:", decodeOrKeepRaw("a%2Bb"));
console.log("safe bad input :", decodeOrKeepRaw("100%"));

// ---- OUTPUT ----
// normal decode: hello world
// name       : URIError
// constructor: URIError
// message    : URI malformed
// safe good input: a+b
// safe bad input : 100% (kept raw after URIError)

// ---- ANSWER ----
// Broken percent escapes make the URI functions throw a URIError, so decode
// user-supplied text inside a try/catch and keep the raw string as a fallback.
