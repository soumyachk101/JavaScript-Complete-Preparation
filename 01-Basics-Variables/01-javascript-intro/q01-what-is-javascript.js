/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q01
   ============================================================= */

// ---- QUESTION ----
// What is JavaScript, and what kinds of jobs does it actually do inside a program?

// ---- BEKKHA (Bangla) ----
// JavaScript ekta programming language ja data rakhe, logic chalay ar
// decision ney. Browser-e eta page-ke interactive kore, Node-e eta server
// chalay. HTML structure dey, CSS look dey, JavaScript BEHAVIOUR dey.
// Common bhul: onek student bhabe JS sudhu browser-er jinis -- ta noy,
// ekhon eta server, mobile app, emonki robot-eo chole.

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

// ---- UTTOR (short answer) ----
// JavaScript holo behaviour-er language: data rakhe, logic chalay, ar
// browser + server dui jaygatei chole.
