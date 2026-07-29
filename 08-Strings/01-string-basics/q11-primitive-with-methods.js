/* =============================================================
   08-Strings / 01-string-basics / Q11
   ============================================================= */

// ---- QUESTION ----
// If a string is a primitive value, how can it still have methods like toUpperCase()?

// ---- BEKKHA (Bangla) ----
// Method call korar somoy engine temporary ekta String wrapper object
// banay, method chalay, tarpor sei wrapper feled dey - eke autoboxing bole.
// Tai method chole kintu original value primitive-i thake.
// Trap holo: primitive-e property set korle seta ekdom hariye jay,
// karon jei temporary object-e boslo seta sathe sathe destroy hoye jay.

// ---- CODE ----
const plainWord = "soumya";

console.log("typeof plainWord ->", typeof plainWord);
console.log("toUpperCase() ->", plainWord.toUpperCase());
console.log("original ekhono ->", plainWord);

plainWord.customTag = "hello";
console.log("property set korar por ->", plainWord.customTag);
console.log("typeof ekhono ->", typeof plainWord);

// ---- OUTPUT ----
// typeof plainWord -> string
// toUpperCase() -> SOUMYA
// original ekhono -> soumya
// property set korar por -> undefined
// typeof ekhono -> string

// ---- UTTOR (short answer) ----
// Autoboxing: engine temporary wrapper object baniye method chalay, tarpor feled dey.
