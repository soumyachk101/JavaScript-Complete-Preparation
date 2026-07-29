/* =============================================================
   10-DOM / 01-dom-introduction / Q07
   ============================================================= */

// ---- QUESTION ----
// What are `document.body` and `document.head`, and when can `document.body` be null?

// ---- BEKKHA (Bangla) ----
// document.body ar document.head holo ready-made shortcut - alada kore
// select korte hoy na.
// Kintu script jodi <head>-e thake ar defer na thake, tokhon body ekhono
// parse hoy ni -> document.body null hobe.
// Tai script <body>-r sesh-e rakho, ba defer use koro.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  console.log("body tag:", document.body.tagName);
  console.log("head tag:", document.head.tagName);
  console.log("body-r children count:", document.body.children.length);

  document.body.style.backgroundColor = "#f7f7f7";
  console.log("body-r background bodle gelo.");
}

// ---- OUTPUT ----
// Browser: puro page-er background halka ash-color hoye jabe.
// Console: body tag: BODY
//          head tag: HEAD
//          body-r children count: 25-er kachakachi
//          body-r background bodle gelo.

// ---- UTTOR (short answer) ----
// body ar head shortcut property; script head-e thakle body ekhono null
// hote pare.
