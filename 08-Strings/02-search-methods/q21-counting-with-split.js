/* =============================================================
   08-Strings / 02-search-methods / Q21
   ============================================================= */

// ---- QUESTION ----
// How does split(substring).length - 1 count occurrences, and what are its limits?

// ---- BEKKHA (Bangla) ----
// Split korle n ta separator string-take n+1 tukro-y bhage, tai length - 1 = count.
// Ek line-e count paoa jay ar match()-er moto null-er jhamela nei.
// Trap: eta overlapping match dhorte pare na, ar case-sensitive.
// Boro text-e memory-o beshi lage, karon puro array temporary vabe toiri hoy.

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

// ---- UTTOR (short answer) ----
// n ta match hole n+1 tukro hoy, tai length - 1 = count; overlap ar case dhorte pare na.
