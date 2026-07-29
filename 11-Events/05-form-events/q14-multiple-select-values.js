/* =============================================================
   11-Events / 05-form-events / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you read every chosen option from a select with the multiple flag?

// ---- EXPLANATION ----
// On a multiple select, .value is almost useless: it only returns the FIRST
// selected option, so a user picking three skills still sees one string.
// The full answer lives in .selectedOptions, a live collection of every
// chosen option element.
// Wrap it in Array.from and map to .value to get a plain array you can
// join, filter or send to a server.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const skillSelect = document.getElementById("skillSelect");

  skillSelect.addEventListener("change", function (changeEvent) {
    const selectField = changeEvent.target;
    const chosenSkills = Array.from(selectField.selectedOptions).map(function (optionElement) {
      return optionElement.value;
    });
    console.log("selectField.value only gives:", selectField.value);
    console.log("count:", chosenSkills.length);
    console.log("all chosen:", chosenSkills.join(", "));
  });

  // Select two options in code, then dispatch the change.
  skillSelect.options[0].selected = true;
  skillSelect.options[2].selected = true;
  skillSelect.dispatchEvent(new Event("change", { bubbles: true }));
}

// ---- OUTPUT ----
// Browser: the HTML and JavaScript rows of the skill list are highlighted.
// Console: selectField.value only gives: html
//          count: 2
//          all chosen: html, javascript

// ---- ANSWER ----
// Use Array.from(select.selectedOptions) for a multiple select; .value only
// reports the first selected option.
