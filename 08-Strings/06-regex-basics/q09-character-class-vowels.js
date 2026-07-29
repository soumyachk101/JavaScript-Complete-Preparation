/* =============================================================
   08-Strings / 06-regex-basics / Q09
   ============================================================= */

// ---- QUESTION ----
// What does the character class [aeiou] match, and how many characters does it consume?

// ---- EXPLANATION ----
// [aeiou] means "any ONE character from this list" — just one at a time.
// It doesn't search for the whole word "aeiou", only matches a single vowel.
// To get every vowel you need the /g flag, otherwise you'll only get the first one.
// Trap: [aeiou] is case-sensitive; to catch uppercase A too, you need /i or [aeiouAEIOU].

// ---- CODE ----
const wordText = "Programming";

const firstVowelMatch = wordText.match(/[aeiou]/);
console.log("first vowel ->", firstVowelMatch[0], "| at index", firstVowelMatch.index);
console.log("all vowels  ->", JSON.stringify(wordText.match(/[aeiou]/g)));
console.log("vowel count ->", wordText.match(/[aeiou]/g).length);
console.log("mask vowels ->", wordText.replace(/[aeiou]/g, "*"));
console.log("with i flag ->", JSON.stringify("AEIou".match(/[aeiou]/gi)));
console.log("class is one char ->", "aeiou".match(/[aeiou]/)[0]);

// ---- OUTPUT ----
// first vowel -> o | at index 2
// all vowels  -> ["o","a","i"]
// vowel count -> 3
// mask vowels -> Pr*gr*mm*ng
// with i flag -> ["A","E","I","o","u"]
// class is one char -> a

// ---- ANSWER ----
// [aeiou] matches one character from the list; use /g to get all of them.
