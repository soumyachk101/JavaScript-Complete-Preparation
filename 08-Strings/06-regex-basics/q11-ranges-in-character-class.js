/* =============================================================
   08-Strings / 06-regex-basics / Q11
   ============================================================= */

// ---- QUESTION ----
// How do ranges like [a-z0-9] work inside a character class?

// ---- BEKKHA (Bangla) ----
// Class-er bhitor dash diye range dewa jay: [a-z] mane choto haater
// shob letter, [0-9] mane shob digit. Ekadhik range ek class-e mishano
// jay - [a-z0-9].
// Range character CODE onujayi cholе, tai [a-z] boro haater letter dhore na;
// dorkar hole [a-zA-Z0-9] likhte hobe.
// Trap: ulto range [z-a] likhle SyntaxError - shuru chhoto, shesh boro hote hobe.

// ---- CODE ----
const codeText = "Ab7-Zz9!";

console.log("[a-z0-9]     ->", JSON.stringify(codeText.match(/[a-z0-9]/g)));
console.log("[a-zA-Z0-9]  ->", JSON.stringify(codeText.match(/[a-zA-Z0-9]/g)));
console.log("[A-Z] only   ->", JSON.stringify(codeText.match(/[A-Z]/g)));
console.log("dash at end is literal ->", JSON.stringify(codeText.match(/[a-z-]/g)));

try {
  new RegExp("[z-a]");
} catch (err) {
  console.log("reversed range -> error name:", err.name);
}

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// [a-z0-9] mane oi range-gulor jekono ek character; ulto range dile SyntaxError.
