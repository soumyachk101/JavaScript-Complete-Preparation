/* =============================================================
   08-Strings / 06-regex-basics / Q09
   ============================================================= */

// ---- QUESTION ----
// What does the character class [aeiou] match, and how many characters does it consume?

// ---- BEKKHA (Bangla) ----
// [aeiou] mane "ei list-er JEKONO EKTA character" - ekbar-e ekta-i.
// Eta "aeiou" pura word khoje na, sudhu ekta vowel match kore.
// Shob vowel pete /g flag lagbe, na hole prothom ta-i pabe.
// Trap: [aeiou] case-sensitive, boro haater A dhorte /i ba [aeiouAEIOU]
// lagbe.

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
// placeholder

// ---- UTTOR (short answer) ----
// [aeiou] list theke ek-ta character match kore; shob chaile /g lagbe.
