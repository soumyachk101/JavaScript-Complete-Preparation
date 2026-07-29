/* =============================================================
   10-DOM / 08-forms-and-practice / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you build a tab switcher where only one panel is visible?

// ---- EXPLANATION ----
// The pattern is "reset everything, then set the one" — hide every panel and
// unmark every button first, then show the chosen panel and mark its button.
// Trying to only undo the previously active tab means tracking extra state
// and getting it wrong.
// Link a button to its panel with a `data-tab` attribute holding the panel's
// id; read it with `dataset.tab`. No fragile index arithmetic.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const allTabButtons = document.querySelectorAll(".tab-button");
  const allTabPanels = document.querySelectorAll(".tab-panel");

  function showTab(panelId) {
    allTabPanels.forEach(function (tabPanel) {
      tabPanel.classList.toggle("hidden", tabPanel.id !== panelId);
    });
    allTabButtons.forEach(function (tabButton) {
      tabButton.classList.toggle("active", tabButton.dataset.tab === panelId);
    });
    console.log("showing:", panelId);
  }

  allTabButtons.forEach(function (tabButton) {
    tabButton.addEventListener("click", function (clickEvent) {
      showTab(clickEvent.currentTarget.dataset.tab);
    });
  });

  document.querySelector('[data-tab="tabBilling"]').click();
}

// ---- OUTPUT ----
// Browser: the Billing panel is the only one visible and the Billing button
//          is highlighted; clicking another tab swaps both.
// Console: showing: tabBilling

// ---- ANSWER ----
// Hide all panels and unmark all buttons, then show the one named by `dataset.tab`.
