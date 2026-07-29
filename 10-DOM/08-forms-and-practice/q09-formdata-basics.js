/* =============================================================
   10-DOM / 08-forms-and-practice / Q09
   ============================================================= */

// ---- QUESTION ----
// How do you grab every field of a form at once instead of one by one?

// ---- EXPLANATION ----
// `new FormData(formElement)` walks the form and collects all its controls
// in one step — no getElementById for each field.
// It is iterable: `for (const [fieldName, fieldValue] of formData)` gives you
// name and value pairs.
// Only controls with a `name` attribute are included, and an unticked
// checkbox is skipped entirely rather than reported as false.
// Disabled fields are skipped too — a common source of "where did it go?".

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const demoFormElement = document.getElementById("demoForm");

  demoFormElement.addEventListener("submit", function (submitEvent) {
    submitEvent.preventDefault();

    const submittedData = new FormData(demoFormElement);
    const collectedLines = [];

    for (const [fieldName, fieldValue] of submittedData) {
      collectedLines.push(fieldName + "=" + fieldValue);
    }

    console.log("pairs found:", collectedLines.length);
    collectedLines.forEach(function (oneLine) { console.log("  " + oneLine); });
    document.getElementById("outputBox").textContent = collectedLines.join(" | ");
  });

  demoFormElement.requestSubmit();
}

// ---- OUTPUT ----
// Browser: #outputBox lists every named field, like
//          "userName=Ada | email=ada@example.com | age=30 | ...".
// Console: pairs found: 6
//            userName=Ada
//            email=ada@example.com
//            age=30
//            bio=Loves the DOM.
//            country=in
//            plan=basic

// ---- ANSWER ----
// `new FormData(form)` collects every named, enabled control in one go.
