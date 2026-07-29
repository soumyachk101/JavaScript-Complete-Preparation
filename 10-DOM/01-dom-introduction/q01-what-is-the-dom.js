/* =============================================================
   10-DOM / 01-dom-introduction / Q01
   ============================================================= */

// ---- QUESTION ----
// What is the DOM, and how is it different from the HTML file you wrote?

// ---- BEKKHA (Bangla) ----
// HTML file holo just text. Browser sei text porhe ekta live object tree
// banay -> setai DOM (Document Object Model).
// JavaScript ei tree-r sathe kotha bole, HTML file-er sathe noy.
// Trap: JS diye kichu change korle HTML file bodlay na, sudhu memory-r
// DOM bodlay. Page refresh korle sob age-r moto hoye jay.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const pageTitleElement = document.getElementById("pageTitle");
  console.log("DOM theke pawa text:", pageTitleElement.textContent);

  pageTitleElement.textContent = "DOM diye bodlano title";
  console.log("Bodlanor por:", pageTitleElement.textContent);
  console.log("HTML file ekhono age-r motoi ache - refresh kore dekho.");
}

// ---- OUTPUT ----
// Browser: page-er boro heading "DOM Practice Page" theke bodle
//          "DOM diye bodlano title" hoye jabe.
// Console: DOM theke pawa text: DOM Practice Page
//          Bodlanor por: DOM diye bodlano title
//          HTML file ekhono age-r motoi ache - refresh kore dekho.

// ---- UTTOR (short answer) ----
// DOM holo HTML-er live object version je-ta browser memory-te banay;
// JS setake bodlay, tomar .html file-take noy.
