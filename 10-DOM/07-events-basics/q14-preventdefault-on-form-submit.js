/* =============================================================
   10-DOM / 07-events-basics / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you handle a form submit in JavaScript without the page reloading?

// ---- EXPLANATION ----
// A form's default action is to send the data and reload the page, which
// throws away all your JavaScript state.
// Listen for "submit" on the FORM (not "click" on the button) so keyboard
// Enter works too, then call preventDefault and read the values yourself.
// Listening on submit also means the browser's built-in required-field
// validation has already passed before your handler runs.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const demoForm = document.getElementById("demoForm");
  const userNameInput = document.getElementById("userNameInput");
  const outputBox = document.getElementById("outputBox");

  demoForm.addEventListener("submit", function (submitEvent) {
    submitEvent.preventDefault();
    const typedName = userNameInput.value.trim();
    console.log("Submit intercepted. Name:", typedName === "" ? "(empty)" : typedName);
    outputBox.textContent = "Submitted without reloading: " + typedName;
  });

  userNameInput.value = "Ada";
  demoForm.requestSubmit();
}

// ---- OUTPUT ----
// Browser: pressing Submit updates the output box and the page does not reload.
// Console: Submit intercepted. Name: Ada

// ---- ANSWER ----
// Listen for "submit" on the form and call preventDefault to keep the page from reloading.
