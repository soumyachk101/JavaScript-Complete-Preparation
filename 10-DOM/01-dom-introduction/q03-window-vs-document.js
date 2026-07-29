/* =============================================================
   10-DOM / 01-dom-introduction / Q03
   ============================================================= */

// ---- QUESTION ----
// What is the difference between `window` and `document`?

// ---- EXPLANATION ----
// `window` is the entire browser tab (the global object) — it contains
// alert, setTimeout, location, localStorage, and more.
// `document` is the page content inside that window.
// In other words: document is a property of window (window.document).
// Trap: global variables also sit on window, so name collisions can happen.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  console.log("are window.document and document the same?", window.document === document);
  console.log("window's width:", window.innerWidth);
  console.log("element count on the page:", document.getElementsByTagName("*").length);
  console.log("does setTimeout exist on window?", typeof window.setTimeout);
  console.log("does setTimeout exist on document?", typeof document.setTimeout);
}

// ---- OUTPUT ----
// Console: are window.document and document the same? true
//          window's width: 1280 (depends on your screen)
//          element count on the page: around 60
//          does setTimeout exist on window? function
//          does setTimeout exist on document? undefined

// ---- ANSWER ----
// window = the whole browser tab, document = the page inside that tab.
