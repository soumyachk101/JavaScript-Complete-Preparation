/* =============================================================
   11-Events / 08-practice-widgets / Q12
   ============================================================= */

// ---- QUESTION ----
// How do you build a multi-step form wizard with Next and Back buttons?

// ---- EXPLANATION ----
// Track the current step number in a variable, then have one showStep
// function that hides every step and shows only the one matching the current
// number, driven by a data-step attribute on each step element.
// Next and Back just change that number (clamped to the valid range) and call
// showStep again - neither button needs to know how many steps exist beyond
// that range check.
// The trap is letting the step counter go past the last step or before the
// first - always clamp it, or Next on the last step silently shows nothing.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const wizardForm = document.getElementById("wizardForm");
  const wizardNextButton = document.getElementById("wizardNextButton");
  const wizardPrevButton = document.getElementById("wizardPrevButton");
  const wizardStatus = document.getElementById("wizardStatus");
  const totalSteps = wizardForm.querySelectorAll(".wizard-step").length;
  let currentStep = 1;

  function showStep() {
    wizardForm.querySelectorAll(".wizard-step").forEach(function (stepElement) {
      stepElement.classList.toggle("hidden", Number(stepElement.dataset.step) !== currentStep);
    });
    wizardStatus.textContent = "step " + currentStep + " of " + totalSteps;
    console.log("showing step", currentStep);
  }

  wizardNextButton.addEventListener("click", function () {
    currentStep = Math.min(currentStep + 1, totalSteps);
    showStep();
  });

  wizardPrevButton.addEventListener("click", function () {
    currentStep = Math.max(currentStep - 1, 1);
    showStep();
  });

  wizardNextButton.click();
  wizardNextButton.click();
  wizardNextButton.click();
  wizardPrevButton.click();
}

// ---- OUTPUT ----
// Browser: clicking Next twice more does nothing past step 3, then Back returns to step 2.
// Console: showing step 2
//          showing step 3
//          showing step 3
//          showing step 2

// ---- ANSWER ----
// One current-step variable plus a clamped Next/Back update drives a single
// showStep function that hides every step but the active one.
