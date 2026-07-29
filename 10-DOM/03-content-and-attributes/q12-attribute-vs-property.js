/* =============================================================
   10-DOM / 03-content-and-attributes / Q12
   ============================================================= */

// ---- QUESTION ----
// What is the difference between an HTML attribute and a DOM property?

// ---- EXPLANATION ----
// Attribute = what was WRITTEN in the HTML (string, the initial value).
// Property = the DOM object's live value (proper type: boolean, number, object).
// In most cases they stay in sync, but they diverge for an input's value
// and a checkbox's checked - the attribute keeps the old value.
// Rule: use the PROPERTY if you need the current state.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const userNameInputElement = document.getElementById("userNameInput");

  userNameInputElement.setAttribute("value", "from HTML");
  console.log("Attribute:", userNameInputElement.getAttribute("value"));
  console.log("Property:", userNameInputElement.value);

  userNameInputElement.value = "changed from JS";
  console.log("after changing the property -> attribute:", userNameInputElement.getAttribute("value"));
  console.log("after changing the property -> property:", userNameInputElement.value);
}

// ---- OUTPUT ----
// Browser: the name input will show "changed from JS".
// Console: Attribute: from HTML
//          Property: from HTML
//          after changing the property -> attribute: from HTML
//          after changing the property -> property: changed from JS

// ---- ANSWER ----
// Attribute = the initial HTML string, property = the live current value; use the property for current state.
