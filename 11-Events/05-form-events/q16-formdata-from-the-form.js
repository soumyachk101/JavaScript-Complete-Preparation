/* =============================================================
   11-Events / 05-form-events / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you grab every field of a form at once instead of one by one?

// ---- EXPLANATION ----
// new FormData(formElement) walks the form and collects every control that
// has a name attribute, using the same rules the browser itself would use
// when submitting.
// A control with no name attribute is skipped completely - that is the trap
// that makes a field mysteriously vanish from the data.
// Read one field with formData.get("fieldName"); it returns null if the
// name does not exist.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const signupForm = document.getElementById("signupForm");
  const signupNameInput = document.getElementById("signupNameInput");
  const signupEmailInput = document.getElementById("signupEmailInput");

  signupForm.addEventListener("submit", function (submitEvent) {
    submitEvent.preventDefault();
    const formData = new FormData(signupForm);
    console.log("userName:", formData.get("userName"));
    console.log("email:", formData.get("email"));
    console.log("missing field:", formData.get("nickname"));
  });

  signupNameInput.value = "Grace";
  signupEmailInput.value = "grace@example.com";

  signupForm.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
}

// ---- OUTPUT ----
// Browser: the signup fields show the values set by the script.
// Console: userName: Grace
//          email: grace@example.com
//          missing field: null

// ---- ANSWER ----
// new FormData(form) snapshots every named control; formData.get(name)
// reads one of them and returns null when the name is absent.
