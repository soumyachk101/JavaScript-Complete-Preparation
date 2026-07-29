/* =============================================================
   10-DOM / 02-selecting-elements / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you select all elements of a given tag name, like every <li>?

// ---- BEKKHA (Bangla) ----
// document.getElementsByTagName("li") sob <li> dey, live HTMLCollection hishebe.
// "*" dile page-er SOB element pao - element count-er jonno kaje lage.
// Eta element-er upor-eo call kora jay: someElement.getElementsByTagName("li")
// -> tokhon sudhu sei element-er bhitore khoje.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const allListItemCollection = document.getElementsByTagName("li");
  console.log("Page-e li koyta:", allListItemCollection.length);

  const allButtonCollection = document.getElementsByTagName("button");
  console.log("Button koyta:", allButtonCollection.length);

  const everyElementCollection = document.getElementsByTagName("*");
  console.log("Sob element:", everyElementCollection.length);

  console.log("Prothom button-er text:", allButtonCollection[0].textContent);
}

// ---- OUTPUT ----
// Console: Page-e li koyta: 3
//          Button koyta: 9
//          Sob element: 62 (kachakachi)
//          Prothom button-er text: Add task

// ---- UTTOR (short answer) ----
// getElementsByTagName("li") oi tag-er sob element-er live collection dey.
