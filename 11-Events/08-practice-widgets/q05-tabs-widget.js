/* =============================================================
   11-Events / 08-practice-widgets / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you build a tabs widget where clicking a tab shows only its panel?

// ---- EXPLANATION ----
// One delegated listener on the tab button container reads data-tab from the
// clicked button, then loops every panel and shows only the one whose
// data-tab-panel matches, hiding the rest.
// The active tab button also gets a class toggle so styling can highlight it,
// kept in sync with the panel that is currently visible.
// The trap is forgetting to hide the previously active panel - without
// clearing every panel first, two panels can end up visible at once.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const tabList = document.getElementById("tabList");
  const tabPanels = document.getElementById("tabPanels");

  tabList.addEventListener("click", function (clickEvent) {
    const tabButton = clickEvent.target.closest(".tab-button");
    if (tabButton === null) {
      return;
    }
    const selectedTab = tabButton.dataset.tab;

    tabList.querySelectorAll(".tab-button").forEach(function (button) {
      button.classList.toggle("active", button === tabButton);
    });
    tabPanels.querySelectorAll(".tab-panel").forEach(function (panel) {
      panel.classList.toggle("hidden", panel.dataset.tabPanel !== selectedTab);
    });
    console.log("showing panel:", selectedTab);
  });

  tabList.querySelector('[data-tab="two"]').click();
}

// ---- OUTPUT ----
// Browser: clicking "Two" hides panel one and shows panel two only.
// Console: showing panel: two

// ---- ANSWER ----
// Delegate the click, read data-tab, then show only the matching panel while
// hiding every other one in the same pass.
