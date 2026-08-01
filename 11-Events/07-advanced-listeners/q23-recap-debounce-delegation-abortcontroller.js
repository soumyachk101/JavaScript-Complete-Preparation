/* =============================================================
   11-Events / 07-advanced-listeners / Q23
   ============================================================= */

// ---- QUESTION ----
// How do debouncing, delegation, and AbortController combine in one small
// filterable list widget?

// ---- EXPLANATION ----
// One delegated click listener on the list handles the remove button for any
// row, present now or added later, using closest("[data-action]") the same
// way earlier delegation examples did.
// A debounced input listener on the search box re-filters the rows only after
// typing pauses, instead of on every keystroke.
// Both listeners share one AbortController so the whole widget can be torn
// down - search debounce and delegated clicks together - with a single
// abort() call when the widget is removed from the page.
// The trap is wiring three separate cleanup calls by hand - sharing one
// signal collapses that into one.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const recapSearchInput = document.getElementById("recapSearchInput");
  const recapList = document.getElementById("recapList");
  const widgetController = new AbortController();
  let debounceTimerId = null;

  recapList.addEventListener("click", function (clickEvent) {
    const actionButton = clickEvent.target.closest("[data-action]");
    if (actionButton === null) {
      return;
    }
    const row = actionButton.closest(".recap-item");
    recapList.removeChild(row);
    console.log("removed row:", row.dataset.itemId);
  }, { signal: widgetController.signal });

  recapSearchInput.addEventListener("input", function () {
    clearTimeout(debounceTimerId);
    debounceTimerId = setTimeout(function () {
      const query = recapSearchInput.value.toLowerCase();
      const rows = recapList.querySelectorAll(".recap-item");
      rows.forEach(function (row) {
        const text = row.querySelector(".recap-text").textContent.toLowerCase();
        row.style.display = text.includes(query) ? "" : "none";
      });
      console.log("filtered list for:", query);
    }, 200);
  }, { signal: widgetController.signal });

  recapList.querySelector('[data-item-id="r2"] [data-action="remove"]').click();

  recapSearchInput.value = "alpha";
  recapSearchInput.dispatchEvent(new Event("input"));

  widgetController.abort();
  console.log("one abort() call tore down both the delegated click and the debounced search");
}

// ---- OUTPUT ----
// Browser: removing a row and filtering both work, then one abort() disables the whole widget.
// Console: removed row: r2
//          filtered list for: alpha   (after 200ms)
//          one abort() call tore down both the delegated click and the debounced search

// ---- ANSWER ----
// Sharing one AbortController signal across a delegated listener and a
// debounced listener lets a single abort() call retire the whole widget.
