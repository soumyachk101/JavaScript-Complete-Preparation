/* =============================================================
   10-DOM / 02-selecting-elements / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you use combined CSS selectors (descendant, child, group, pseudo-class) in querySelectorAll?

// ---- BEKKHA (Bangla) ----
// querySelectorAll-e purno CSS selector power ache:
// "ul li" (descendant), "ul > li" (direct child), "h1, h2" (group),
// "li:first-child", "li:not(.done)".
// Eta code chhoto kore - loop kore filter korar dorkar kome jay.
// Trap: beshi lomba selector porhte kothin ar HTML bodlale bhenge jay.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  console.log("ul-er bhitorer sob li:", document.querySelectorAll("ul li").length);
  console.log("Direct child li:", document.querySelectorAll("#taskList > li").length);
  console.log("h1 ar h2 mile:", document.querySelectorAll("h1, h2").length);
  console.log("Prothom li:", document.querySelector("#taskList li:first-child").textContent);
  console.log("Sesh li:", document.querySelector("#taskList li:last-child").textContent);
  console.log("done class chhara li:", document.querySelectorAll("#taskList li:not(.done)").length);
}

// ---- OUTPUT ----
// Console: ul-er bhitorer sob li: 3
//          Direct child li: 3
//          h1 ar h2 mile: 8 (kachakachi)
//          Prothom li: Learn selectors
//          Sesh li: Build a todo app
//          done class chhara li: 3

// ---- UTTOR (short answer) ----
// Puro CSS selector syntax querySelectorAll-e chole - ">", ",", ":not()" sob.
