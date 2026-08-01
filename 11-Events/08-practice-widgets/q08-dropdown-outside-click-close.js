/* =============================================================
   11-Events / 08-practice-widgets / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you close a dropdown menu when the user clicks anywhere outside it?

// ---- EXPLANATION ----
// Toggle the menu open on the button's own click listener, then attach a
// second, document-level click listener that closes the menu whenever the
// click target is outside both the toggle button and the menu itself.
// Using contains() to check whether the click happened inside the button or
// the menu avoids closing the dropdown the instant it opens from the very
// click that opened it, since that click is still bubbling to document.
// The trap is calling stopPropagation() on the toggle button's click just to
// avoid this - that also blocks other document-level listeners from ever
// seeing the click.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const dropdownToggle = document.getElementById("dropdownToggle");
  const dropdownMenu = document.getElementById("dropdownMenu");

  dropdownToggle.addEventListener("click", function () {
    dropdownMenu.classList.toggle("hidden");
    console.log("dropdown", dropdownMenu.classList.contains("hidden") ? "closed" : "opened");
  });

  document.addEventListener("click", function (clickEvent) {
    const clickedInside = dropdownToggle.contains(clickEvent.target) || dropdownMenu.contains(clickEvent.target);
    if (!clickedInside && !dropdownMenu.classList.contains("hidden")) {
      dropdownMenu.classList.add("hidden");
      console.log("outside click closed the dropdown");
    }
  });

  dropdownToggle.click();
  document.body.dispatchEvent(new MouseEvent("click", { bubbles: true }));
}

// ---- OUTPUT ----
// Browser: opening the menu then clicking anywhere else on the page closes it.
// Console: dropdown opened
//          outside click closed the dropdown

// ---- ANSWER ----
// A document-level click listener checks contains() against both the toggle
// and the menu, closing only when the click landed outside both.
