/* =============================================================
   05-Loops / 01-for-loop / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you loop over each character of a string with a for loop?

// ---- BEKKHA (Bangla) ----
// String-eo length ache ar index diye character pawa jay — array-r moto.
// str[index] ba str.charAt(index) duitoi cholé. Parthokko: na thaka index-e
// str[index] dey undefined, charAt() dey faka string "".

// ---- CODE ----
const languageName = "JavaScript";
let vowelCount = 0;

for (let index = 0; index < languageName.length; index++) {
  const character = languageName[index];
  if ("aeiouAEIOU".includes(character)) {
    vowelCount++;
    console.log("vowel paoa gelo:", character, "index", index);
  }
}

console.log("moot vowel:", vowelCount);

// ---- OUTPUT ----
// vowel paoa gelo: a index 1
// vowel paoa gelo: a index 3
// vowel paoa gelo: i index 6
// moot vowel: 3

// ---- UTTOR (short answer) ----
// String-e index diye character pawa jay: str[i], condition i < str.length.
