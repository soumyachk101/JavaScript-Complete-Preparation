/* =============================================================
   08-Strings / 03-extract-and-slice / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you use a negative end index to chop characters off the tail?

// ---- EXPLANATION ----
// slice(0, -4) means take from the start but drop the last 4 characters.
// This is the cleanest way to strip an extension or suffix.
// Remember that even with a negative end, it's still exclusive.

// ---- CODE ----
const imageFileName = "holiday-photo.jpeg";

console.log("full name ->", imageFileName);
console.log("slice(0, -5) without extension ->", imageFileName.slice(0, -5));
console.log("slice(-5) just the extension ->", imageFileName.slice(-5));

// ---- OUTPUT ----
// full name -> holiday-photo.jpeg
// slice(0, -5) without extension -> holiday-photo
// slice(-5) just the extension -> .jpeg

// ---- ANSWER ----
// A negative end lets you drop some characters from the tail.
