/* =============================================================
   08-Strings / 03-extract-and-slice / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you extract the text sitting between two marker characters, such as
// the value inside brackets?

// ---- EXPLANATION ----
// You need two indexOf calls: for the opening marker and the closing marker.
// Slicing from the opening's index + 1 to the closing's index gives the
// inner text. Passing the closing marker's search a second argument (a
// start position) helps in nested cases.
// If either marker is missing, you'll get -1, so checking for that is important.

// ---- CODE ----
function getTextInsideBrackets(rawText) {
  const openPosition = rawText.indexOf("[");
  const closePosition = rawText.indexOf("]", openPosition + 1);
  if (openPosition === -1 || closePosition === -1) {
    return "";
  }
  return rawText.slice(openPosition + 1, closePosition);
}

console.log("log line ->", getTextInsideBrackets("2024-05-01 [ERROR] disk full"));
console.log("tag line ->", getTextInsideBrackets("price [1299] rupees"));
console.log("no bracket ->", JSON.stringify(getTextInsideBrackets("no marker here")));

// ---- OUTPUT ----
// log line -> ERROR
// tag line -> 1299
// no bracket -> ""

// ---- ANSWER ----
// Find both markers' indexes, then slice(open + 1, close).
