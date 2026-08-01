/* =============================================================
   11-Events / 08-practice-widgets / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you show and select autocomplete suggestions as the user types?

// ---- EXPLANATION ----
// On every input event, filter a known list of options against the current
// text and render the matches as list items inside the suggestion box; an
// empty query or no matches clears the list.
// A single delegated click listener on the suggestion list fills the input
// with whatever suggestion text was clicked and then clears the suggestion
// list, since a choice has now been made.
// The trap is rebuilding the suggestion list with textContent assignments in
// a loop instead of building a document fragment or a joined innerHTML string
// once - both work here, but many small DOM writes are the more expensive
// habit to build.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const autocompleteInput = document.getElementById("autocompleteInput");
  const autocompleteList = document.getElementById("autocompleteList");
  const fruitOptions = ["Apple", "Apricot", "Avocado", "Banana", "Blueberry"];

  autocompleteInput.addEventListener("input", function () {
    const query = autocompleteInput.value.toLowerCase();
    autocompleteList.innerHTML = "";
    if (query === "") {
      return;
    }
    const matches = fruitOptions.filter(function (option) {
      return option.toLowerCase().startsWith(query);
    });
    matches.forEach(function (match) {
      const item = document.createElement("li");
      item.className = "autocomplete-item";
      item.textContent = match;
      autocompleteList.appendChild(item);
    });
    console.log("query:", query, "- matches:", matches.join(", "));
  });

  autocompleteList.addEventListener("click", function (clickEvent) {
    const item = clickEvent.target.closest(".autocomplete-item");
    if (item === null) {
      return;
    }
    autocompleteInput.value = item.textContent;
    autocompleteList.innerHTML = "";
    console.log("selected suggestion:", item.textContent);
  });

  autocompleteInput.value = "ap";
  autocompleteInput.dispatchEvent(new Event("input"));
  autocompleteList.firstElementChild.click();
}

// ---- OUTPUT ----
// Browser: typing "ap" lists Apple and Apricot, and clicking one fills the input.
// Console: query: ap - matches: Apple, Apricot
//          selected suggestion: Apple

// ---- ANSWER ----
// Filter a known option list on every input event and render matches, then use
// one delegated click on the suggestion list to fill the input and clear it.
