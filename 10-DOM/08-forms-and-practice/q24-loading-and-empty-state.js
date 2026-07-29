/* =============================================================
   10-DOM / 08-forms-and-practice / Q24
   ============================================================= */

// ---- QUESTION ----
// How do you show a loading message and an "nothing found" message for a list?

// ---- EXPLANATION ----
// A filtered list has three states, not one: busy, empty, and has results.
// Beginners only build the third and the user stares at a blank box wondering
// whether it broke.
// Keep a hidden `#loadingState` and `#emptyState` in the HTML and flip the
// `.hidden` class on them, so the strings live in the markup, not in JS.
// Show the empty state only AFTER the work finishes, never while still loading.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const loadingStateElement = document.getElementById("loadingState");
  const emptyStateElement = document.getElementById("emptyState");
  const itemListElement = document.getElementById("itemList");
  const allListItems = itemListElement.querySelectorAll("li");

  function searchFor(query) {
    loadingStateElement.classList.remove("hidden");
    emptyStateElement.classList.add("hidden");
    console.log("state: loading");

    setTimeout(function () {
      let visibleCount = 0;
      allListItems.forEach(function (currentListItem) {
        const matches = currentListItem.textContent.toLowerCase().includes(query);
        currentListItem.classList.toggle("hidden", !matches);
        if (matches) { visibleCount = visibleCount + 1; }
      });

      loadingStateElement.classList.add("hidden");
      emptyStateElement.classList.toggle("hidden", visibleCount > 0);
      console.log("state:", visibleCount === 0 ? "empty" : "results (" + visibleCount + ")");
    }, 400);
  }

  searchFor("zzz");
}

// ---- OUTPUT ----
// Browser: "Searching..." appears for a moment, then the whole fruit list
//          hides and "Nothing matched." shows instead.
// Console: state: loading
//          state: empty

// ---- ANSWER ----
// Model three states — loading, empty, results — and toggle `.hidden` on a holder for each.
