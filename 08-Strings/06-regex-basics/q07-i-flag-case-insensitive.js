/* =============================================================
   08-Strings / 06-regex-basics / Q07
   ============================================================= */

// ---- QUESTION ----
// What does the i flag do, and how does it change matching of upper and lower case text?

// ---- BEKKHA (Bangla) ----
// Default-e regex case-sensitive - "java" ar "Java" alada.
// /i flag dile case ignore hoy, tai user je bhabei likhuk match hobe.
// Search box, command name, email domain - eshob-e /i khub kaje lage.
// Trap: /i match-er ORIGINAL text-i return kore, lowercase kore dey na.
// Flag combine kora jay: /gi mane global + case-insensitive.

// ---- CODE ----
const nameText = "Soumya loves JavaScript and javascript";

console.log("strict /javascript/  ->", /javascript/.test(nameText));
console.log("with i /javascript/i ->", /javascript/i.test(nameText));
console.log("matched text kept as-is ->", nameText.match(/javascript/i)[0]);
console.log("all with /gi ->", JSON.stringify(nameText.match(/javascript/gi)));
console.log("words starting with s ->", JSON.stringify(nameText.match(/\bs\w+/gi)));

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// i flag case ignore kore, kintu match-e original casing-i thake.
