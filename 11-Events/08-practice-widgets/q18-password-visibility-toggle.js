/* =============================================================
   11-Events / 08-practice-widgets / Q18
   ============================================================= */

// ---- QUESTION ----
// How do you toggle a password field between hidden and visible text?

// ---- EXPLANATION ----
// A password input's type attribute can be swapped between "password" and
// "text" in JavaScript - "text" reveals the characters, "password" masks
// them again. The button just flips that attribute and updates its own
// label to reflect the new state.
// The value itself never changes, only how the browser displays it, so no
// data is lost or altered by toggling.
// The trap is creating a second plain text input to "reveal" the value -
// unnecessary, since the same input element already supports both display
// modes through its type attribute.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const passwordInput = document.getElementById("passwordInput");
  const togglePasswordButton = document.getElementById("togglePasswordButton");

  togglePasswordButton.addEventListener("click", function () {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    togglePasswordButton.textContent = isHidden ? "Hide" : "Show";
    console.log("password field type is now:", passwordInput.type);
  });

  togglePasswordButton.click();
  togglePasswordButton.click();
}

// ---- OUTPUT ----
// Browser: the password text becomes visible, then hides again on the second click.
// Console: password field type is now: text
//          password field type is now: password

// ---- ANSWER ----
// Swap the input's type attribute between "password" and "text" - the value
// stays the same, only its visibility changes.
