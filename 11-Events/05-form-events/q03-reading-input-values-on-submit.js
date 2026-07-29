/* =============================================================
   11-Events / 05-form-events / Q03
   ============================================================= */

// ---- QUESTION ----
// How do you read what the user typed inside the submit handler?

// ---- EXPLANATION ----
// Every input element carries the current text in its .value property, and
// that property is always a string, even for type="number".
// Read it inside the submit handler so you get the value at submit time,
// not the value the field happened to hold when the page loaded.
// A frequent trap is reading .value once at the top of the file and then
// wondering why the variable never changes.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const profileForm = document.getElementById("profileForm");
  const profileNameInput = document.getElementById("profileNameInput");
  const profileEmailInput = document.getElementById("profileEmailInput");

  profileForm.addEventListener("submit", function (submitEvent) {
    submitEvent.preventDefault();
    console.log("name:", profileNameInput.value);
    console.log("email:", profileEmailInput.value);
    console.log("value type:", typeof profileNameInput.value);
  });

  // A synthetic event types nothing, so set the values in code first.
  profileNameInput.value = "Ada Lovelace";
  profileEmailInput.value = "ada@example.com";

  profileForm.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
}

// ---- OUTPUT ----
// Browser: the two fields show the values set by the script.
// Console: name: Ada Lovelace
//          email: ada@example.com
//          value type: string

// ---- ANSWER ----
// Read inputElement.value inside the submit handler; it is always a string
// and always reflects the field at that moment.
