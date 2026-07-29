/* =============================================================
   11-Events / 02-the-event-object / Q12
   ============================================================= */

// ---- QUESTION ----
// What happens when you call preventDefault on a checkbox click?

// ---- EXPLANATION ----
// Ticking a checkbox is also a default action, so preventDefault stops the
// checked state from flipping.
// Your handler still runs, and the click event is still delivered, but the box
// looks exactly as it did before.
// This is how you gate a checkbox behind a confirmation before allowing it.
// The trap is doing this on the change event instead, which fires after the
// state already changed and is therefore too late to cancel.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const agreeCheckbox = document.getElementById("agreeCheckbox");

  console.log("checked before:", agreeCheckbox.checked);

  agreeCheckbox.addEventListener("click", function (clickEvent) {
    clickEvent.preventDefault();
    console.log("click handler ran, toggle cancelled");
  });

  agreeCheckbox.click();

  console.log("checked after:", agreeCheckbox.checked);
}

// ---- OUTPUT ----
// Browser: the checkbox refuses to tick no matter how often it is clicked.
// Console: checked before: false
//          click handler ran, toggle cancelled
//          checked after: false

// ---- ANSWER ----
// preventDefault on the click event stops the checkbox from changing its checked state.
