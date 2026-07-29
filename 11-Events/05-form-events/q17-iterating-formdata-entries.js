/* =============================================================
   11-Events / 05-form-events / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you loop over everything a FormData object collected?

// ---- EXPLANATION ----
// FormData is iterable: formData.entries() yields [name, value] pairs in
// document order, so a for...of loop with destructuring reads nicely.
// Object.fromEntries(formData) turns the whole thing into a plain object in
// one line, which is handy for JSON.stringify.
// Careful: that shortcut keeps only the LAST value for a repeated name, so
// checkbox groups need formData.getAll(name) instead.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const signupForm = document.getElementById("signupForm");

  signupForm.addEventListener("submit", function (submitEvent) {
    submitEvent.preventDefault();
    const formData = new FormData(signupForm);

    for (const [fieldName, fieldValue] of formData.entries()) {
      console.log(fieldName, "=", fieldValue);
    }

    console.log("as an object:", JSON.stringify(Object.fromEntries(formData)));
  });

  document.getElementById("signupNameInput").value = "Alan";
  document.getElementById("signupEmailInput").value = "alan@example.com";

  signupForm.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
}

// ---- OUTPUT ----
// Browser: the signup fields show Alan and his address.
// Console: userName = Alan
//          email = alan@example.com
//          as an object: {"userName":"Alan","email":"alan@example.com"}

// ---- ANSWER ----
// Loop with for...of over formData.entries(), or use
// Object.fromEntries(formData) when no name is repeated.
