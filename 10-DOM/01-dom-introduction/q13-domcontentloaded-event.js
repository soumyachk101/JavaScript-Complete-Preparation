/* =============================================================
   10-DOM / 01-dom-introduction / Q13
   ============================================================= */

// ---- QUESTION ----
// What is the `DOMContentLoaded` event and when does it fire?

// ---- BEKKHA (Bangla) ----
// DOMContentLoaded fire hoy jokhon HTML puro parse hoye DOM tree toiri
// hoye jay - image/CSS load-er jonno opekkha kore na.
// Script <head>-e rakhte holeo, ei event-er bhitore code likhle safe.
// Trap: event already fire hoye gele porer listener ar chole na - tai
// document.readyState check kora bhalo.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  console.log("Script chalu holo. readyState:", document.readyState);

  document.addEventListener("DOMContentLoaded", function () {
    console.log("DOMContentLoaded fire holo!");
  });

  if (document.readyState !== "loading") {
    console.log("DOM already ready - tai upor-er listener ar nao chalte pare.");
  }
}

// ---- OUTPUT ----
// Console: Script chalu holo. readyState: interactive
//          DOM already ready - tai upor-er listener ar nao chalte pare.
// (Script-ta jodi <head>-e thakto, tokhon "DOMContentLoaded fire holo!" dekhte pete.)

// ---- UTTOR (short answer) ----
// DOMContentLoaded = HTML parse sesh, DOM ready - image-er jonno wait kore na.
