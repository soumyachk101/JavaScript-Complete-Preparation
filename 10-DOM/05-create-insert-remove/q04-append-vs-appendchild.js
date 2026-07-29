/* =============================================================
   10-DOM / 05-create-insert-remove / Q04
   ============================================================= */

// ---- QUESTION ----
// What is the difference between append and appendChild?

// ---- EXPLANATION ----
// append is the newer one: it accepts strings AND nodes, as many as you like in
// one call, and it returns undefined.
// appendChild is the older one: exactly one node, and it returns that node.
// A string passed to append becomes a text node automatically - it is NOT parsed
// as HTML, so it stays safe.
// Use append for convenience; use appendChild when you want the return value.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const outputBoxElement = document.getElementById("outputBox");

  const boldElement = document.createElement("strong");
  boldElement.textContent = "a node";

  const appendResult = outputBoxElement.append("a plain string, ", boldElement, " and more text");
  console.log("append returns:", appendResult);

  const italicElement = document.createElement("em");
  const appendChildResult = outputBoxElement.appendChild(italicElement);
  console.log("appendChild returns a node:", appendChildResult.tagName);

  outputBoxElement.append("<b>not parsed as HTML</b>");
  console.log("strings from append stay text:", outputBoxElement.querySelectorAll("b").length);
}

// ---- OUTPUT ----
// Browser: the output box gains "a plain string, a node and more text" and then
//          the literal characters <b>not parsed as HTML</b>.
// Console: append returns: undefined
//          appendChild returns a node: EM
//          strings from append stay text: 0

// ---- ANSWER ----
// append takes strings and several nodes and returns undefined; appendChild takes one node and returns it.
