/* =============================================================
   08-Strings / 01-string-basics / Q23
   ============================================================= */

// ---- QUESTION ----
// Can you put single and double quotes inside a backtick string without escaping them?

// ---- BEKKHA (Bangla) ----
// Backtick string-e ' ar " duitai sorasori bosano jay, kono escape lage na,
// karon engine shudhu backtick khoje sesh korar jonno.
// Tai quote-bhora text-er jonno template literal shob theke porishkar.
// Trap holo: bhitore abar backtick lagle ba literal ${ lekhte chaile
// backslash diye escape korte-i hobe.

// ---- CODE ----
const mixedQuotes = `She said "it's Soumya's code" loudly`;
const escapedBacktick = `ei ta ekta \` backtick`;
const literalDollarBrace = `literal \${notAVariable} thaklo`;

console.log("mixed quotes ->", mixedQuotes);
console.log("bhitore backtick ->", escapedBacktick);
console.log("literal dollar-brace ->", literalDollarBrace);
console.log("mixed quotes length ->", mixedQuotes.length);

// ---- OUTPUT ----
// mixed quotes -> She said "it's Soumya's code" loudly
// bhitore backtick -> ei ta ekta ` backtick
// literal dollar-brace -> literal ${notAVariable} thaklo
// mixed quotes length -> 36

// ---- UTTOR (short answer) ----
// Ha, ' ar " free-te bose; shudhu backtick ar ${ escape korte hoy.
