/* =============================================================
   11-Events / 05-form-events / Q22
   ============================================================= */

// ---- QUESTION ----
// How do the form events fit together in one small validated form?

// ---- EXPLANATION ----
// One rule function, three listeners. "input" gives live feedback and locks
// the button, "submit" does the final check and preventDefault() so the
// page never navigates, and "reset" clears the message line.
// FormData collects the payload in one step at submit time.
// The listener sits on the form, not the button, so Enter works too.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const recapForm = document.getElementById("recapForm");
  const recapNameInput = document.getElementById("recapNameInput");
  const recapEmailInput = document.getElementById("recapEmailInput");
  const recapSubmitButton = document.getElementById("recapSubmitButton");
  const recapMessage = document.getElementById("recapMessage");

  function findProblem() {
    if (recapNameInput.value.trim().length < 2) {
      return "Name needs at least two characters.";
    }
    if (recapEmailInput.value.trim().includes("@") === false) {
      return "Email needs an @ sign.";
    }
    return "";
  }

  recapForm.addEventListener("input", function () {
    const problem = findProblem();
    recapMessage.textContent = problem;
    recapSubmitButton.disabled = problem !== "";
    console.log("live check:", problem === "" ? "ok" : problem);
  });

  recapForm.addEventListener("submit", function (submitEvent) {
    submitEvent.preventDefault();
    const problem = findProblem();
    if (problem !== "") {
      recapMessage.textContent = problem;
      console.log("submit blocked:", problem);
      return;
    }
    const formData = new FormData(recapForm);
    recapMessage.textContent = "Thanks, " + formData.get("userName") + ".";
    console.log("sending:", JSON.stringify(Object.fromEntries(formData)));
  });

  recapForm.addEventListener("reset", function () {
    recapMessage.textContent = "";
    console.log("form reset requested");
  });

  recapNameInput.value = "A";
  recapForm.dispatchEvent(new Event("input", { bubbles: true }));

  recapNameInput.value = "Ada";
  recapEmailInput.value = "ada@example.com";
  recapForm.dispatchEvent(new Event("input", { bubbles: true }));

  recapSubmitButton.click();
  recapForm.reset();
}

// ---- OUTPUT ----
// Browser: the hint goes from an error to a thank-you, then clears.
// Console: live check: Name needs at least two characters.
//          live check: ok
//          sending: {"userName":"Ada","email":"ada@example.com"}
//          form reset requested

// ---- ANSWER ----
// A working form is one rule function shared by an "input" listener for
// live feedback and a "submit" listener that preventDefault()s and sends.
