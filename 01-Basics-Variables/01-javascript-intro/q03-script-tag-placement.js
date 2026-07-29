/* =============================================================
   01-Basics-Variables / 01-javascript-intro / Q03
   ============================================================= */

// ---- QUESTION ----
// Why does a plain <script> tag placed in the <head> often fail to find page
// elements, while the same script at the end of <body> works?

// ---- EXPLANATION ----
// The browser parses HTML from top to bottom. A plain script placed in the
// head runs right away, while the body's elements are NOT yet created --
// so looking for an element gives null. If placed at the end of the body,
// all elements already exist by then. Here we simulate that order in Node
// (there's no browser) so it's clear the problem is timing, not the code.

// ---- CODE ----
const pageElementsLoaded = [];

function runScriptAt(placementName) {
  const foundElement = pageElementsLoaded.includes("heading")
    ? "heading element"
    : null;
  console.log(placementName + " -> found:", foundElement);
}

runScriptAt("script in <head>");
pageElementsLoaded.push("heading");
console.log("browser finished parsing <body>");
runScriptAt("script at end of <body>");

// ---- OUTPUT ----
// script in <head> -> found: null
// browser finished parsing <body>
// script at end of <body> -> found: heading element

// ---- ANSWER ----
// A script in the head runs BEFORE the element is created, so it gets null;
// placed at the end of the body, the element is already ready.
