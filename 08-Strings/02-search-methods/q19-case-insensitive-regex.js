/* =============================================================
   08-Strings / 02-search-methods / Q19
   ============================================================= */

// ---- QUESTION ----
// How does the /i regex flag give case-insensitive searching without changing the text?

// ---- EXPLANATION ----
// The /i flag tells the regex engine to ignore case, so you don't need to change the text.
// This way, the original casing is preserved, and you get the exact
// matched text back unchanged.
// The trap: /i only works with regex — includes() and indexOf() have no flags at all.
// test() returns a boolean, search() returns an index, and match() returns
// the actual matched text.

// ---- CODE ----
const headline = "Breaking NEWS from Dhaka";

console.log("headline ->", headline);
console.log("test /news/ ->", /news/.test(headline));
console.log("test /news/i ->", /news/i.test(headline));
console.log("search /news/i ->", headline.search(/news/i));
console.log("matched text ->", headline.match(/news/i)[0]);
console.log("all with gi ->", headline.match(/a/gi));

// ---- OUTPUT ----
// headline -> Breaking NEWS from Dhaka
// test /news/ -> false
// test /news/i -> true
// search /news/i -> 9
// matched text -> NEWS
// all with gi -> [ 'a', 'a', 'a' ]

// ---- ANSWER ----
// The /i flag ignores case while leaving the original text untouched; includes() has no equivalent.
