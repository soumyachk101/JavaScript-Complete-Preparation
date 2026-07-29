/* =============================================================
   08-Strings / 06-regex-basics / Q11
   ============================================================= */

// ---- QUESTION ----
// How do ranges like [a-z0-9] work inside a character class?

// ---- EXPLANATION ----
// Inside a class, a dash defines a range: [a-z] means all lowercase
// letters, [0-9] means all digits. You can combine multiple ranges in one
// class — [a-z0-9].
// Ranges work by character CODE, so [a-z] does not include uppercase
// letters; if you need those too, write [a-zA-Z0-9].
// Trap: writing a reversed range [z-a] gives a SyntaxError — the start
// must be smaller than the end.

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
// [a-z0-9]     -> ["b","7","z","9"]
// [a-zA-Z0-9]  -> ["A","b","7","Z","z","9"]
// [A-Z] only   -> ["A","Z"]
// dash at end is literal -> ["b","-","z"]
// reversed range -> error name: SyntaxError

// ---- ANSWER ----
// [a-z0-9] matches any one character from those ranges; a reversed range throws a SyntaxError.
