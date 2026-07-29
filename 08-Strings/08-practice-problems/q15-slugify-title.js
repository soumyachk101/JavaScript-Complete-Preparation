/* =============================================================
   08-Strings / 08-practice-problems / Q15
   ============================================================= */

// ---- QUESTION ----
// Write a function that turns a blog title into a URL slug: lowercase,
// punctuation removed, and spaces replaced by single hyphens.

// ---- BEKKHA (Bangla) ----
// Char-ta step: lowercase koro, dui pashe trim koro, punctuation sarao
// regex diye, tarpor space-gulo hyphen banao.
// Order matter kore - punctuation age sariye nile "hello, world" theke
// "hello--world" hoy na.
// Trap: replace() default-e shudhu prothom match bodlay, tai /g flag
// obosshoi lagbe.

// ---- CODE ----
function slugifyTitle(inputTitle) {
  const lowerTitle = inputTitle.toLowerCase().trim();
  const withoutPunctuation = lowerTitle.replace(/[^a-z0-9\s-]/g, "");
  const withHyphens = withoutPunctuation.replace(/\s+/g, "-");
  return withHyphens;
}

console.log("Test 1:", slugifyTitle("Hello World"));
console.log("Test 2:", slugifyTitle("  Learn JavaScript: The Fun Way!  "));
console.log("Test 3:", slugifyTitle("10 Tips & Tricks for ES6"));

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// lowercase -> trim -> punctuation baad -> space theke hyphen. Sob replace-e
// /g flag lagbe.
