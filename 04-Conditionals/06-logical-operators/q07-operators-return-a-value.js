/* =============================================================
   04-Conditionals / 06-logical-operators / Q07
   ============================================================= */

// ---- QUESTION ----
// Do `&&` and `||` always return `true` or `false`? Show what value each
// operator actually hands back.

// ---- BEKKHA (Bangla) ----
// JS-e && ar || boolean banay na, tara ekta operand-er value return kore.
// && : bam pash falsy hole bam pash-er value, na hole dan pash-er value.
// || : bam pash truthy hole bam pash-er value, na hole dan pash-er value.
// Tai typeof dekhle string, number, null - je kono type ashte pare.

// ---- CODE ----
console.log("'hello' && 'world' =", "hello" && "world");
console.log("0 && 'world'       =", 0 && "world");
console.log("null && 'world'    =", null && "world");

console.log("'' || 'fallback'    =", "" || "fallback");
console.log("'set' || 'fallback' =", "set" || "fallback");
console.log("0 || 42             =", 0 || 42);

const andResult = "hello" && "world";
const orResult = 0 || 42;
console.log("typeof andResult =", typeof andResult);
console.log("typeof orResult  =", typeof orResult);

// Boolean lagle nije convert koro
console.log("Boolean(0 && 'world') =", Boolean(0 && "world"));

// ---- OUTPUT ----
// TO_FILL

// ---- UTTOR (short answer) ----
// && ar || boolean noy, operand-er value return kore.
// Pakka boolean lagle Boolean(...) ba !! use koro.
