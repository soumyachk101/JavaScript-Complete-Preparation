/* =============================================================
   08-Strings / 02-search-methods / Q10
   ============================================================= */

// ---- QUESTION ----
// How does startsWith() check the beginning of a string?

// ---- BEKKHA (Bangla) ----
// startsWith() shudhu shurur ongsho miliye boolean dey, index dey na.
// URL protocol ba prefix check korar jonno eta sob theke porishkar way.
// Trap: eta case-sensitive, tai "HTTPS://" dile false ashbe.
// indexOf(x) === 0 diyeo hoy, kintu startsWith() bojhate onek sohoj.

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

// ---- UTTOR (short answer) ----
// startsWith() prefix match-e true dey, ar eta case-sensitive.
