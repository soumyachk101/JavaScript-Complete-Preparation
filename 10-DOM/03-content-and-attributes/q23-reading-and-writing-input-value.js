/* =============================================================
   10-DOM / 03-content-and-attributes / Q23
   ============================================================= */

// ---- QUESTION ----
// How do you read what a user typed and check that it is not blank?

// ---- EXPLANATION ----
// input.value is always a string, and it is "" when the field is empty -
// never null and never undefined.
// Users leave stray spaces, so trim() before you validate: "   " is truthy as
// a string but empty once trimmed.
// The standard check is `if (typedName === "")` after trimming, or the shorter
// `if (!typedName)`. For a number input, value is still a string - convert it.
// Writing input.value = "" is how you clear a field after a successful submit.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const userNameInputElement = document.getElementById("userNameInput");
  const outputBoxElement = document.getElementById("outputBox");

  userNameInputElement.value = "   Ada Lovelace   ";
  const rawTypedName = userNameInputElement.value;
  const cleanedName = rawTypedName.trim();

  console.log("raw:", JSON.stringify(rawTypedName));
  console.log("trimmed:", JSON.stringify(cleanedName));

  if (cleanedName === "") {
    outputBoxElement.textContent = "Please enter your name.";
  } else {
    outputBoxElement.textContent = "Welcome, " + cleanedName;
  }
  console.log("message shown:", outputBoxElement.textContent);

  userNameInputElement.value = "     ";
  console.log("spaces only - truthy before trim?", Boolean(userNameInputElement.value));
  console.log("spaces only - empty after trim?", userNameInputElement.value.trim() === "");

  userNameInputElement.value = "";
  console.log("field cleared, length:", userNameInputElement.value.length);
}

// ---- OUTPUT ----
// Browser: #outputBox shows "Welcome, Ada Lovelace" and the name input ends up empty.
// Console: raw: "   Ada Lovelace   "
//          trimmed: "Ada Lovelace"
//          message shown: Welcome, Ada Lovelace
//          spaces only - truthy before trim? true
//          spaces only - empty after trim? true
//          field cleared, length: 0

// ---- ANSWER ----
// input.value is always a string - trim it first, then compare against "" to catch blank input.
