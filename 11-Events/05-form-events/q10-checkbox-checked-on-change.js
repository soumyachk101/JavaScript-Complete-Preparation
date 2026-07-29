/* =============================================================
   11-Events / 05-form-events / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you read whether a checkbox is ticked when it changes?

// ---- EXPLANATION ----
// A checkbox reports its state in .checked, a boolean. Its .value is just
// the string that would be sent to the server, and it does NOT change when
// the box is ticked - reading .value to test the state is the classic bug.
// Checkboxes fire "change" the moment they are toggled, so there is no need
// to wait for a blur the way a text field does.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const agreeCheckbox = document.getElementById("agreeCheckbox");

  agreeCheckbox.addEventListener("change", function (changeEvent) {
    console.log("checked:", changeEvent.target.checked, "value:", changeEvent.target.value);
  });

  // click() toggles the box and fires a real change event.
  agreeCheckbox.click();
  agreeCheckbox.click();
}

// ---- OUTPUT ----
// Browser: the agree box is ticked and then unticked again.
// Console: checked: true value: yes
//          checked: false value: yes

// ---- ANSWER ----
// Use checkbox.checked for the on/off state; .value is a fixed string and
// never tells you whether the box is ticked.
