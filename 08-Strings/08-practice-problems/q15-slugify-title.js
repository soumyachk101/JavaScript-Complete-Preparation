/* =============================================================
   08-Strings / 08-practice-problems / Q15
   ============================================================= */

// ---- QUESTION ----
// Write a function that turns a blog title into a URL slug: lowercase,
// punctuation removed, and spaces replaced by single hyphens.

// ---- EXPLANATION ----
// Four steps: lowercase it, trim both ends, remove punctuation with a
// regex, then turn the spaces into hyphens.
// Order matters — if punctuation isn't removed first, "hello, world"
// wouldn't become "hello-world" correctly.
// Trap: replace() by default only replaces the first match, so the /g
// flag is essential.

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
// Test 1: hello-world
// Test 2: learn-javascript-the-fun-way
// Test 3: 10-tips-tricks-for-es6

// ---- ANSWER ----
// lowercase -> trim -> remove punctuation -> spaces to hyphens. Every replace needs the /g flag.
