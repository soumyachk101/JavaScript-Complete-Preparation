/* =============================================================
   11-Events / 05-form-events / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you show a validation message while the user is still typing?

// ---- EXPLANATION ----
// Hook the same check to the "input" event so the message updates on every
// keystroke instead of only at submit time.
// Keep the rule in one named function and call it from both places, so the
// live hint and the submit check can never disagree with each other.
// Do not shout at an empty field the moment the page loads: treat empty as
// "nothing to say yet" rather than as an error.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const liveEmailInput = document.getElementById("liveEmailInput");
  const liveMessage = document.getElementById("liveMessage");

  function describeEmail(emailText) {
    if (emailText === "") {
      return "";
    }
    return emailText.includes("@") ? "Looks like an email." : "Still missing the @ sign.";
  }

  liveEmailInput.addEventListener("input", function (inputEvent) {
    liveMessage.textContent = describeEmail(inputEvent.target.value.trim());
    console.log(inputEvent.target.value, "->", liveMessage.textContent);
  });

  liveEmailInput.value = "ada";
  liveEmailInput.dispatchEvent(new Event("input", { bubbles: true }));

  liveEmailInput.value = "ada@";
  liveEmailInput.dispatchEvent(new Event("input", { bubbles: true }));

  liveEmailInput.value = "ada@example.com";
  liveEmailInput.dispatchEvent(new Event("input", { bubbles: true }));
}

// ---- OUTPUT ----
// Browser: the hint under the field ends on "Looks like an email.".
// Console: ada -> Still missing the @ sign.
//          ada@ -> Looks like an email.
//          ada@example.com -> Looks like an email.

// ---- ANSWER ----
// Run the validation rule from an "input" listener so feedback appears per
// keystroke, and reuse the same function at submit time.
