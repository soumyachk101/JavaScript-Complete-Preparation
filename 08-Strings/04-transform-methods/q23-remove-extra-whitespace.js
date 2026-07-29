/* =============================================================
   08-Strings / 04-transform-methods / Q23
   ============================================================= */

// ---- QUESTION ----
// How do you collapse runs of spaces, tabs and newlines inside a sentence
// down to one single space each?

// ---- EXPLANATION ----
// trim() alone only cleans the two ends, so the messy gaps in the middle
// survive untouched.
// replace(/\s+/g, " ") collapses every RUN of whitespace into one space, and
// the trailing trim() removes what is left at the edges.
// \s covers spaces, tabs and newlines, and the + is what makes it eat a
// whole run instead of one character at a time.
// Trap: dropping the /g flag collapses only the first run in the string.

// ---- CODE ----
const messyParagraph = "   The   quick \t brown\n\nfox   jumps.   ";

function collapseWhitespace(inputText) {
  return inputText.replace(/\s+/g, " ").trim();
}

console.log("raw length     ->", messyParagraph.length);
console.log("trim only      ->", JSON.stringify(messyParagraph.trim()));
console.log("collapsed      ->", JSON.stringify(collapseWhitespace(messyParagraph)));
console.log("collapsed len  ->", collapseWhitespace(messyParagraph).length);
console.log("without g flag ->", JSON.stringify(messyParagraph.replace(/\s+/, " ").trim()));

// ---- OUTPUT ----
// raw length     -> 39
// trim only      -> "The   quick \t brown\n\nfox   jumps."
// collapsed      -> "The quick brown fox jumps."
// collapsed len  -> 26
// without g flag -> "The   quick \t brown\n\nfox   jumps."

// ---- ANSWER ----
// replace(/\s+/g, " ").trim() collapses every whitespace run to one space
// and cleans both ends; the /g flag is what makes it apply everywhere.
