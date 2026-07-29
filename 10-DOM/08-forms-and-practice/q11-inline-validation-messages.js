/* =============================================================
   10-DOM / 08-forms-and-practice / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you show a validation message right under the field that is wrong?

// ---- EXPLANATION ----
// Put an empty `<span class="error-message">` under each field and fill its
// textContent when the check fails, clear it when the check passes.
// Clear ALL messages at the start of every run, otherwise stale errors from
// the previous attempt stay on screen.
// Use textContent, never innerHTML — the message may echo user input.
// Keep the rule and its message together so the two never drift apart.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const demoFormElement = document.getElementById("demoForm");

  demoFormElement.addEventListener("submit", function (submitEvent) {
    submitEvent.preventDefault();

    document.querySelectorAll(".error-message").forEach(function (errorSpan) {
      errorSpan.textContent = "";
    });

    let errorCount = 0;

    if (!document.getElementById("userNameInput").value.trim()) {
      document.getElementById("userNameError").textContent = "Name is required.";
      errorCount = errorCount + 1;
    }
    if (!document.getElementById("emailInput").value.includes("@")) {
      document.getElementById("emailError").textContent = "Email needs an @ sign.";
      errorCount = errorCount + 1;
    }
    if (!document.getElementById("termsCheckbox").checked) {
      document.getElementById("termsError").textContent = "Please accept the terms.";
      errorCount = errorCount + 1;
    }

    console.log("errors found:", errorCount);
    document.getElementById("outputBox").textContent = errorCount === 0 ? "Form is valid." : errorCount + " problem(s) to fix.";
  });

  document.getElementById("userNameInput").value = "";
  demoFormElement.requestSubmit();
}

// ---- OUTPUT ----
// Browser: red text "Name is required." under the name box and
//          "Please accept the terms." under the checkbox; #outputBox shows
//          "2 problem(s) to fix."
// Console: errors found: 2

// ---- ANSWER ----
// Clear every `.error-message` first, then fill only the ones whose rule failed.
