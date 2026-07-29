/* =============================================================
   10-DOM / 01-dom-introduction / Q10
   ============================================================= */

// ---- QUESTION ----
// Why is a <script> tag usually placed at the end of <body>?

// ---- BEKKHA (Bangla) ----
// Browser HTML upor theke niche porhe. Script jodi upore thake, tokhon
// niche-r element gulo ekhono DOM-e ashe ni -> select korle null pabe.
// Sesh-e rakhle sob element ready thake, ar page-o age dekhte pay user.
// Trap: null-er upor property boshale "Cannot set properties of null" error.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const pageTitleElement = document.getElementById("pageTitle");
  console.log("Script body-r sesh-e ache, tai element pawa gelo?", pageTitleElement !== null);

  const missingElement = document.getElementById("elementJaEkhonoNei");
  console.log("Na thakle ki pai:", missingElement);
  console.log("Ekhane .textContent likhle crash korto.");
}

// ---- OUTPUT ----
// Console: Script body-r sesh-e ache, tai element pawa gelo? true
//          Na thakle ki pai: null
//          Ekhane .textContent likhle crash korto.

// ---- UTTOR (short answer) ----
// Body-r sesh-e script rakhle sob element already DOM-e thake, tai null pao na.
