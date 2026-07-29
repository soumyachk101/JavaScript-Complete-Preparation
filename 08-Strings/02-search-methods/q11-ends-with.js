/* =============================================================
   08-Strings / 02-search-methods / Q11
   ============================================================= */

// ---- QUESTION ----
// How does endsWith() check the tail of a string?

// ---- BEKKHA (Bangla) ----
// endsWith() string-er sesh ongsho miliye true/false dey.
// File extension ba suffix validate korar jonno perfect.
// Trap: ".PNG" ar ".png" alada, tai upload validation-e lowercase kore nao.
// Middle-e substring thakleo endsWith() false-i dibe -- sesh-e thakte hobe.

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

// ---- UTTOR (short answer) ----
// endsWith() suffix match kore; case-safe korte age toLowerCase() lagao.
