/* =============================================================
   08-Strings / 02-search-methods / Q10
   ============================================================= */

// ---- QUESTION ----
// How does startsWith() check the beginning of a string?

// ---- EXPLANATION ----
// startsWith() only compares the beginning portion and returns a boolean, not an index.
// It's the cleanest way to check a URL protocol or a prefix.
// The trap: it's case-sensitive, so passing "HTTPS://" gives false.
// indexOf(x) === 0 also works, but startsWith() communicates the intent
// far more clearly.

// ---- CODE ----
const pageUrl = "https://example.com/docs";

console.log("url ->", pageUrl);
console.log("starts with https:// ->", pageUrl.startsWith("https://"));
console.log("starts with http:// ->", pageUrl.startsWith("http://"));
console.log("starts with HTTPS:// ->", pageUrl.startsWith("HTTPS://"));
console.log("old style check ->", pageUrl.indexOf("https://") === 0);

// ---- OUTPUT ----
// url -> https://example.com/docs
// starts with https:// -> true
// starts with http:// -> false
// starts with HTTPS:// -> false
// old style check -> true

// ---- ANSWER ----
// startsWith() gives true for a matching prefix, and it's case-sensitive.
