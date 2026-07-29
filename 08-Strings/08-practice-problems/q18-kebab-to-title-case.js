/* =============================================================
   08-Strings / 08-practice-problems / Q18
   ============================================================= */

// ---- QUESTION ----
// Write a function that converts a kebab-case string into Title Case, for
// example "my-first-blog-post" becomes "My First Blog Post".

// ---- EXPLANATION ----
// Split on the hyphen, capitalize the first letter of each word, then join with a space.
// The separator changes here (from "-" to " "), so split and join use different characters.
// Trap: leaving it as join("-") would not give Title Case, it would stay kebab-case.

// ---- CODE ----
function kebabToTitleCase(kebabCaseText) {
  const wordList = kebabCaseText.split("-");
  const titleWordList = wordList.map(function (currentWord) {
    if (currentWord === "") {
      return currentWord;
    }
    return currentWord[0].toUpperCase() + currentWord.slice(1).toLowerCase();
  });
  return titleWordList.join(" ");
}

console.log("Test 1:", kebabToTitleCase("my-first-blog-post"));
console.log("Test 2:", kebabToTitleCase("hello-world"));
console.log("Test 3:", kebabToTitleCase("JAVASCRIPT-string-METHODS"));
console.log("Test 4 (single word):", kebabToTitleCase("dashboard"));

// ---- OUTPUT ----
// Test 1: My First Blog Post
// Test 2: Hello World
// Test 3: Javascript String Methods
// Test 4 (single word): Dashboard

// ---- ANSWER ----
// split("-") -> capitalize each word -> join(" ").
