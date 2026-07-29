/* =============================================================
   08-Strings / 02-search-methods / Q21
   ============================================================= */

// ---- QUESTION ----
// How does split(substring).length - 1 count occurrences, and what are its limits?

// ---- EXPLANATION ----
// Splitting on n separators breaks the string into n+1 pieces, so length - 1 = count.
// You get the count in a single line, and there's no null hassle like with match().
// The trap: this can't detect overlapping matches, and it's case-sensitive.
// It also uses more memory for large text, since the whole array is
// temporarily created.

// ---- CODE ----
const csvRow = "red,green,blue,red,red";

console.log("row ->", csvRow);
console.log("split pieces ->", csvRow.split("red"));
console.log("red count ->", csvRow.split("red").length - 1);
console.log("comma count ->", csvRow.split(",").length - 1);
console.log("missing word count ->", csvRow.split("yellow").length - 1);
console.log("case sensitive miss ->", csvRow.split("RED").length - 1);
console.log("overlap limit aa in aaaa ->", "aaaa".split("aa").length - 1);

// ---- OUTPUT ----
// row -> red,green,blue,red,red
// split pieces -> [ '', ',green,blue,', ',', '' ]
// red count -> 3
// comma count -> 4
// missing word count -> 0
// case sensitive miss -> 0
// overlap limit aa in aaaa -> 2

// ---- ANSWER ----
// n matches produce n+1 pieces, so length - 1 = count; it can't detect overlaps or case-insensitive matches.
