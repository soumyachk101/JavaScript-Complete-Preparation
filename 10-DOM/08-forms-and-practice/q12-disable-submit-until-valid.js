/* =============================================================
   10-DOM / 08-forms-and-practice / Q12
   ============================================================= */

// ---- QUESTION ----
// How do you keep the submit button disabled until the form is filled in?

// ---- EXPLANATION ----
// Write one small function that answers "is the form valid right now?" and
// call it on every "input" and "change" event on the form itself — both events
// bubble, so a single listener on the form covers every field.
// Then set `submitButton.disabled = !isValid`.
// Call the function once at the start too, so the button starts in the right state.
// A disabled button is a hint, not a guarantee — still validate on submit.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const demoFormElement = document.getElementById("demoForm");
  const submitButtonElement = document.getElementById("submitButton");

  function isFormValid() {
    const hasName = document.getElementById("userNameInput").value.trim().length > 0;
    const hasEmail = document.getElementById("emailInput").value.includes("@");
    const hasAgreed = document.getElementById("termsCheckbox").checked;
    return hasName && hasEmail && hasAgreed;
  }

  function refreshSubmitState() {
    submitButtonElement.disabled = !isFormValid();
    console.log("valid?", isFormValid(), "-> button disabled:", submitButtonElement.disabled);
  }

  demoFormElement.addEventListener("input", refreshSubmitState);
  demoFormElement.addEventListener("change", refreshSubmitState);

  refreshSubmitState();
  document.getElementById("termsCheckbox").checked = true;
  document.getElementById("termsCheckbox").dispatchEvent(new Event("change", { bubbles: true }));
}

// ---- OUTPUT ----
// Browser: Submit starts greyed out, then becomes clickable once the terms
//          box is ticked. Clearing the name box greys it out again.
// Console: valid? false -> button disabled: true
//          valid? true -> button disabled: false

// ---- ANSWER ----
// One `isFormValid()` function driven by bubbling "input"/"change" events sets `button.disabled`.
