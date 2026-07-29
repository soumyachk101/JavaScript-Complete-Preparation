/* =============================================================
   10-DOM / 01-dom-introduction / Q09
   ============================================================= */

// ---- QUESTION ----
// What is the difference between `console.log(element)` and `console.dir(element)`?

// ---- EXPLANATION ----
// console.log shows an element like HTML (tag, attributes).
// console.dir shows that same element like a JavaScript object - listing all properties.
// When debugging and looking for a property, console.dir is far more useful.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const demoLinkElement = document.getElementById("demoLink");

  console.log("with log:", demoLinkElement);
  console.dir(demoLinkElement);

  console.log("href property:", demoLinkElement.href);
  console.log("which constructor:", demoLinkElement.constructor.name);
}

// ---- OUTPUT ----
// Console: with log: <a id="demoLink" href="https://example.com">Example link</a>
//          (then an expandable object tree - HTMLAnchorElement)
//          href property: https://example.com/
//          which constructor: HTMLAnchorElement

// ---- ANSWER ----
// log = HTML view, dir = JavaScript object view (for finding properties).
