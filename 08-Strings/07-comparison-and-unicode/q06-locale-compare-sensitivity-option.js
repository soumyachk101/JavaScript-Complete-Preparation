/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q06
   ============================================================= */

// ---- QUESTION ----
// How can localeCompare treat "SOUMYA" and "soumya" as equal without lowercasing?

// ---- BEKKHA (Bangla) ----
// localeCompare-er third argument-e options dewa jay, sekhane
// sensitivity: "accent" dile case ignore hoy kintu accent difference thake.
// sensitivity: "base" dile case ar accent duitoi ignore hoy.
// Result 0 ele mane dui string same dhora hocche.
// Eta toLowerCase()-er cheye correct, karon locale rule follow kore.

// ---- CODE ----
const storedName = "soumya";
const typedName = "SOUMYA";

console.log("default compare ->", storedName.localeCompare(typedName));
console.log("sensitivity accent ->", storedName.localeCompare(typedName, "en", { sensitivity: "accent" }));

const plainWord = "resume";
const accentedWord = "r\u00E9sum\u00E9";
console.log("accented word ->", accentedWord);
console.log("sensitivity accent (resume vs accented) ->", plainWord.localeCompare(accentedWord, "en", { sensitivity: "accent" }));
console.log("sensitivity base (resume vs accented) ->", plainWord.localeCompare(accentedWord, "en", { sensitivity: "base" }));

// ---- OUTPUT ----
// default compare -> -1
// sensitivity accent -> 0
// accented word -> résumé
// sensitivity accent (resume vs accented) -> -1
// sensitivity base (resume vs accented) -> 0

// ---- UTTOR (short answer) ----
// sensitivity: "accent" case ignore kore, "base" case + accent duitoi ignore kore.
// Return 0 mane dono string equal dhora hoyeche.
