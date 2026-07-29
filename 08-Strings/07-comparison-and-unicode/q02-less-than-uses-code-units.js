/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q02
   ============================================================= */

// ---- QUESTION ----
// When you use < or > on strings, what values does JavaScript actually compare?

// ---- BEKKHA (Bangla) ----
// < ar > dictionary/alphabet jane na - eta character-er UTF-16 code unit
// number compare kore, ek ek character kore left theke right.
// Prothom je position-e difference pay, sekhanei decision hoye jay,
// baki character ar dekhe na. Tai result onek somoy unexpected lage.

// ---- CODE ----
const wordApple = "apple";
const wordApply = "apply";
console.log("apple < apply ->", wordApple < wordApply);
console.log("code unit of e ->", "e".charCodeAt(0), "| code unit of y ->", "y".charCodeAt(0));

const wordCat = "cat";
const wordCarpenter = "carpenter";
console.log("cat < carpenter ->", wordCat < wordCarpenter);
console.log("3rd char compare -> t =", "t".charCodeAt(0), ", r =", "r".charCodeAt(0));

// ---- OUTPUT ----
// apple < apply -> true
// code unit of e -> 101 | code unit of y -> 121
// cat < carpenter -> false
// 3rd char compare -> t = 116 , r = 114

// ---- UTTOR (short answer) ----
// < ar > UTF-16 code unit number compare kore, character by character.
// Prothom difference-eu result fix hoye jay.
