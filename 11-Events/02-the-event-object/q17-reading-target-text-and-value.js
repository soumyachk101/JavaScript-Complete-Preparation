/* =============================================================
   11-Events / 02-the-event-object / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you read the text of a clicked element and the value of a typed field?

// ---- EXPLANATION ----
// event.target is a real element, so every normal element property is available
// on it.
// For ordinary elements you read textContent to get the visible text.
// For form controls you read value, which is what the user actually typed.
// The trap is reading textContent on an input, which is always an empty string
// because the typed text lives in the value property, not in the markup.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const wordList = document.getElementById("wordList");
  const searchInputField = document.getElementById("searchInputField");

  wordList.addEventListener("click", function (clickEvent) {
    console.log("clicked text:", clickEvent.target.textContent);
  });

  searchInputField.addEventListener("input", function (inputEvent) {
    console.log("typed value:", inputEvent.target.value);
    console.log("textContent on an input:", JSON.stringify(inputEvent.target.textContent));
  });

  document.getElementById("wordItem").click();
  searchInputField.value = "orange";
  searchInputField.dispatchEvent(new Event("input", { bubbles: true }));
}

// ---- OUTPUT ----
// Browser: nothing visibly changes; typing in the field logs the value.
// Console: clicked text: apple
//          typed value: orange
//          textContent on an input: ""

// ---- ANSWER ----
// Read textContent from ordinary elements and value from form controls on event.target.
