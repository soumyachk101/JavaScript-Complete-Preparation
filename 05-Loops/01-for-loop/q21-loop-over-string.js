/* =============================================================
   05-Loops / 01-for-loop / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you loop over each character of a string with a for loop?

// ---- EXPLANATION ----
// A string also has a length, and you can access characters by index — just
// like an array. Both str[index] and str.charAt(index) work. The difference:
// for a non-existent index, str[index] gives undefined, charAt() gives an
// empty string "".

// ---- CODE ----
const languageName = "JavaScript";
let vowelCount = 0;

for (let index = 0; index < languageName.length; index++) {
  const character = languageName[index];
  if ("aeiouAEIOU".includes(character)) {
    vowelCount++;
    console.log("found vowel:", character, "index", index);
  }
}

console.log("total vowels:", vowelCount);

// ---- OUTPUT ----
// found vowel: a index 1
// found vowel: a index 3
// found vowel: i index 7
// total vowels: 3

// ---- ANSWER ----
// Characters can be accessed by index in a string: str[i], condition i < str.length.
