/* =============================================================
   08-Strings / 01-string-basics / Q23
   ============================================================= */

// ---- QUESTION ----
// Can you put single and double quotes inside a backtick string without escaping them?

// ---- EXPLANATION ----
// Inside a backtick string, both ' and " can be used directly with no
// escaping needed, because the engine only looks for a backtick to end the string.
// That makes template literals the cleanest choice for quote-heavy text.
// The trap is that if you need a literal backtick inside, or want to write
// a literal ${ without it being treated as an expression, you must escape
// it with a backslash.

// ---- CODE ----
const mixedQuotes = `She said "it's Soumya's code" loudly`;
const escapedBacktick = `this is a \` backtick`;
const literalDollarBrace = `literal \${notAVariable} stayed as-is`;

console.log("mixed quotes ->", mixedQuotes);
console.log("backtick inside ->", escapedBacktick);
console.log("literal dollar-brace ->", literalDollarBrace);
console.log("mixed quotes length ->", mixedQuotes.length);

// ---- OUTPUT ----
// mixed quotes -> She said "it's Soumya's code" loudly
// backtick inside -> this is a ` backtick
// literal dollar-brace -> literal ${notAVariable} stayed as-is
// mixed quotes length -> 36

// ---- ANSWER ----
// Yes, ' and " sit freely; only the backtick and ${ need escaping.
