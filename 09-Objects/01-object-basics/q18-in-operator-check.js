/* =============================================================
   09-Objects / 01-object-basics / Q18
   ============================================================= */

// ---- QUESTION ----
// What does the `in` operator check, and does it look at inherited properties?

// ---- BEKKHA (Bangla) ----
// "key" in obj dekhe key-ta object-e ache kina - value undefined holeo true dey.
// Kintu trap holo: in prototype chain-o dekhe. Tai "toString" in obj true dey,
// jodio tumi kokhono toString lekho ni.
// Sudhu nijer property check korte hole Object.hasOwn use koro.

// ---- CODE ----
const configOptions = {
  darkMode: true,
  fontSize: undefined,
};

console.log("'darkMode' in ->", "darkMode" in configOptions);
console.log("'fontSize' in (value undefined) ->", "fontSize" in configOptions);
console.log("'missingKey' in ->", "missingKey" in configOptions);
console.log("'toString' in (inherited!) ->", "toString" in configOptions);
console.log("hasOwn toString ->", Object.hasOwn(configOptions, "toString"));

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// in key-r astitto dekhe (undefined holeo true), kintu inherited key-o dhore ney.
