/* =============================================================
   10-DOM / 08-forms-and-practice / Q07
   ============================================================= */

// ---- QUESTION ----
// How do you collect every chosen option from a `<select multiple>`?

// ---- EXPLANATION ----
// On a multi-select, `.value` only reports the FIRST selected option — which
// silently loses the rest. That is the trap.
// The DOM gives you `.selectedOptions`, a collection of all chosen options.
// It is not a real array, so spread it or use `Array.from` before mapping.
// An older but still common way is filtering `.options` by `.selected`.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const skillsSelectElement = document.getElementById("skillsSelect");

  skillsSelectElement.options[0].selected = true;
  skillsSelectElement.options[2].selected = true;
  skillsSelectElement.options[3].selected = true;

  console.log("just .value:", skillsSelectElement.value);

  const chosenSkills = Array.from(skillsSelectElement.selectedOptions).map(function (skillOption) {
    return skillOption.value;
  });
  console.log("all selected:", chosenSkills);

  const chosenLabels = Array.from(skillsSelectElement.options)
    .filter(function (skillOption) { return skillOption.selected; })
    .map(function (skillOption) { return skillOption.text; });

  document.getElementById("outputBox").textContent = "Skills: " + chosenLabels.join(", ");
  console.log("labels:", chosenLabels.join(", "));
}

// ---- OUTPUT ----
// Browser: HTML, JavaScript and Node are highlighted in the skills box, and
//          #outputBox shows "Skills: HTML, JavaScript, Node".
// Console: just .value: html
//          all selected: [ 'html', 'js', 'node' ]
//          labels: HTML, JavaScript, Node

// ---- ANSWER ----
// `.value` gives only the first pick; use `Array.from(select.selectedOptions)` for all of them.
