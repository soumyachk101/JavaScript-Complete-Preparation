/* =============================================================
   08-Strings / 03-extract-and-slice / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you extract the file extension from a filename that may contain
// more than one dot?

// ---- EXPLANATION ----
// Using indexOf(".") gives the first dot — which would give the wrong
// result for "my.photo.jpeg". So you need lastIndexOf(".") instead.
// Then slice(dotPosition + 1) gives just the extension.
// If there's no dot, lastIndexOf returns -1, and that case needs to be handled separately.

// ---- CODE ----
function getFileExtension(fileName) {
  const dotPosition = fileName.lastIndexOf(".");
  if (dotPosition === -1) {
    return "";
  }
  return fileName.slice(dotPosition + 1);
}

console.log("report.pdf ->", getFileExtension("report.pdf"));
console.log("my.photo.jpeg ->", getFileExtension("my.photo.jpeg"));
console.log("README (no dot) ->", JSON.stringify(getFileExtension("README")));

// ---- OUTPUT ----
// report.pdf -> pdf
// my.photo.jpeg -> jpeg
// README (no dot) -> ""

// ---- ANSWER ----
// Find the last dot with lastIndexOf("."), then slice(dot + 1).
