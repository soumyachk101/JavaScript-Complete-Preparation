/* =============================================================
   11-Events / 05-form-events / Q05
   ============================================================= */

// ---- QUESTION ----
// When does the "change" event fire on a text field?

// ---- EXPLANATION ----
// For a text field, "change" fires only once the user is finished: when the
// field loses focus after the value was actually edited, or when Enter is
// pressed. Typing ten letters produces ten "input" events but a single
// "change" event.
// If the user focuses a field and leaves without editing it, no "change"
// fires at all. That is the detail people forget when they expect a log.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const nicknameInputField = document.getElementById("nicknameInputField");

  nicknameInputField.addEventListener("change", function (changeEvent) {
    console.log("change fired, committed value:", changeEvent.target.value);
  });

  // The browser fires change on blur after a real edit. A synthetic event
  // has to be dispatched by hand, so set the value first.
  nicknameInputField.value = "ada";
  nicknameInputField.dispatchEvent(new Event("change", { bubbles: true }));

  nicknameInputField.value = "ada-l";
  nicknameInputField.dispatchEvent(new Event("change", { bubbles: true }));
}

// ---- OUTPUT ----
// Browser: the nickname field ends up showing "ada-l".
// Console: change fired, committed value: ada
//          change fired, committed value: ada-l

// ---- ANSWER ----
// "change" fires once the edit is committed - on blur after an edit or on
// Enter - not on every keystroke.
