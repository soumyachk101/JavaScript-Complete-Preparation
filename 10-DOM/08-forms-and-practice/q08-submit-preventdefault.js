/* =============================================================
   10-DOM / 08-forms-and-practice / Q08
   ============================================================= */

// ---- QUESTION ----
// Why does the page reload when a form is submitted, and how do you stop it?

// ---- EXPLANATION ----
// A form's default behaviour is to send its fields to the server and load a
// fresh page. That default wipes out anything your JavaScript just did.
// `submitEvent.preventDefault()` cancels the default while still letting your
// handler run — this is the single most used line in form code.
// Listen on the FORM for "submit", not on the button for "click": submit also
// fires when the user presses Enter inside a text field.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const demoFormElement = document.getElementById("demoForm");
  const outputBoxElement = document.getElementById("outputBox");

  demoFormElement.addEventListener("submit", function (submitEvent) {
    submitEvent.preventDefault();

    console.log("submit fired, default cancelled?", submitEvent.defaultPrevented);
    console.log("the form element:", submitEvent.target.id);

    const typedName = document.getElementById("userNameInput").value.trim();
    outputBoxElement.textContent = "Handled without reloading. Name: " + typedName;
  });

  demoFormElement.requestSubmit();
}

// ---- OUTPUT ----
// Browser: #outputBox shows "Handled without reloading. Name: Ada" and the
//          page stays exactly where it was.
// Console: submit fired, default cancelled? true
//          the form element: demoForm

// ---- ANSWER ----
// Listen for "submit" on the form and call `preventDefault()` to stop the reload.
