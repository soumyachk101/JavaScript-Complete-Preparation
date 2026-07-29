/* =============================================================
   12-ES6-Features / 03-template-literals / Q12
   ============================================================= */

// ---- QUESTION ----
// How do you put a literal backtick or a literal ${ inside a template literal?

// ---- EXPLANATION ----
// Two sequences are special inside backticks: the closing backtick itself and
// the ${ that opens a placeholder. Escape either one with a backslash - \` and
// \${ - and it becomes plain text.
// This comes up constantly when a program prints code samples, shell snippets
// or documentation about template literals.
// A lone dollar sign is not special, so prices and shell-free text need no
// escaping at all.
// The trap is a forgotten backslash before ${: the engine then tries to
// evaluate an identifier that does not exist and throws a ReferenceError.

// ---- CODE ----
const codeSample = `Use \`backticks\` to open a template literal`;
const docLine = `Write \${expression} to interpolate a value`;
const priceNote = `A lone $ is ordinary text, as in 5$ or $5`;

console.log(codeSample);
console.log(docLine);
console.log(priceNote);

const amount = 99;
console.log(`escaped vs live: \${amount} prints the syntax, ${amount} prints the value`);

try {
  console.log(eval("`missing backslash: ${notDefinedAnywhere}`"));
} catch (error) {
  console.log("unescaped placeholder failed:", error.constructor.name, "-", error.message);
}

// ---- OUTPUT ----
// Use `backticks` to open a template literal
// Write ${expression} to interpolate a value
// A lone $ is ordinary text, as in 5$ or $5
// escaped vs live: ${amount} prints the syntax, 99 prints the value
// unescaped placeholder failed: ReferenceError - notDefinedAnywhere is not defined

// ---- ANSWER ----
// Escape them with a backslash: \` for a backtick and \${ for a literal
// placeholder opener; a lone $ needs nothing.
