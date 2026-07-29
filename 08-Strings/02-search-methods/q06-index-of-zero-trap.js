/* =============================================================
   08-Strings / 02-search-methods / Q06
   ============================================================= */

// ---- QUESTION ----
// Why must you write indexOf(...) !== -1 instead of relying on truthiness?

// ---- BEKKHA (Bangla) ----
// Jodi substring string-er shuru-tei thake, indexOf() 0 dey -- ar 0 falsy.
// Tai if (text.indexOf(word)) likhle match thaka sotteo block skip hoye jay.
// Ei bhul-tai classic "0 trap" -- silent bug, kono error dey na.
// Thik way: !== -1 use koro, othoba includes() diye boolean-i nao.

// ---- CODE ----
const greetingLine = "hello world";
const wordPosition = greetingLine.indexOf("hello");

console.log("position ->", wordPosition);

if (wordPosition) {
  console.log("truthy check -> found");
} else {
  console.log("truthy check -> NOT found (wrong!)");
}

if (wordPosition !== -1) {
  console.log("correct check -> found");
} else {
  console.log("correct check -> not found");
}

console.log("includes version ->", greetingLine.includes("hello"));

// ---- OUTPUT ----
// position -> 0
// truthy check -> NOT found (wrong!)
// correct check -> found
// includes version -> true

// ---- UTTOR (short answer) ----
// Index 0 falsy, tai truthy check fail kore; sob somoy !== -1 likhbe.
