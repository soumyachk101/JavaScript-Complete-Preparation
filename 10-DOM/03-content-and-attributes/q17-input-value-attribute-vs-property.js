/* =============================================================
   10-DOM / 03-content-and-attributes / Q17
   ============================================================= */

// ---- QUESTION ----
// For a text input, what is the real relationship between the `value`
// attribute and the `value` property?

// ---- EXPLANATION ----
// The value attribute is only the DEFAULT - the DOM exposes it as
// input.defaultValue, and getAttribute("value") reads the same thing.
// input.value is the live text the user currently sees.
// They start equal. The moment anyone types (or JS writes input.value), the
// property moves on and the attribute stays frozen at the default.
// Setting defaultValue rewrites the attribute but leaves a dirty value alone.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const userNameInputElement = document.getElementById("userNameInput");

  userNameInputElement.setAttribute("value", "default name");
  console.log("attribute:", userNameInputElement.getAttribute("value"));
  console.log("defaultValue:", userNameInputElement.defaultValue);
  console.log("property:", userNameInputElement.value);

  userNameInputElement.value = "typed by the user";
  console.log("after writing the property -> attribute:", userNameInputElement.getAttribute("value"));
  console.log("after writing the property -> property:", userNameInputElement.value);

  userNameInputElement.defaultValue = "a new default";
  console.log("changing defaultValue moved the attribute:", userNameInputElement.getAttribute("value"));
  console.log("but the live value is untouched:", userNameInputElement.value);
}

// ---- OUTPUT ----
// Browser: the name input shows "typed by the user" the whole time.
// Console: attribute: default name
//          defaultValue: default name
//          property: default name
//          after writing the property -> attribute: default name
//          after writing the property -> property: typed by the user
//          changing defaultValue moved the attribute: a new default
//          but the live value is untouched: typed by the user

// ---- ANSWER ----
// The value attribute is just defaultValue; read input.value for what the user actually has.
