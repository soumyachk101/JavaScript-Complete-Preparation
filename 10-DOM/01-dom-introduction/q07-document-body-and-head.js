/* =============================================================
   10-DOM / 01-dom-introduction / Q07
   ============================================================= */

// ---- QUESTION ----
// What are `document.body` and `document.head`, and when can `document.body` be null?

// ---- EXPLANATION ----
// document.body and document.head are ready-made shortcuts - no need to
// select them separately.
// But if the script is in <head> without defer, the body hasn't been
// parsed yet -> document.body will be null.
// So put the script at the end of <body>, or use defer.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  console.log("body tag:", document.body.tagName);
  console.log("head tag:", document.head.tagName);
  console.log("body's children count:", document.body.children.length);

  document.body.style.backgroundColor = "#f7f7f7";
  console.log("body's background changed.");
}

// ---- OUTPUT ----
// Browser: the whole page's background turns light gray.
// Console: body tag: BODY
//          head tag: HEAD
//          body's children count: around 25
//          body's background changed.

// ---- ANSWER ----
// body and head are shortcut properties; if the script is in head, body might still be null.
