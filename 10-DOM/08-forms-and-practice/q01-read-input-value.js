/* =============================================================
   10-DOM / 08-forms-and-practice / Q01
   ============================================================= */

// ---- QUESTION ----
// How do you read what a user typed into a text input?

// ---- EXPLANATION ----
// Every form control has a `.value` property that holds its current contents.
// Reading `.textContent` or `.innerHTML` on an input gives you nothing useful,
// because an input has no children — the text lives in the property.
// Writing to `.value` also works, and the box on screen updates immediately.
// This one property is the base of every form task in this folder.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const userNameInputElement = document.getElementById("userNameInput");

  console.log("value:", userNameInputElement.value);
  console.log("textContent (useless here):", JSON.stringify(userNameInputElement.textContent));

  userNameInputElement.value = "Grace Hopper";
  console.log("after writing:", userNameInputElement.value);

  const outputBoxElement = document.getElementById("outputBox");
  outputBoxElement.textContent = "Name field says: " + userNameInputElement.value;
}

// ---- OUTPUT ----
// Browser: the name box changes to "Grace Hopper" and #outputBox shows
//          "Name field says: Grace Hopper".
// Console: value: Ada
//          textContent (useless here): ""
//          after writing: Grace Hopper

// ---- ANSWER ----
// Use `input.value` to read and to write the contents of a text field.
