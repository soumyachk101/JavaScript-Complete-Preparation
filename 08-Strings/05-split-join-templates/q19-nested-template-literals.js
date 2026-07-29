/* =============================================================
   08-Strings / 05-split-join-templates / Q19
   ============================================================= */

// ---- QUESTION ----
// How can a template literal contain another template literal inside its ${ }?

// ---- EXPLANATION ----
// Any expression works inside ${ }, and a template literal is itself an
// expression — so you can put another backtick string inside it.
// A good use case: building a list with map(), where each item is itself a template.
// Trap: too much nesting makes the line hard to read, so break it into variables.

// ---- CODE ----
const userName = "Soumya";
const scoreList = [90, 75];

const greetingCard = `Hello ${`dear ${userName}`}, welcome back`;
const scoreReport = `Scores: ${scoreList.map((score) => `[${score}/100]`).join(" ")}`;

console.log("nested greeting :", greetingCard);
console.log("nested with map :", scoreReport);
console.log("without nesting    :", `Hello ${"dear " + userName}, welcome back`);

// ---- OUTPUT ----
// nested greeting : Hello dear Soumya, welcome back
// nested with map : Scores: [90/100] [75/100]
// without nesting    : Hello dear Soumya, welcome back

// ---- ANSWER ----
// ${ } accepts an expression, and a template literal is itself an expression — so nesting is valid.
