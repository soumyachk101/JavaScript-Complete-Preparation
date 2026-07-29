/* =============================================================
   08-Strings / 02-search-methods / Q11
   ============================================================= */

// ---- QUESTION ----
// How does endsWith() check the tail of a string?

// ---- EXPLANATION ----
// endsWith() checks the end portion of a string and returns true/false.
// It's perfect for validating a file extension or suffix.
// The trap: ".PNG" and ".png" are different, so lowercase things first in
// upload validation. Even if the substring exists in the middle, endsWith()
// still gives false — it must be at the very end.

// ---- CODE ----
const uploadedFile = "holiday-photo.PNG";

console.log("file ->", uploadedFile);
console.log("ends with .png ->", uploadedFile.endsWith(".png"));
console.log("ends with .PNG ->", uploadedFile.endsWith(".PNG"));
console.log("safe check ->", uploadedFile.toLowerCase().endsWith(".png"));
console.log("ends with photo ->", uploadedFile.endsWith("photo"));

// ---- OUTPUT ----
// file -> holiday-photo.PNG
// ends with .png -> false
// ends with .PNG -> true
// safe check -> true
// ends with photo -> false

// ---- ANSWER ----
// endsWith() matches the suffix; apply toLowerCase() first to make it case-safe.
