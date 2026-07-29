/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q01
   ============================================================= */

// ---- QUESTION ----
// What is JavaScript, and what kinds of jobs does it actually do inside a program?

// ---- EXPLANATION ----
// JavaScript is a programming language that stores data, runs logic, and
// makes decisions. In the browser, it makes pages interactive; in Node, it
// runs the server. HTML gives structure, CSS gives look, JavaScript gives
// BEHAVIOUR. Common mistake: many students think JS is only a browser thing
// -- it's not, it now runs on servers, mobile apps, and even robots.

// ---- CODE ----
const languageName = "JavaScript";
const jobsItCanDo = [
  "store data in variables",
  "run logic and take decisions",
  "react to user actions",
  "talk to a server over the network",
  "run on a server with Node.js",
];

console.log("Language name:", languageName);
console.log("Total jobs listed:", jobsItCanDo.length);

for (const singleJob of jobsItCanDo) {
  console.log("- " + singleJob);
}

// ---- OUTPUT ----
// Language name: JavaScript
// Total jobs listed: 5
// - store data in variables
// - run logic and take decisions
// - react to user actions
// - talk to a server over the network
// - run on a server with Node.js

// ---- ANSWER ----
// JavaScript is the language of behaviour: it stores data, runs logic, and
// runs in both the browser and the server.
