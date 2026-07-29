/* =============================================================
   08-Strings / 01-string-basics / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you build up a string step by step in a loop using the += operator?

// ---- BEKKHA (Bangla) ----
// += mane holo purono value-r sathe notun tukro joda kore abar oi
// variable-e rakha, tai loop-e chalale string bara thake.
// String immutable, tai protibar notun string toiri hoy ar variable
// notun ta point kore.
// Trap holo: const diye declare korle += error dey, ar shuru-te
// variable-ke "" na diye undefined rakhle "undefined" text dhuke jay.

// ---- CODE ----
const wordList = ["JavaScript", "is", "fun"];
let sentenceBuilder = "";

for (const singleWord of wordList) {
  sentenceBuilder += singleWord + " ";
  console.log("ekhon obostha ->", JSON.stringify(sentenceBuilder));
}

console.log("trim korar por ->", sentenceBuilder.trim());

let brokenBuilder;
brokenBuilder += "start";
console.log("initialize na korle ->", brokenBuilder);

// ---- OUTPUT ----
// ekhon obostha -> "JavaScript "
// ekhon obostha -> "JavaScript is "
// ekhon obostha -> "JavaScript is fun "
// trim korar por -> JavaScript is fun
// initialize na korle -> undefinedstart

// ---- UTTOR (short answer) ----
// += purono string-er sathe joda kore rakhe; shuru-te "" diye init korte hoy.
