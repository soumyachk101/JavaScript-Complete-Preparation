/* =============================================================
   08-Strings / 03-extract-and-slice / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you extract the file extension from a filename that may contain
// more than one dot?

// ---- BEKKHA (Bangla) ----
// indexOf(".") use korle prothom dot pabe - "my.photo.jpeg" er khetre
// bhul result ashbe. Tai lastIndexOf(".") lage.
// Tarpor slice(dotPosition + 1) korle shudhu extension pao.
// Dot na thakle lastIndexOf -1 dey, sei case ta alada kore dhorte hobe.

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
console.log("README (dot nei) ->", JSON.stringify(getFileExtension("README")));

// ---- OUTPUT ----
// report.pdf -> pdf
// my.photo.jpeg -> jpeg
// README (dot nei) -> ""

// ---- UTTOR (short answer) ----
// lastIndexOf(".") diye shesh dot khujo, tarpor slice(dot + 1).
