/* =============================================================
   08-Strings / 02-search-methods / Q05
   ============================================================= */

// ---- QUESTION ----
// What value does indexOf() return when the substring is not found, and why that value?

// ---- BEKKHA (Bangla) ----
// Na paile indexOf() -1 return kore, karon -1 kokhono valid index hote pare na.
// Valid index 0 theke length-1 porjonto, tai -1 ekta safe "not found" signal.
// Trap: -1 kintu truthy value, tai if(index) diye check korle bhul hobe.
// Sob somoy explicit vabe === -1 ba !== -1 diye compare koro.

// ---- CODE ----
const bookTitle = "Clean Code";

const foundIndex = bookTitle.indexOf("Python");
console.log("title ->", bookTitle);
console.log("indexOf Python ->", foundIndex);
console.log("is missing ->", foundIndex === -1);
console.log("-1 is truthy ->", Boolean(-1));

// ---- OUTPUT ----
// title -> Clean Code
// indexOf Python -> -1
// is missing -> true
// -1 is truthy -> true

// ---- UTTOR (short answer) ----
// Na paile -1 ashe; ar -1 truthy, tai === -1 diye check korte hoy.
