/* =============================================================
   08-Strings / 01-string-basics / Q06
   ============================================================= */

// ---- QUESTION ----
// What happens when you try to change a single character with someString[0] = "X"?

// ---- BEKKHA (Bangla) ----
// String JavaScript-e immutable, mane ekbar toiri hole tar bhitorer
// character bodlano jay na.
// Tai someString[0] = "X" likhle kono error-o ashe na (sloppy mode-e),
// abar kichu bodlay-o na, chupchap ignore hoy.
// Trap holo: eta chup kore fail kore, tai bug dhora kothin. Bodlate
// chaile notun string banate hobe, jemon slice diye joda kore.

// ---- CODE ----
let greetingText = "hello";
greetingText[0] = "X";

console.log("assign korar por ->", greetingText);

const changedText = "X" + greetingText.slice(1);
console.log("notun string baniye ->", changedText);
console.log("purono ta ekhono ->", greetingText);

// ---- OUTPUT ----
// assign korar por -> hello
// notun string baniye -> Xello
// purono ta ekhono -> hello

// ---- UTTOR (short answer) ----
// Kichui hoy na, string immutable; bodlate hole notun string banate hobe.
