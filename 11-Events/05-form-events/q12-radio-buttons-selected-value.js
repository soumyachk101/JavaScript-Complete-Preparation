/* =============================================================
   11-Events / 05-form-events / Q12
   ============================================================= */

// ---- QUESTION ----
// How do you find which radio button in a group is selected?

// ---- EXPLANATION ----
// Radio buttons become one group by sharing the same name attribute, and
// the browser guarantees at most one of them is checked.
// So the selected one is simply the single element matching
// 'input[name="planChoice"]:checked'. Read its .value.
// Selecting a radio fires "change" on the newly checked radio only; the
// one that got switched off fires nothing, which surprises people.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const planGroup = document.getElementById("planGroup");
  const planRadios = planGroup.querySelectorAll('input[name="planChoice"]');

  function readSelectedPlan() {
    const selectedRadio = planGroup.querySelector('input[name="planChoice"]:checked');
    return selectedRadio === null ? "nothing selected" : selectedRadio.value;
  }

  planGroup.addEventListener("change", function (changeEvent) {
    console.log("change fired on:", changeEvent.target.value);
    console.log("selected plan:", readSelectedPlan());
  });

  console.log("before any click:", readSelectedPlan());
  planRadios[1].click();
  planRadios[2].click();
}

// ---- OUTPUT ----
// Browser: the Pro radio is chosen, then the Team radio replaces it.
// Console: before any click: nothing selected
//          change fired on: pro
//          selected plan: pro
//          change fired on: team
//          selected plan: team

// ---- ANSWER ----
// Query the group for 'input[name="..."]:checked' and read its .value; only
// the newly checked radio fires "change".
