/* =============================================================
   10-DOM / 01-dom-introduction / Q02
   ============================================================= */

// ---- QUESTION ----
// What is the `document` object and what kind of information does it hold?

// ---- BEKKHA (Bangla) ----
// `document` holo puro page-er entry point object. Etar bhitor diye
// tumi je kono element khunjte paro, banate paro, bodlate paro.
// Er kichu ready-made property ache: title, URL, body, head.
// Trap: `document` sudhu browser-e ache, plain Node.js-e nei - tai guard lage.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  console.log("document er type:", typeof document);
  console.log("Page title:", document.title);
  console.log("Page URL:", document.URL);
  console.log("body ache?", document.body !== null);
  console.log("head ache?", document.head !== null);

  document.title = "Notun Tab Title";
  console.log("Bodlanor por title:", document.title);
}

// ---- OUTPUT ----
// Browser: browser tab-er nam bodle "Notun Tab Title" hoye jabe.
// Console: document er type: object
//          Page title: 10-DOM / 01-dom-introduction
//          Page URL: file:///.../index.html
//          body ache? true
//          head ache? true
//          Bodlanor por title: Notun Tab Title

// ---- UTTOR (short answer) ----
// `document` holo puro page-take represent kora object - sob DOM kaj
// ekhan theke shuru hoy.
