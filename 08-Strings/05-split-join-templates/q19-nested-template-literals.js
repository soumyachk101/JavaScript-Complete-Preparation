/* =============================================================
   08-Strings / 05-split-join-templates / Q19
   ============================================================= */

// ---- QUESTION ----
// How can a template literal contain another template literal inside its ${ }?

// ---- BEKKHA (Bangla) ----
// ${ } er bhitore je kono expression choley, ar template literal nijei
// ekta expression - tai bhitore arek backtick string bosano jay.
// Bhalo use case: map() diye list banano, jekhane proti item nijei template.
// Trap: beshi nesting korle line pora kothin hoy, tai variable-e bhenge nin.

// ---- CODE ----
const userName = "Soumya";
const scoreList = [90, 75];

const greetingCard = `Hello ${`dear ${userName}`}, welcome back`;
const scoreReport = `Scores: ${scoreList.map((score) => `[${score}/100]`).join(" ")}`;

console.log("nested greeting :", greetingCard);
console.log("map soho nested :", scoreReport);
console.log("bhenge lekha    :", `Hello ${"dear " + userName}, welcome back`);

// ---- OUTPUT ----
// placeholder

// ---- UTTOR (short answer) ----
// ${ } expression ney, ar template literal nijei expression - tai nesting valid.
