/* =============================================================
   02-DataTypes / 03-strings-and-booleans / Q02
   ============================================================= */

// ---- QUESTION ----
// Can you change one character inside an existing string?

// ---- EXPLANATION ----
// No. Strings are immutable: assigning to an index does nothing at all (and
// throws in strict mode). Every string method returns a NEW string instead of
// editing the old one.
// So if you call toUpperCase() and ignore the return value, nothing appears to
// happen - a very common beginner bug.

// ---- CODE ----
let greetingText = "hello";

greetingText[0] = "H";                 // silently ignored
console.log("after index assignment:", greetingText);

greetingText.toUpperCase();            // return value thrown away
console.log("after ignoring the return:", greetingText);

const upperCased = greetingText.toUpperCase();
console.log("using the return value:", upperCased);

const rebuilt = "H" + greetingText.slice(1);
console.log("rebuilt manually:", rebuilt);

// ---- OUTPUT ----
// after index assignment: hello
// after ignoring the return: hello
// using the return value: HELLO
// rebuilt manually: Hello

// ---- ANSWER ----
// No - strings are immutable, so methods return new strings and you must use
// the return value.
