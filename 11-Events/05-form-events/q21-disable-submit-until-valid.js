/* =============================================================
   11-Events / 05-form-events / Q21
   ============================================================= */

// ---- QUESTION ----
// How do you keep the submit button disabled until the form is valid?

// ---- EXPLANATION ----
// Set the disabled attribute in the HTML so the button starts locked, then
// flip buttonElement.disabled from an "input" listener on the form.
// Because "input" bubbles, one listener on the form covers every field.
// A disabled button is a hint, never a guarantee: it can be re-enabled from
// devtools, so keep the check in the submit handler as well.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const gateForm = document.getElementById("gateForm");
  const gateEmailInput = document.getElementById("gateEmailInput");
  const gateSubmitButton = document.getElementById("gateSubmitButton");

  function gateFormIsValid() {
    return gateEmailInput.value.trim().includes("@");
  }

  gateForm.addEventListener("input", function () {
    gateSubmitButton.disabled = gateFormIsValid() === false;
    console.log("value:", gateEmailInput.value, "button disabled:", gateSubmitButton.disabled);
  });

  gateForm.addEventListener("submit", function (submitEvent) {
    submitEvent.preventDefault();
    console.log("submitted with:", gateEmailInput.value);
  });

  console.log("start disabled:", gateSubmitButton.disabled);

  gateEmailInput.value = "ada";
  gateEmailInput.dispatchEvent(new Event("input", { bubbles: true }));

  gateEmailInput.value = "ada@example.com";
  gateEmailInput.dispatchEvent(new Event("input", { bubbles: true }));

  gateSubmitButton.click();
}

// ---- OUTPUT ----
// Browser: the Send button turns from greyed out to clickable.
// Console: start disabled: true
//          value: ada button disabled: true
//          value: ada@example.com button disabled: false
//          submitted with: ada@example.com

// ---- ANSWER ----
// Toggle submitButton.disabled from an "input" listener on the form, and
// still re-check the rule inside the submit handler.
