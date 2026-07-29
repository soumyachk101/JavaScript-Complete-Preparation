/* =============================================================
   10-DOM / 03-content-and-attributes / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you correctly turn boolean attributes like `disabled` and `hidden` on and off?

// ---- EXPLANATION ----
// A boolean attribute is on when it EXISTS, whatever its value. That is the
// famous trap: setAttribute("disabled", "false") keeps the button disabled,
// because you just proved the attribute exists.
// Three correct ways: set the property (button.disabled = false), call
// removeAttribute("disabled"), or use toggleAttribute("disabled").
// toggleAttribute flips it and returns the new state, and it takes an optional
// second argument to force it on or off - handy for driving it from a boolean.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const submitButtonElement = document.getElementById("submitButton");
  const hiddenNoticeElement = document.getElementById("hiddenNotice");

  submitButtonElement.setAttribute("disabled", "false");
  console.log('the "false" trap -> still disabled:', submitButtonElement.disabled);

  console.log("toggleAttribute returned:", submitButtonElement.toggleAttribute("disabled"));
  console.log("button disabled now:", submitButtonElement.disabled);

  const formIsValid = true;
  submitButtonElement.toggleAttribute("disabled", !formIsValid);
  console.log("forced off with the second argument:", submitButtonElement.disabled);

  hiddenNoticeElement.toggleAttribute("hidden");
  console.log("notice hidden attribute gone:", hiddenNoticeElement.hasAttribute("hidden"));
  console.log("and the property agrees:", hiddenNoticeElement.hidden);
}

// ---- OUTPUT ----
// Browser: the Submit button ends up enabled, and the hidden notice line
//          becomes visible on the page.
// Console: the "false" trap -> still disabled: true
//          toggleAttribute returned: false
//          button disabled now: false
//          forced off with the second argument: false
//          notice hidden attribute gone: false
//          and the property agrees: false

// ---- ANSWER ----
// Presence is the state: use the property, removeAttribute, or toggleAttribute - never setAttribute("...", "false").
