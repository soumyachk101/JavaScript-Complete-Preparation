/* =============================================================
   10-DOM / 01-dom-introduction / Q03
   ============================================================= */

// ---- QUESTION ----
// What is the difference between `window` and `document`?

// ---- BEKKHA (Bangla) ----
// `window` holo puro browser tab (global object) - er bhitore alert,
// setTimeout, location, localStorage sob ache.
// `document` holo sei window-er bhitorer page content.
// Mane: document holo window-er ekta property (window.document).
// Trap: global variable-o window-e boshe, tai nam collision hote pare.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  console.log("window.document ar document ki ek?", window.document === document);
  console.log("Window-er width:", window.innerWidth);
  console.log("Page-er element count:", document.getElementsByTagName("*").length);
  console.log("setTimeout window-e ache?", typeof window.setTimeout);
  console.log("setTimeout document-e ache?", typeof document.setTimeout);
}

// ---- OUTPUT ----
// Console: window.document ar document ki ek? true
//          Window-er width: 1280 (tomar screen onujayi)
//          Page-er element count: 60-er kachakachi
//          setTimeout window-e ache? function
//          setTimeout document-e ache? undefined

// ---- UTTOR (short answer) ----
// window = puro browser tab, document = sei tab-er bhitorer page.
