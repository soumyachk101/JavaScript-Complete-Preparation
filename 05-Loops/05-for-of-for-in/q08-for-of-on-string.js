/* =============================================================
   05-Loops / 05-for-of-for-in / Q08
   ============================================================= */

// ---- QUESTION ----
// Does `for...of` work on a string? How does it handle emoji?

// ---- BEKKHA (Bangla) ----
// Ha, string iterable — prottek character dey.
// Boro subidha: emoji ba special character-ke thik bhabe EKTA unit hisebe dey.
// Kintu str.length ba str[i] segulo-ke bhenge fele (2 ta "character" dekhay).

// ---- CODE ----
const messageText = "hi😀";

console.log("length property bole:", messageText.length);

console.log("for...of diye:");
for (const character of messageText) {
  console.log("  character:", character);
}

console.log("index diye (bhenge jay):");
for (let index = 0; index < messageText.length; index++) {
  console.log("  index", index, ":", messageText[index]);
}

// ---- OUTPUT ----
// length property bole: 4
// for...of diye:
//   character: h
//   character: i
//   character: 😀
// index diye (bhenge jay):
//   index 0 : h
//   index 1 : i
//   index 2 : (bhanga adha emoji)
//   index 3 : (bhanga adha emoji)

// ---- UTTOR (short answer) ----
// Ha cholé, ar emoji-ke ekta unit hisebe dey — index-based loop dey na.
