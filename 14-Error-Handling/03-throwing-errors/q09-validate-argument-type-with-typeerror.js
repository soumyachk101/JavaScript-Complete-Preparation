/* =============================================================
   14-Error-Handling / 03-throwing-errors / Q09
   ============================================================= */

// ---- QUESTION ----
// The argument was passed, but it is the wrong type - how do you validate
// that, and which built-in error class fits best?

// ---- EXPLANATION ----
// Presence and type are two different checks: an argument can exist and still
// be the wrong kind of value (a string where a number was expected).
// `typeof` (or `Array.isArray` for arrays) tells you what you actually got, and
// a `TypeError` is the built-in error class meant exactly for this situation -
// it is still an Error, but its name documents the problem more precisely.
// The trap: reporting both what was expected AND what was actually received
// makes the message far more useful for debugging than "invalid argument".

// ---- CODE ----
function repeatText(text, times) {
  if (typeof text !== "string") {
    throw new TypeError(`repeatText: 'text' must be a string, got ${typeof text}`);
  }
  if (typeof times !== "number") {
    throw new TypeError(`repeatText: 'times' must be a number, got ${typeof times}`);
  }
  return text.repeat(times);
}

console.log(repeatText("ha", 3));

try {
  repeatText(42, 3);
} catch (error) {
  console.log("caught name:", error.name);
  console.log("caught message:", error.message);
  console.log("is a TypeError?", error instanceof TypeError);
  console.log("is also an Error?", error instanceof Error);
}

// ---- OUTPUT ----
// hahaha
// caught name: TypeError
// caught message: repeatText: 'text' must be a string, got number
// is a TypeError? true
// is also an Error? true

// ---- ANSWER ----
// Check the actual type with typeof/Array.isArray and throw a TypeError whose
// message names both the expected type and the type that was actually given.
