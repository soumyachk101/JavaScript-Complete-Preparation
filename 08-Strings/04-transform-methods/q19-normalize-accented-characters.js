/* =============================================================
   08-Strings / 04-transform-methods / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you turn accented letters into plain ASCII, so that "cafe" written
// with an accent still matches a search for "cafe"?

// ---- EXPLANATION ----
// normalize("NFD") splits an accented letter into a base letter plus a
// separate combining mark character, which makes the string one unit longer.
// A regex over the combining-marks range then deletes just those marks and
// leaves clean ASCII behind.
// Trap: without normalize() the accented letter is a SINGLE character, so
// there is no mark to strip and the replace does nothing at all.

// ---- CODE ----
function toPlainAscii(inputText) {
  return inputText.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

const accentedWord = "café";
const accentedResume = "résumé";

console.log("composed length ->", accentedWord.length);
console.log("nfd length      ->", accentedWord.normalize("NFD").length);
console.log("stripped word   ->", toPlainAscii(accentedWord));
console.log("stripped resume ->", toPlainAscii(accentedResume));

console.log("without normalize ->", accentedWord.replace(/[\u0300-\u036f]/g, "").length);
console.log("search matches    ->", toPlainAscii(accentedWord) === "cafe");

// ---- OUTPUT ----
// composed length -> 4
// nfd length      -> 5
// stripped word   -> cafe
// stripped resume -> resume
// without normalize -> 4
// search matches    -> true

// ---- ANSWER ----
// normalize("NFD") separates the accent mark, then a combining-mark regex
// strips it, giving plain ASCII suitable for search and slugs.
