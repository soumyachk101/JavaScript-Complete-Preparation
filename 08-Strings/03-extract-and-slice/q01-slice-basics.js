/* =============================================================
   08-Strings / 03-extract-and-slice / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you pull out a portion of a string using slice(start, end)?

// ---- BEKKHA (Bangla) ----
// slice(start, end) string-er ekta tukro fire dey, original string ekdom
// unchanged thake (string immutable). start hocche kon index theke shuru,
// end hocche kon index-e giye THEME jabe. Notun ekta string return hoy,
// tai result ta ekta variable-e dhorte hobe, na hole kichu hobe na.

// ---- CODE ----
const fullSentence = "JavaScript is fun";

const firstWord = fullSentence.slice(0, 10);
console.log("original string ->", fullSentence);
console.log("slice(0, 10) ->", firstWord);
console.log("original ekhono same ->", fullSentence);

// ---- OUTPUT ----
// original string -> JavaScript is fun
// slice(0, 10) -> JavaScript
// original ekhono same -> JavaScript is fun

// ---- UTTOR (short answer) ----
// slice(start, end) notun sub-string dey, original string kokhono bodlay na.
