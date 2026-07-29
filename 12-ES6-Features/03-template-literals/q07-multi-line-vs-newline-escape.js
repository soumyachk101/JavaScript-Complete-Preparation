/* =============================================================
   12-ES6-Features / 03-template-literals / Q07
   ============================================================= */

// ---- QUESTION ----
// How does a multi-line template literal compare with a quoted string that uses
// \n escapes?

// ---- EXPLANATION ----
// Inside backticks, a real line break in the source becomes a real newline in
// the string, so the code looks like the output it produces.
// A quoted string cannot span lines, so the old way was "\n" escapes or a chain
// of concatenations, both of which hide the actual shape of the text.
// Both approaches produce the same characters - the difference is only in how
// the source reads.
// The trap is that every line break you type is kept, including the one right
// after the opening backtick.

// ---- CODE ----
const oldWay = "Report header\nRow one\nRow two";
const newWay = `Report header
Row one
Row two`;

console.log("identical strings:", oldWay === newWay);
console.log("escaped form:", JSON.stringify(newWay));
console.log("printed form:");
console.log(newWay);

const leadingBreak = `
starts with a newline`;
console.log("leading break kept:", JSON.stringify(leadingBreak));

// ---- OUTPUT ----
// identical strings: true
// escaped form: "Report header\nRow one\nRow two"
// printed form:
// Report header
// Row one
// Row two
// leading break kept: "\nstarts with a newline"

// ---- ANSWER ----
// A line break typed inside backticks is a real newline, so multi-line
// templates replace \n escapes and read like the finished text.
