/* =============================================================
   11-Events / 05-form-events / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you handle focus for every field in a form with one listener?

// ---- EXPLANATION ----
// Because "focusin" bubbles, one listener on the form catches the focus of
// every field inside it, present or added later. This is delegation, the
// same idea as delegating clicks.
// Read focusInEvent.target to find out which field it was, and read a data
// attribute on that field to get a friendly label.
// Doing this with "focus" would need one listener per field, and would miss
// any field you add after page load.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const contactForm = document.getElementById("contactForm");

  contactForm.addEventListener("focusin", function (focusInEvent) {
    const focusedField = focusInEvent.target;
    console.log("now editing:", focusedField.dataset.fieldLabel);
  });

  contactForm.addEventListener("focusout", function (focusOutEvent) {
    console.log("left field:", focusOutEvent.target.dataset.fieldLabel);
  });

  document.getElementById("contactNameInput").focus();
  document.getElementById("contactPhoneInput").focus();
  document.getElementById("contactPhoneInput").blur();
}

// ---- OUTPUT ----
// Browser: focus moves from the name field to the phone field, then away.
// Console: now editing: Full name
//          left field: Full name
//          now editing: Phone number
//          left field: Phone number

// ---- ANSWER ----
// One "focusin" listener on the form covers every field inside it, because
// focusin bubbles while focus does not.
