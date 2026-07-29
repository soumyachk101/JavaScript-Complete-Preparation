/* =============================================================
   12-ES6-Features / 03-template-literals / Q02
   ============================================================= */

// ---- QUESTION ----
// How does the ${...} placeholder inject a value into a template literal?

// ---- EXPLANATION ----
// Inside backticks, ${...} marks a hole: JavaScript evaluates whatever is
// between the braces, converts the result to a string, and drops it in place.
// Anything that produces a value works - a variable, a property lookup, a
// number - and non-string values are converted for you.
// This was added so the text and the values can be read in the same order you
// would speak them, instead of being cut up by + signs.
// The trap is forgetting the dollar sign; {name} alone is just literal braces.

// ---- CODE ----
const firstName = "Ada";
const lastName = "Lovelace";
const yearBorn = 1815;
const employee = { title: "engineer", team: "analytics" };

console.log(`Full name: ${firstName} ${lastName}`);
console.log(`Number converted to text: ${yearBorn}`);
console.log(`Property lookup: ${employee.title} on the ${employee.team} team`);
console.log(`Two placeholders touching: ${firstName}${lastName}`);
console.log(`Missing dollar sign stays literal: {firstName}`);

// ---- OUTPUT ----
// Full name: Ada Lovelace
// Number converted to text: 1815
// Property lookup: engineer on the analytics team
// Two placeholders touching: AdaLovelace
// Missing dollar sign stays literal: {firstName}

// ---- ANSWER ----
// ${...} evaluates the expression inside it and splices the string form of the
// result into the surrounding text.
