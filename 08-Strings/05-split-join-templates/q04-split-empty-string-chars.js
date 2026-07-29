/* =============================================================
   08-Strings / 05-split-join-templates / Q04
   ============================================================= */

// ---- QUESTION ----
// How does split("") turn a string into an array of single characters?

// ---- BEKKHA (Bangla) ----
// Empty string separator mane protita position-e cut, tai proti character
// alada element hoy - space-o ekta character hisebe thake.
// Mone rakhun eta UTF-16 code unit dhore katey, tai emoji ba kichhu
// special character bhenge jete pare - normal English text-e safe.

// ---- CODE ----
const shortWord = "code js";
const characterList = shortWord.split("");

console.log("mul string      :", shortWord);
console.log("character array :", JSON.stringify(characterList));
console.log("koyta character :", characterList.length);
console.log("index 4 er char :", JSON.stringify(characterList[4]));

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// split("") proti character-ke alada element kore, space-o bad jay na.
