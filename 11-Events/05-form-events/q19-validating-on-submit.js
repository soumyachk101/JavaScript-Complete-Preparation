/* =============================================================
   11-Events / 05-form-events / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you block a submit when the entered data is not acceptable?

// ---- EXPLANATION ----
// Validate inside the submit handler and call preventDefault() when a check
// fails, so nothing is sent and the page does not navigate.
// Return early after showing the message; otherwise the "everything is
// fine" code runs anyway and you get a false success log.
// In a real page you would still preventDefault() on the happy path too and
// send the data with fetch, because the default is always a navigation.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const validateForm = document.getElementById("validateForm");
  const validateEmailInput = document.getElementById("validateEmailInput");
  const validateMessage = document.getElementById("validateMessage");

  validateForm.addEventListener("submit", function (submitEvent) {
    submitEvent.preventDefault();
    const enteredEmail = validateEmailInput.value.trim();

    if (enteredEmail.includes("@") === false) {
      validateMessage.textContent = "Please enter a real email address.";
      console.log("blocked:", enteredEmail === "" ? "(empty)" : enteredEmail);
      return;
    }

    validateMessage.textContent = "Looks good.";
    console.log("accepted:", enteredEmail);
  });

  validateEmailInput.value = "not-an-email";
  validateForm.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));

  validateEmailInput.value = "ada@example.com";
  validateForm.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
}

// ---- OUTPUT ----
// Browser: the message line first shows the error, then "Looks good.".
// Console: blocked: not-an-email
//          accepted: ada@example.com

// ---- ANSWER ----
// Check the values in the submit handler, call preventDefault() and return
// early when a rule fails.
