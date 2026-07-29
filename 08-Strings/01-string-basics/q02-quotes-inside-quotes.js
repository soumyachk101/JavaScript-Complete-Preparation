/* =============================================================
   08-Strings / 01-string-basics / Q02
   ============================================================= */

// ---- QUESTION ----
// How do you put a quote character inside a string without breaking the string?

// ---- BEKKHA (Bangla) ----
// String jei quote diye shuru hoy, sei same quote bhitore thakle engine
// mone kore string ekhanei sesh, tai syntax error hoy.
// Somadhan duita: onno type-er quote diye wrap koro, na hoy backslash
// diye escape koro. Trap holo doubleQuote-er bhitore double quote
// escape na kore likhe fela, seta code-i chalbe na.

// ---- CODE ----
const withSingleOutside = 'He said "JavaScript is fun"';
const withDoubleOutside = "It's Soumya's notebook";
const escapedDouble = "He said \"escape kore likhlam\"";
const escapedSingle = 'It\'s escaped too';

console.log("onno quote diye wrap ->", withSingleOutside);
console.log("onno quote diye wrap ->", withDoubleOutside);
console.log("backslash escape ->", escapedDouble);
console.log("backslash escape ->", escapedSingle);

// ---- OUTPUT ----
// onno quote diye wrap -> He said "JavaScript is fun"
// onno quote diye wrap -> It's Soumya's notebook
// backslash escape -> He said "escape kore likhlam"
// backslash escape -> It's escaped too

// ---- UTTOR (short answer) ----
// Hoy onno type-er quote diye wrap koro, na hoy backslash diye escape koro.
