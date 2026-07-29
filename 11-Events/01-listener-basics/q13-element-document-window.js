/* =============================================================
   11-Events / 01-listener-basics / Q13
   ============================================================= */

// ---- QUESTION ----
// What is the difference between putting a listener on an element, on
// `document` and on `window`?

// ---- EXPLANATION ----
// Most events bubble upwards from the element to document and then to
// window, so a listener higher up hears clicks from everything below it.
// An element listener is precise and easy to reason about.
// A document listener is the usual place for delegation and shortcuts.
// A window listener is for page level events such as resize and scroll.
// The trap is putting page wide handlers on an element and wondering why
// clicks elsewhere never reach them.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const scopeButton = document.getElementById("scopeButton");

  scopeButton.addEventListener("click", function () {
    console.log("1 element listener heard the click");
  });

  document.addEventListener("click", function () {
    console.log("2 document listener heard the same click");
  });

  window.addEventListener("click", function () {
    console.log("3 window listener heard it last");
  });

  scopeButton.click();
}

// ---- OUTPUT ----
// Browser: clicking the Scope button logs three lines from three levels.
// Console: 1 element listener heard the click
//          2 document listener heard the same click
//          3 window listener heard it last

// ---- ANSWER ----
// The same bubbling click reaches element, then document, then window; pick
// the level that matches how wide the behaviour should be.
