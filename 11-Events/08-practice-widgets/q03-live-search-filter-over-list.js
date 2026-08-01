/* =============================================================
   11-Events / 08-practice-widgets / Q03
   ============================================================= */

// ---- QUESTION ----
// How do you filter a visible list as the user types into a search box?

// ---- EXPLANATION ----
// On every input event, read the search box value, lower-case it for a
// case-insensitive match, then loop the list items and hide the ones whose
// text does not include the query.
// This is a plain DOM show/hide filter - no items are removed or recreated,
// so their own state (if any) is preserved when the filter clears.
// The trap is comparing textContent without lower-casing both sides - a
// search for "apple" would then miss a row rendered as "Apple".

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const searchFilterInput = document.getElementById("searchFilterInput");
  const searchFilterList = document.getElementById("searchFilterList");

  searchFilterInput.addEventListener("input", function () {
    const query = searchFilterInput.value.toLowerCase();
    const items = searchFilterList.querySelectorAll(".filter-item");
    let visibleCount = 0;
    items.forEach(function (item) {
      const matches = item.textContent.toLowerCase().includes(query);
      item.style.display = matches ? "" : "none";
      if (matches) {
        visibleCount = visibleCount + 1;
      }
    });
    console.log("query:", query, "- visible items:", visibleCount);
  });

  searchFilterInput.value = "an";
  searchFilterInput.dispatchEvent(new Event("input"));
}

// ---- OUTPUT ----
// Browser: typing "an" hides every fruit except Banana.
// Console: query: an - visible items: 1

// ---- ANSWER ----
// Lower-case both the query and each item's text, then toggle display based on
// whether the text includes the query.
