/* =============================================================
   08-Strings / 01-string-basics / Q03
   ============================================================= */

// ---- QUESTION ----
// What does a template literal give you that a normal quoted string does not?

// ---- BEKKHA (Bangla) ----
// Backtick diye lekha string-ke template literal bole, ar tar bhitore
// ${...} likhe direct value bosano jay, alada + lagate hoy na.
// Eta read korte onek sohoj, especially onek variable joda korar somoy.
// Trap holo: normal quote-er bhitore ${name} likhle seta literal text
// hisebe-i thake, value bosbe na.

// ---- CODE ----
const userName = "Soumya";
const courseName = "JavaScript";

const oldStyle = "Hi " + userName + ", welcome to " + courseName;
const templateStyle = `Hi ${userName}, welcome to ${courseName}`;
const notATemplate = "Hi ${userName}";

console.log("plus diye ->", oldStyle);
console.log("template literal diye ->", templateStyle);
console.log("normal quote-e dollar-brace ->", notATemplate);
console.log("duita result same? ->", oldStyle === templateStyle);

// ---- OUTPUT ----
// plus diye -> Hi Soumya, welcome to JavaScript
// template literal diye -> Hi Soumya, welcome to JavaScript
// normal quote-e dollar-brace -> Hi ${userName}
// duita result same? -> true

// ---- UTTOR (short answer) ----
// Backtick-er bhitore ${} diye value bosano jay, normal quote-e ta hoy na.
