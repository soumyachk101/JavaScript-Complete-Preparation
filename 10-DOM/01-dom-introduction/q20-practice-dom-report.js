/* =============================================================
   10-DOM / 01-dom-introduction / Q20
   ============================================================= */

// ---- QUESTION ----
// PRACTICE: Print a small report of the page - total elements, number of
// list items, number of buttons, and show it inside #outputBox.

// ---- BEKKHA (Bangla) ----
// Ekhane ek sathe kaje lagbe: document, selector, textContent ar tree count.
// "*" selector page-er SOB element dhore - tai total count paoa jay.
// Trap: report-ta innerHTML na diye textContent diye boshacchi, karon
// eta sudhu text - textContent-i safe ar druto.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const totalElementCount = document.querySelectorAll("*").length;
  const listItemCount = document.querySelectorAll("li").length;
  const buttonCount = document.querySelectorAll("button").length;

  const reportText =
    "Total element: " + totalElementCount +
    " | list item: " + listItemCount +
    " | button: " + buttonCount;

  const outputBoxElement = document.getElementById("outputBox");
  outputBoxElement.textContent = reportText;

  console.log(reportText);
  console.log("Page-er root:", document.documentElement.tagName);
}

// ---- OUTPUT ----
// Browser: #outputBox-e dekhabe -
//          Total element: 62 | list item: 3 | button: 9
// Console: ek-i line, tarpor "Page-er root: HTML"
// (Sonkha gulo tomar index.html onujayi olpo alada hote pare.)

// ---- UTTOR (short answer) ----
// querySelectorAll("*") diye count nao, textContent diye report boshao.
