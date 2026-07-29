/* =============================================================
   10-DOM / 08-forms-and-practice / Q03
   ============================================================= */

// ---- QUESTION ----
// How do you tell whether a text field is really empty?

// ---- EXPLANATION ----
// A field holding three spaces is not empty as far as `.value === ""` is
// concerned, but it is empty as far as a human is concerned.
// `.trim()` removes leading and trailing whitespace, so trim first and
// compare after.
// The short form is `if (!value.trim())` — an empty string is falsy.
// Store the trimmed value, do not just test it, or the spaces get saved.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const userNameInputElement = document.getElementById("userNameInput");

  userNameInputElement.value = "   ";
  console.log("raw is empty?", userNameInputElement.value === "");
  console.log("trimmed is empty?", userNameInputElement.value.trim() === "");

  userNameInputElement.value = "  Ada Lovelace  ";
  const cleanName = userNameInputElement.value.trim();
  console.log("raw length:", userNameInputElement.value.length);
  console.log("clean length:", cleanName.length, "->", JSON.stringify(cleanName));

  userNameInputElement.value = cleanName;
}

// ---- OUTPUT ----
// Browser: the name box ends up holding "Ada Lovelace" with no stray spaces.
// Console: raw is empty? false
//          trimmed is empty? true
//          raw length: 16
//          clean length: 12 -> "Ada Lovelace"

// ---- ANSWER ----
// Trim first, then check — and save the trimmed value back into the field.
