/* =============================================================
   08-Strings / 08-practice-problems / Q18
   ============================================================= */

// ---- QUESTION ----
// Write a function that converts a kebab-case string into Title Case, for
// example "my-first-blog-post" becomes "My First Blog Post".

// ---- BEKKHA (Bangla) ----
// Hyphen diye split koro, protita word-er prothom letter capital koro,
// tarpor space diye join koro.
// Ekhane separator bodlacche ("-" theke " "), tai split ar join-e alada
// character debe.
// Trap: join("-") diye rekhe dile Title Case hobe na, kebab-i theke jabe.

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
// placeholder

// ---- UTTOR (short answer) ----
// split("-") -> protita word capitalize -> join(" ").
