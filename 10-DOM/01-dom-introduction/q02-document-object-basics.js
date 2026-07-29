/* =============================================================
   10-DOM / 01-dom-introduction / Q02
   ============================================================= */

// ---- QUESTION ----
// What is the `document` object and what kind of information does it hold?

// ---- EXPLANATION ----
// `document` is the entry point object for the whole page. Through it, you
// can find, create, or change any element.
// It has some ready-made properties: title, URL, body, head.
// Trap: `document` only exists in the browser, not in plain Node.js — so a
// guard is needed.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  console.log("type of document:", typeof document);
  console.log("Page title:", document.title);
  console.log("Page URL:", document.URL);
  console.log("has body?", document.body !== null);
  console.log("has head?", document.head !== null);

  document.title = "New Tab Title";
  console.log("title after change:", document.title);
}

// ---- OUTPUT ----
// Browser: the browser tab's name changes to "New Tab Title".
// Console: type of document: object
//          Page title: 10-DOM / 01-dom-introduction
//          Page URL: file:///.../index.html
//          has body? true
//          has head? true
//          title after change: New Tab Title

// ---- ANSWER ----
// `document` is the object representing the whole page - all DOM work starts from here.
