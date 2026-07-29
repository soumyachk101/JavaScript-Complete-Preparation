/* =============================================================
   02-DataTypes / 03-strings-and-booleans / Q15
   ============================================================= */

// ---- QUESTION ----
// How does JavaScript compare two strings with < and >?

// ---- EXPLANATION ----
// Character by character, using each character's code point. Since uppercase
// letters have lower codes than lowercase ones, "Z" comes before "a".
// For real sorting of human text use localeCompare, which understands accents
// and language rules. For case-insensitive comparison, lowercase both sides
// first.

// ---- CODE ----
console.log('"apple" < "banana":', "apple" < "banana");
console.log('"Z" < "a"         :', "Z" < "a", "(uppercase codes are lower)");
console.log('"10" < "9"        :', "10" < "9", "(character by character)");

console.log("code of Z:", "Z".charCodeAt(0), "| code of a:", "a".charCodeAt(0));

const nameList = ["banana", "Apple", "cherry"];
console.log("plain sort:", [...nameList].sort());
console.log("case-insensitive:", [...nameList].sort((first, second) =>
  first.toLowerCase().localeCompare(second.toLowerCase())
));

// ---- OUTPUT ----
// "apple" < "banana": true
// "Z" < "a"         : true (uppercase codes are lower)
// "10" < "9"        : true (character by character)
// code of Z: 90 | code of a: 97
// plain sort: [ 'Apple', 'banana', 'cherry' ]
// case-insensitive: [ 'Apple', 'banana', 'cherry' ]

// ---- ANSWER ----
// Character by character using code points, so "Z" < "a"; use localeCompare
// for real text sorting.
