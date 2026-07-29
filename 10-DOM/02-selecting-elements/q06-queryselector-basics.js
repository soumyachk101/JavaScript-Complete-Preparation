/* =============================================================
   10-DOM / 02-selecting-elements / Q06
   ============================================================= */

// ---- QUESTION ----
// What is `querySelector` and how is its argument different from `getElementById`?

// ---- BEKKHA (Bangla) ----
// querySelector CSS selector ney - tai "#id", ".class", "tag", sob-i chole.
// Eta PROTHOM match ferot dey, na pele null.
// getElementById-te sudhu id-r nam dite hoy, kintu ekhane "#" LAGBE.
// Trap: "#" bhule gele browser eta-ke tag name mone kore -> null.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const pageTitleElement = document.querySelector("#pageTitle");
  console.log("Id diye:", pageTitleElement.textContent);

  const firstTaskElement = document.querySelector(".task");
  console.log("Class diye (prothom-ta):", firstTaskElement.textContent);

  const firstListElement = document.querySelector("ul");
  console.log("Tag diye:", firstListElement.id);

  console.log("'#' bhule gele:", document.querySelector("pageTitle"));
}

// ---- OUTPUT ----
// Console: Id diye: DOM Practice Page
//          Class diye (prothom-ta): Learn selectors
//          Tag diye: taskList
//          '#' bhule gele: null

// ---- UTTOR (short answer) ----
// querySelector CSS selector ney ar prothom match dey; id-te "#" lagbe.
