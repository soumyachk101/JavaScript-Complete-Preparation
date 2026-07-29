/* =============================================================
   08-Strings / 03-extract-and-slice / Q11
   ============================================================= */

// ---- QUESTION ----
// What are all the differences between slice and substring in one comparison?

// ---- BEKKHA (Bangla) ----
// Tinta parthokko: (1) negative index - slice shesh theke gone, substring
// ke 0 kore dey. (2) start > end - slice faka string dey, substring swap kore.
// (3) baki shob khetre duitai ek. Interview-e ei tinta-i jiggesh kore.
// Practical advice: slice-ke default banao, predictable behaviour pabe.

// ---- CODE ----
const sampleText = "abcdefgh";

console.log("normal   slice(1, 4) ->", sampleText.slice(1, 4), "| substring(1, 4) ->", sampleText.substring(1, 4));
console.log("negative slice(-3)   ->", sampleText.slice(-3), "| substring(-3)   ->", sampleText.substring(-3));
console.log("reversed slice(4, 1) ->", JSON.stringify(sampleText.slice(4, 1)), "| substring(4, 1) ->", sampleText.substring(4, 1));

// ---- OUTPUT ----
// normal   slice(1, 4) -> bcd | substring(1, 4) -> bcd
// negative slice(-3)   -> fgh | substring(-3)   -> abcdefgh
// reversed slice(4, 1) -> "" | substring(4, 1) -> bcd

// ---- UTTOR (short answer) ----
// slice negative bojhe ar swap kore na; substring ulta - tai slice safe default.
