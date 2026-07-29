/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q17
   ============================================================= */

// ---- QUESTION ----
// What does encodeURIComponent do to spaces, symbols, and non-ASCII characters?

// ---- EXPLANATION ----
// encodeURIComponent percent-escapes (%XX) unsafe characters, so the result
// can be safely placed as one piece of a URL.
// A space -> %20, & -> %26, = -> %3D, / -> %2F.
// Non-ASCII characters are first converted to UTF-8 bytes, and then each
// byte becomes %XX — so an accented letter turns into two escape groups.

// ---- CODE ----
const searchText = "hello world & more";
console.log("original ->", searchText);
console.log("encoded  ->", encodeURIComponent(searchText));

console.log("slash ->", encodeURIComponent("a/b"));
console.log("equals ->", encodeURIComponent("key=value"));
console.log("question ->", encodeURIComponent("what?"));

const accentedText = "caf\u00E9";
console.log("accented ->", accentedText, "-> encoded ->", encodeURIComponent(accentedText));

console.log("safe chars stay ->", encodeURIComponent("A-Z_a-z.0~9"));

// ---- OUTPUT ----
// original -> hello world & more
// encoded  -> hello%20world%20%26%20more
// slash -> a%2Fb
// equals -> key%3Dvalue
// question -> what%3F
// accented -> café -> encoded -> caf%C3%A9
// safe chars stay -> A-Z_a-z.0~9

// ---- ANSWER ----
// Unsafe characters become %XX, spaces become %20.
// Non-ASCII characters become UTF-8 bytes first, and then each byte is escaped.
