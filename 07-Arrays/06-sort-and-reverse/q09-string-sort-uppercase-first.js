/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q09
   ============================================================= */

// ---- QUESTION ----
// Sort an array of words with the default sort() and explain why every
// capitalised word lands before every lowercase word.

// ---- EXPLANATION ----
// The default sort() compares strings by UTF-16 code unit, one character at a time.
// In that table the capital letters A-Z occupy codes 65-90 and the lowercase
// letters a-z occupy codes 97-122, so every capital is "smaller" than every lowercase.
// That is why "Zebra" sorts before "apple" even though Z comes after a in the alphabet.
// Digits (48-57) are smaller still, so "9lives" beats both.
// Trap: people call this "alphabetical", but it is code order, not dictionary order.

// ---- CODE ----
const words = ["banana", "Apple", "cherry", "Zebra", "apple", "9lives"];

console.log("Step 1 - original words ->", words);

const defaultSortedWords = [...words].sort();
console.log("Step 2 - default sort() result ->", defaultSortedWords);

const codePoints = ["9", "A", "Z", "a", "z"].map(function (character) {
  return character + "=" + character.charCodeAt(0);
});
console.log("Step 3 - the code units that decide it ->", codePoints);

console.log("Step 4 - is 'Zebra' < 'apple'? ->", "Zebra" < "apple");
console.log("Step 5 - is 'Apple' < 'apple'? ->", "Apple" < "apple");
console.log("Step 6 - first differing character decides ->", "Apple".charCodeAt(0), "vs", "apple".charCodeAt(0));

// ---- OUTPUT ----
// Step 1 - original words -> [ 'banana', 'Apple', 'cherry', 'Zebra', 'apple', '9lives' ]
// Step 2 - default sort() result -> [ '9lives', 'Apple', 'Zebra', 'apple', 'banana', 'cherry' ]
// Step 3 - the code units that decide it -> [ '9=57', 'A=65', 'Z=90', 'a=97', 'z=122' ]
// Step 4 - is 'Zebra' < 'apple'? -> true
// Step 5 - is 'Apple' < 'apple'? -> true
// Step 6 - first differing character decides -> 65 vs 97

// ---- ANSWER ----
// Default sort() orders strings by UTF-16 code unit, and A-Z (65-90) are all below
// a-z (97-122), so capitalised words always come first.
