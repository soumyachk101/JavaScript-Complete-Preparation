/* =============================================================
   10-DOM / 08-forms-and-practice / Q05
   ============================================================= */

// ---- QUESTION ----
// How do you find which radio button in a group is selected?

// ---- EXPLANATION ----
// Radio buttons form a group through a shared `name`, so you query by name.
// The shortcut is `querySelector('input[name="plan"]:checked')` — the
// `:checked` pseudo-class does the searching for you and returns the one
// selected radio, or null when nothing is picked yet.
// Once you have it, `.value` tells you the choice.
// Never assume one is selected; a group with no `checked` attribute returns null.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const allPlanRadios = document.querySelectorAll('input[name="plan"]');
  console.log("radios in the group:", allPlanRadios.length);

  function readSelectedPlan() {
    const selectedRadio = document.querySelector('input[name="plan"]:checked');
    return selectedRadio ? selectedRadio.value : null;
  }

  console.log("selected now:", readSelectedPlan());

  allPlanRadios.forEach(function (planRadio) {
    planRadio.addEventListener("change", function () {
      document.getElementById("outputBox").textContent = "Plan: " + readSelectedPlan();
      console.log("plan changed to:", readSelectedPlan());
    });
  });

  document.getElementById("planPro").click();
}

// ---- OUTPUT ----
// Browser: the "Pro" radio becomes selected and #outputBox shows "Plan: pro".
// Console: radios in the group: 3
//          selected now: basic
//          plan changed to: pro

// ---- ANSWER ----
// Use `querySelector('input[name="..."]:checked')` and guard against null.
