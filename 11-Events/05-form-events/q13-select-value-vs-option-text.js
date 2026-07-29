/* =============================================================
   11-Events / 05-form-events / Q13
   ============================================================= */

// ---- QUESTION ----
// On a select, what is the difference between .value and the option text?

// ---- EXPLANATION ----
// selectField.value gives the value attribute of the chosen option - the
// machine-readable code you send to a server.
// selectField.selectedOptions[0].text gives the human label the user
// actually saw on screen. They are usually different on purpose.
// A select fires "change" as soon as a new option is picked, so there is no
// waiting for blur. Showing the raw value in the UI instead of the label is
// the usual mistake.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const colorSelect = document.getElementById("colorSelect");

  colorSelect.addEventListener("change", function (changeEvent) {
    const selectField = changeEvent.target;
    console.log("value:", selectField.value);
    console.log("label:", selectField.selectedOptions[0].text);
    console.log("index:", selectField.selectedIndex);
  });

  // A synthetic event picks nothing, so set the value before dispatching.
  colorSelect.value = "green";
  colorSelect.dispatchEvent(new Event("change", { bubbles: true }));
}

// ---- OUTPUT ----
// Browser: the colour select shows "Leaf Green".
// Console: value: green
//          label: Leaf Green
//          index: 1

// ---- ANSWER ----
// .value is the option's value attribute for your code; selectedOptions[0]
// .text is the label the user read.
