/* =============================================================
   04-Conditionals / 03-truthy-falsy / Q03
   ============================================================= */

// ---- QUESTION ----
// Why is an empty string falsy while any non-empty string is truthy, and how
// can this be used to check whether a user typed something?

// ---- BEKKHA (Bangla) ----
// "" (empty string) holo falsy, karon tar bhitore kono character nei.
// Jekono ek-ta character thakleo string truthy hoye jay.
// Emonki " " (ek-ta space) o truthy, karon space-o ek-ta character.
// Tai form validation-e if (inputValue) diye "kichu likheche ki na" check kora jay.
// Kintu shudhu space likhle eta dhora porbe na -> pore trim() lagbe.

// ---- CODE ----
const emptyInput = "";
const filledInput = "Soumya";
const spaceInput = " ";

console.log("emptyInput length =", emptyInput.length, "-> Boolean =", Boolean(emptyInput));
console.log("filledInput length =", filledInput.length, "-> Boolean =", Boolean(filledInput));
console.log("spaceInput length =", spaceInput.length, "-> Boolean =", Boolean(spaceInput));

if (emptyInput) {
  console.log("emptyInput theke ei line ashbe na");
} else {
  console.log("emptyInput falsy -> user kichu lekheni");
}

if (filledInput) {
  console.log("filledInput truthy -> user likheche:", filledInput);
}

// ---- OUTPUT ----
// emptyInput length = 0 -> Boolean = false
// filledInput length = 6 -> Boolean = true
// spaceInput length = 1 -> Boolean = true
// emptyInput falsy -> user kichu lekheni
// filledInput truthy -> user likheche: Soumya

// ---- UTTOR (short answer) ----
// "" ek-matro falsy string, baki sob string truthy.
// if (inputValue) diye khali input dhora jay, tobe space-only input dhora pore na.
