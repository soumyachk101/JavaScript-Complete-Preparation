/* =============================================================
   11-Events / 04-keyboard-events / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you detect the Escape key so you can cancel or close something?

// ---- EXPLANATION ----
// Escape has the key value "Escape". Users expect it to mean "get me out of
// here": close the dialog, clear the search box, cancel the edit.
// Two traps. First, the old value was "Esc" in Internet Explorer, so any
// tutorial checking "Esc" is out of date. Second, Escape produces no
// character, so the deprecated keypress event never saw it at all - listen
// on keydown.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const searchInputField = document.getElementById("searchInputField");
  const statusBox = document.getElementById("statusBox");

  searchInputField.addEventListener("keydown", function (keyEvent) {
    if (keyEvent.key === "Escape") {
      searchInputField.value = "";
      statusBox.textContent = "Search cancelled.";
      console.log("Escape pressed -> field cleared.");
    }
  });

  // Set the text first: a synthetic key event cannot type into the field.
  searchInputField.value = "half typed query";
  console.log("value before Escape:", searchInputField.value);

  searchInputField.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape", bubbles: true, cancelable: true }));

  console.log("value after Escape:", JSON.stringify(searchInputField.value));
}

// ---- OUTPUT ----
// Browser: the search field empties and the status box reads "Search cancelled."
// Console: value before Escape: half typed query
//          Escape pressed -> field cleared.
//          value after Escape: ""

// ---- ANSWER ----
// Compare `keyEvent.key === "Escape"` on keydown to run cancel or close logic.
