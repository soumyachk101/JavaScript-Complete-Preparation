/* =============================================================
   10-DOM / 08-forms-and-practice / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you filter a list as the user types in a search box?

// ---- EXPLANATION ----
// Loop over the list items and hide the ones whose text does not contain the
// query. Hide with a class, never by removing the nodes — removed items are
// gone for good and cannot come back when the user deletes a letter.
// Lowercase both sides before comparing, otherwise "app" misses "Apple".
// Trim the query as well, so a stray space does not hide the whole list.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const searchInputElement = document.getElementById("searchInput");
  const allListItems = document.querySelectorAll("#itemList li");

  function applyFilter() {
    const query = searchInputElement.value.trim().toLowerCase();
    let visibleCount = 0;

    allListItems.forEach(function (currentListItem) {
      const matches = currentListItem.textContent.toLowerCase().includes(query);
      currentListItem.classList.toggle("hidden", !matches);
      if (matches) {
        visibleCount = visibleCount + 1;
      }
    });

    console.log('query "' + query + '" ->', visibleCount, "of", allListItems.length, "shown");
  }

  searchInputElement.addEventListener("input", applyFilter);

  searchInputElement.value = "an";
  searchInputElement.dispatchEvent(new Event("input"));
}

// ---- OUTPUT ----
// Browser: the fruit list shrinks to Banana, Mango and Orange; deleting the
//          text brings every item back.
// Console: query "an" -> 3 of 6 shown

// ---- ANSWER ----
// Lowercase both sides, `includes()` the query, and hide non-matches with a class.
