/* =============================================================
   08-Strings / 03-extract-and-slice / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you use a negative end index to chop characters off the tail?

// ---- BEKKHA (Bangla) ----
// slice(0, -4) mane shuru theke nao kintu SHESH-er 4 ta character baad dao.
// Extension ba suffix kete felar jonno eta shob theke porishkar upay.
// Mone rakho end negative hole o eta exclusive-i thake.

// ---- CODE ----
const imageFileName = "holiday-photo.jpeg";

console.log("full name ->", imageFileName);
console.log("slice(0, -5) extension chara ->", imageFileName.slice(0, -5));
console.log("slice(-5) shudhu extension ->", imageFileName.slice(-5));

// ---- OUTPUT ----
// full name -> holiday-photo.jpeg
// slice(0, -5) extension chara -> holiday-photo
// slice(-5) shudhu extension -> .jpeg

// ---- UTTOR (short answer) ----
// Negative end diye shesh theke koyekta character baad deoa jay.
