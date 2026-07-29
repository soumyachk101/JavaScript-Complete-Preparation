/* =============================================================
   10-DOM / 07-events-basics / Q24
   ============================================================= */

// ---- QUESTION ----
// What is the difference between the `input` event and the `change` event?

// ---- EXPLANATION ----
// input fires on every single edit - each keystroke, a paste, a delete - so
// it is what you want for live search, character counters and instant validation.
// change on a text field fires only when the field loses focus AND the value
// actually changed, so it is the "user finished" moment.
// On a select, checkbox or radio the two are effectively the same, and change
// is the conventional choice there.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const userNameInput = document.getElementById("userNameInput");
  const colorSelect = document.getElementById("colorSelect");
  const outputBox = document.getElementById("outputBox");

  userNameInput.addEventListener("input", function (inputEvent) {
    outputBox.textContent = "Typing: " + inputEvent.currentTarget.value;
    console.log("input - fires on every keystroke:", inputEvent.currentTarget.value);
  });

  userNameInput.addEventListener("change", function () {
    console.log("change - only after leaving the field.");
  });

  colorSelect.addEventListener("change", function (changeEvent) {
    console.log("select change - chosen:", changeEvent.currentTarget.value);
  });

  userNameInput.value = "Gr";
  userNameInput.dispatchEvent(new Event("input"));
  colorSelect.value = "green";
  colorSelect.dispatchEvent(new Event("change"));
}

// ---- OUTPUT ----
// Browser: the output box updates letter by letter as you type in the name field.
// Console: input - fires on every keystroke: Gr
//          select change - chosen: green

// ---- ANSWER ----
// input fires on every edit; change fires when the value is committed (on blur for text fields).
