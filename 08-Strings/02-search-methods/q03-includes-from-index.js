/* =============================================================
   08-Strings / 02-search-methods / Q03
   ============================================================= */

// ---- QUESTION ----
// What does the second argument (fromIndex) of includes() do?

// ---- EXPLANATION ----
// includes(search, fromIndex) means the search starts from that index.
// Everything before it is ignored entirely, so a match before that point
// doesn't count. The trap: if fromIndex is larger than the string's
// length, it always returns false. This is useful when you want to search
// again in the part after the first match.

// ---- CODE ----
const repeatedText = "cat dog cat bird";

console.log("text ->", repeatedText);
console.log("from 0 ->", repeatedText.includes("cat", 0));
console.log("from 1 ->", repeatedText.includes("cat", 1));
console.log("from 9 ->", repeatedText.includes("cat", 9));
console.log("from 100 ->", repeatedText.includes("cat", 100));

// ---- OUTPUT ----
// text -> cat dog cat bird
// from 0 -> true
// from 1 -> true
// from 9 -> false
// from 100 -> false

// ---- ANSWER ----
// The search starts from fromIndex; a match before that point is not detected.
