/* =============================================================
   08-Strings / 05-split-join-templates / Q14
   ============================================================= */

// ---- QUESTION ----
// What does the spread syntax [...text] do to a string, and how is it different from split("")?

// ---- BEKKHA (Bangla) ----
// String iterable, tai [...text] likhle character-er array toiri hoy.
// Difference: spread code POINT dhore chole, split("") code UNIT dhore.
// Tai surrogate pair (jemon boro Unicode character) spread-e thik thake,
// split("")-e dui tukro hoye jay. Normal ASCII text-e dutoi same.

// ---- CODE ----
const plainText = "node";
const spreadChars = [...plainText];
const bigCharText = "A\u{1F600}B";

console.log("spread result   :", JSON.stringify(spreadChars));
console.log("split result    :", JSON.stringify(plainText.split("")));
console.log("spread length (big text):", [...bigCharText].length);
console.log("split length (big text) :", bigCharText.split("").length);

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// [...text] character array dey ar code point dhore chole, tai split("") theke beshi safe.
