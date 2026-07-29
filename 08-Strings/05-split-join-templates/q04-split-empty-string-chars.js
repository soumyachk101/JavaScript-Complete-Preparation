/* =============================================================
   08-Strings / 05-split-join-templates / Q04
   ============================================================= */

// ---- QUESTION ----
// How does split("") turn a string into an array of single characters?

// ---- EXPLANATION ----
// An empty string separator means a cut at every position, so each
// character becomes a separate element — even a space stays as its own character.
// Note that this cuts on UTF-16 code units, so an emoji or certain special
// characters could get split incorrectly — it's safe for normal English text.

// ---- CODE ----
const shortWord = "code js";
const characterList = shortWord.split("");

console.log("original string      :", shortWord);
console.log("character array :", JSON.stringify(characterList));
console.log("character count :", characterList.length);
console.log("char at index 4 :", JSON.stringify(characterList[4]));

// ---- OUTPUT ----
// original string      : code js
// character array : ["c","o","d","e"," ","j","s"]
// character count : 7
// char at index 4 : " "

// ---- ANSWER ----
// split("") makes each character a separate element; spaces are kept too.
