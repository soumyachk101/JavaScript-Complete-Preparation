/* =============================================================
   10-DOM / 03-content-and-attributes / Q18
   ============================================================= */

// ---- QUESTION ----
// For a checkbox, what is the difference between the `checked` attribute and
// the `checked` property?

// ---- EXPLANATION ----
// The checked attribute is the default state - the DOM calls it defaultChecked.
// The checked property is a real boolean: the tick the user sees right now.
// The attribute is a boolean attribute, so only its PRESENCE matters:
// checked="false" in the HTML still means checked.
// Never read getAttribute("checked") to find out if a box is ticked - it does
// not move when the user clicks. Read the property.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const agreeCheckboxElement = document.getElementById("agreeCheckbox");

  console.log("attribute present?", agreeCheckboxElement.hasAttribute("checked"));
  console.log("property:", agreeCheckboxElement.checked);

  agreeCheckboxElement.checked = true;
  console.log("after ticking it in JS -> attribute present?", agreeCheckboxElement.hasAttribute("checked"));
  console.log("after ticking it in JS -> property:", agreeCheckboxElement.checked);

  agreeCheckboxElement.setAttribute("checked", "false");
  console.log('setAttribute("checked", "false") -> property:', agreeCheckboxElement.checked);
  console.log("defaultChecked is what the attribute really controls:", agreeCheckboxElement.defaultChecked);

  agreeCheckboxElement.checked = false;
  console.log("only the property unticks the box:", agreeCheckboxElement.checked);
}

// ---- OUTPUT ----
// Browser: the "I agree" checkbox gets ticked, then unticked at the end.
// Console: attribute present? false
//          property: false
//          after ticking it in JS -> attribute present? false
//          after ticking it in JS -> property: true
//          setAttribute("checked", "false") -> property: true
//          defaultChecked is what the attribute really controls: true
//          only the property unticks the box: false

// ---- ANSWER ----
// The checked attribute is only the default; the checked property is the live tick state.
