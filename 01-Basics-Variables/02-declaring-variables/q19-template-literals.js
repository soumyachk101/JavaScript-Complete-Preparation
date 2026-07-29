/* =============================================================
   01-Basics-Variables / 02-declaring-variables / Q19
   ============================================================= */

// ---- QUESTION ----
// What is a template literal and why is it better than joining strings with +?

// ---- EXPLANATION ----
// A template literal uses backticks instead of quotes and lets you drop any
// expression inside ${ }. It also keeps real line breaks, so multi-line text
// needs no \n.
// Compared to "Hello " + name + ", you are " + age it is shorter, has fewer
// quote-and-plus mistakes, and converts values to string automatically.

// ---- CODE ----
const userName = "Soumya";
const userAge = 25;

const withPlus = "Hello " + userName + ", you are " + userAge + " years old";
const withTemplate = `Hello ${userName}, you are ${userAge} years old`;

console.log(withPlus);
console.log(withTemplate);

// Expressions work inside ${ } too:
console.log(`Next year you will be ${userAge + 1}`);

// Multi-line without \n:
console.log(`Invoice
  Name: ${userName}
  Age : ${userAge}`);

// ---- OUTPUT ----
// Hello Soumya, you are 25 years old
// Hello Soumya, you are 25 years old
// Next year you will be 26
// Invoice
//   Name: Soumya
//   Age : 25

// ---- ANSWER ----
// Backtick strings with ${ } interpolation - shorter, safer and multi-line
// friendly.
