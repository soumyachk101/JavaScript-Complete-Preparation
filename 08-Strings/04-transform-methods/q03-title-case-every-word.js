/* =============================================================
   08-Strings / 04-transform-methods / Q03
   ============================================================= */

// ---- QUESTION ----
// How do you convert a whole sentence to Title Case, where every word
// starts with a capital letter?

// ---- EXPLANATION ----
// Title case is capitalize-first-letter applied to each word, so the pattern
// is split(" ") -> map(capitalize) -> join(" ").
// map() is used instead of forEach() because map() returns the new array.
// Trap: splitting on a single space keeps empty entries when the text has
// double spaces, which is why splitting on /\s+/ after trim() is safer.

// ---- CODE ----
function toTitleCase(sentence) {
  return sentence
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

const bookTitle = "the pragmatic programmer";
const messyTitle = "  learn   JAVASCRIPT deeply  ";

console.log("book title  ->", toTitleCase(bookTitle));
console.log("messy title ->", toTitleCase(messyTitle));
console.log("naive split on messy title ->", messyTitle.split(" ").length, "pieces");
console.log("regex split on messy title ->", messyTitle.trim().split(/\s+/).length, "pieces");

// ---- OUTPUT ----
// book title  -> The Pragmatic Programmer
// messy title -> Learn Javascript Deeply
// naive split on messy title -> 9 pieces
// regex split on messy title -> 3 pieces

// ---- ANSWER ----
// Title case = split into words, capitalize each, join back with spaces.
// Split on /\s+/ after trim() so extra spaces do not create empty words.
