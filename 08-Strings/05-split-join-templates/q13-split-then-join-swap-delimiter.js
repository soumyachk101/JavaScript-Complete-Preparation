/* =============================================================
   08-Strings / 05-split-join-templates / Q13
   ============================================================= */

// ---- QUESTION ----
// How can split and join together replace every delimiter in a string?

// ---- BEKKHA (Bangla) ----
// split diye purono delimiter-e ketee felo, join diye notun delimiter diye
// jode dao - eta puro string-e sob occurrence badle dey.
// replace() shudhu prothom match badlay (regex /g chhara), tai ei trick
// safe ar sohoj. Slug banano ba path convert korte kaje lage.

// ---- CODE ----
const filePath = "users/soumya/notes/day1.txt";
const windowsStyle = filePath.split("/").join("\\");
const dashStyle = filePath.split("/").join("-");
const naiveReplace = filePath.replace("/", "|");

console.log("mul path        :", filePath);
console.log("backslash version:", windowsStyle);
console.log("dash version    :", dashStyle);
console.log("replace ekbar   :", naiveReplace);

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// split(purono).join(notun) sob delimiter ekbare badle dey, replace() shudhu prothom-ta.
