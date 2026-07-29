/* =============================================================
   08-Strings / 04-transform-methods / Q21
   ============================================================= */

// ---- QUESTION ----
// Do toUpperCase(), replace() and trim() modify the string they are called
// on, or do they return a new one?

// ---- EXPLANATION ----
// Strings in JavaScript are IMMUTABLE — no method can change an existing
// string value, so every transform hands back a brand new string.
// That means the return value must be stored or used, otherwise the work is
// simply thrown away.
// Trap: writing message.toUpperCase(); on its own line looks like it did
// something, but the variable is completely unchanged on the next line.

// ---- CODE ----
const originalMessage = "  hello world  ";

originalMessage.toUpperCase();
originalMessage.replace("world", "there");
originalMessage.trim();

console.log("after three calls ->", JSON.stringify(originalMessage));

const upperMessage = originalMessage.toUpperCase();
const swappedMessage = originalMessage.replace("world", "there");
const trimmedMessage = originalMessage.trim();

console.log("stored upper   ->", JSON.stringify(upperMessage));
console.log("stored swapped ->", JSON.stringify(swappedMessage));
console.log("stored trimmed ->", JSON.stringify(trimmedMessage));
console.log("original intact->", JSON.stringify(originalMessage));

// ---- OUTPUT ----
// after three calls -> "  hello world  "
// stored upper   -> "  HELLO WORLD  "
// stored swapped -> "  hello there  "
// stored trimmed -> "hello world"
// original intact-> "  hello world  "

// ---- ANSWER ----
// Strings are immutable, so these methods return new strings and the
// original never changes; always store the returned value.
