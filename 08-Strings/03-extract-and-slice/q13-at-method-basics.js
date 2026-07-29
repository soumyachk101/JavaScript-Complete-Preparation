/* =============================================================
   08-Strings / 03-extract-and-slice / Q13
   ============================================================= */

// ---- QUESTION ----
// How does the at() method read a character, including from the end?

// ---- EXPLANATION ----
// at(index) gives a character, and its big advantage over bracket notation
// is that it accepts a NEGATIVE index. at(-1) means the last character.
// It used to require writing text[text.length - 1] — now it's much cleaner.
// Remember that at() gives a STRING; JavaScript has no separate character type.

// ---- CODE ----
const userName = "Soumya";

console.log("at(0) ->", userName.at(0));
console.log("at(2) ->", userName.at(2));
console.log("at(-1) last character ->", userName.at(-1));
console.log("old style ->", userName[userName.length - 1]);

// ---- OUTPUT ----
// at(0) -> S
// at(2) -> u
// at(-1) last character -> a
// old style -> a

// ---- ANSWER ----
// at() gives a character and counts from the end with a negative index.
