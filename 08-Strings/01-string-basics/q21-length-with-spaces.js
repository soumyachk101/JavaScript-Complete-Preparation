/* =============================================================
   08-Strings / 01-string-basics / Q21
   ============================================================= */

// ---- QUESTION ----
// Do spaces and tabs count towards a string's .length, and how does trim() change it?

// ---- BEKKHA (Bangla) ----
// Space, tab, newline sob-i normal character, tai .length-e count hoy.
// trim() shudhu duipashe-r whitespace kate, majher space thake.
// Trap holo: user form-e " " (shudhu space) dile length 1, tai
// if (input.length) check true hoye jay ar khali form pass kore jay.
// Tai age trim() kore tarpor length check kora uchit.

// ---- CODE ----
const paddedName = "  Soumya Chakraborty  ";
const onlySpaces = "   ";

console.log("padded ->", JSON.stringify(paddedName));
console.log("padded length ->", paddedName.length);
console.log("trim korar por ->", JSON.stringify(paddedName.trim()));
console.log("trim length ->", paddedName.trim().length);
console.log("only spaces length ->", onlySpaces.length);
console.log("only spaces trim length ->", onlySpaces.trim().length);
console.log("valid check trim chhara ->", Boolean(onlySpaces.length));
console.log("valid check trim diye ->", Boolean(onlySpaces.trim().length));

// ---- OUTPUT ----
// padded -> "  Soumya Chakraborty  "
// padded length -> 22
// trim korar por -> "Soumya Chakraborty"
// trim length -> 18
// only spaces length -> 3
// only spaces trim length -> 0
// valid check trim chhara -> true
// valid check trim diye -> false

// ---- UTTOR (short answer) ----
// Space-o character, tai length-e count hoy; validation-e age trim() koro.
