/* =============================================================
   10-DOM / 01-dom-introduction / Q11
   ============================================================= */

// ---- QUESTION ----
// What does the `defer` attribute on a <script> tag do?

// ---- EXPLANATION ----
// <script defer src="..."> means: the file downloads alongside HTML
// parsing, but RUNS only after the entire HTML has finished parsing.
// So even placing the script in <head> still gives access to every element.
// Bonus: multiple defer scripts run in the order they're written.
// Trap: defer only works on an external src script, not on an inline script.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const currentScriptTag = document.querySelector("script[src]");
  console.log("Was a script tag found?", currentScriptTag !== null);
  console.log("Is defer on?", currentScriptTag.defer);
  console.log("readyState right now:", document.readyState);
  console.log("With defer, readyState becomes 'interactive' - the DOM is ready.");
}

// ---- OUTPUT ----
// Console: Was a script tag found? true
//          Is defer on? false   (our index.html doesn't write defer)
//          readyState right now: interactive
//          With defer, readyState becomes 'interactive' - the DOM is ready.
// Try: add <script defer src="..."> in index.html and check, the output stays the same.

// ---- ANSWER ----
// defer = download now, run after HTML parsing - so it's safe even in head.
