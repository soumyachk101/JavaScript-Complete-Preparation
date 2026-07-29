/* =============================================================
   10-DOM / 02-selecting-elements / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you select a single element by its id using `getElementById`?

// ---- BEKKHA (Bangla) ----
// document.getElementById("pageTitle") ekta-i element ferot dey, karon
// ekta page-e id unique hoya uchit.
// Bhitore "#" DEBE NA - sudhu id-r nam.
// Eta sob theke druto selector, ar puro page-e khoje.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const pageTitleElement = document.getElementById("pageTitle");

  console.log("Ki paoa gelo:", pageTitleElement.tagName);
  console.log("Er text:", pageTitleElement.textContent);

  pageTitleElement.textContent = "getElementById kaj korche";

  const wrongWayElement = document.getElementById("#pageTitle");
  console.log("'#' soho dile:", wrongWayElement);
}

// ---- OUTPUT ----
// Browser: heading bodle "getElementById kaj korche" hobe.
// Console: Ki paoa gelo: H1
//          Er text: DOM Practice Page
//          '#' soho dile: null

// ---- UTTOR (short answer) ----
// getElementById("nam") ekta element dey; nam-e "#" deoa jabe na.
