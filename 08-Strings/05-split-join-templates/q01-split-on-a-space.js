/* =============================================================
   08-Strings / 05-split-join-templates / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you break a sentence into individual words using split(" ")?

// ---- BEKKHA (Bangla) ----
// split() string-ke kete array banay, mul string ta change hoy na.
// Separator hisebe " " dile protita space-e ekta cut hoy.
// Mone rakhte hobe return type array, string noy - tai length mane
// word count, character count noy.

// ---- CODE ----
const sentence = "Soumya loves plain JavaScript";
const wordList = sentence.split(" ");

console.log("mul sentence    :", sentence);
console.log("split result    :", JSON.stringify(wordList));
console.log("koyta word      :", wordList.length);
console.log("prothom word    :", wordList[0]);
console.log("mul string ekhono:", sentence);

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// split(" ") space-e kete word-er array dey; original string unchanged thake.
