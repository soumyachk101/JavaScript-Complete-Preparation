/* =============================================================
   10-DOM / 07-events-basics / Q22
   ============================================================= */

// ---- QUESTION ----
// What is the difference between keydown, keyup and the deprecated keypress?

// ---- EXPLANATION ----
// keydown fires the moment the key goes down, before the character reaches
// the input, and it repeats while the key is held (event.repeat is true).
// keyup fires when the key is released, once, and by then the input's value
// already contains the new character.
// keypress is deprecated: it skipped non-character keys and behaved
// inconsistently. Use keydown for shortcuts and the "input" event for text.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const userNameInput = document.getElementById("userNameInput");

  userNameInput.addEventListener("keydown", function (keyEvent) {
    console.log("keydown - value so far:", keyEvent.currentTarget.value, "| repeat:", keyEvent.repeat);
  });

  userNameInput.addEventListener("keyup", function (keyEvent) {
    console.log("keyup - value now:", keyEvent.currentTarget.value);
  });

  userNameInput.value = "A";
  userNameInput.dispatchEvent(new KeyboardEvent("keydown", { key: "B" }));
  userNameInput.value = "AB";
  userNameInput.dispatchEvent(new KeyboardEvent("keyup", { key: "B" }));
}

// ---- OUTPUT ----
// Browser: typing one letter in the name input logs a keydown then a keyup pair.
// Console: keydown - value so far: A | repeat: false
//          keyup - value now: AB

// ---- ANSWER ----
// keydown fires before the character lands and repeats; keyup fires once after; keypress is deprecated.
