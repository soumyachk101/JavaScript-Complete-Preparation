/* =============================================================
   11-Events / 05-form-events / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you build a live character counter for a textarea?

// ---- EXPLANATION ----
// A textarea fires the same "input" event as a text field, once per change,
// so it is the right hook for live feedback.
// Read .value.length for the count and compare it against the maxLength
// property, which the browser exposes as a number.
// Using "change" here would leave the counter frozen until the user clicks
// away, which defeats the whole point of a live counter.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const bioTextarea = document.getElementById("bioTextarea");
  const bioCounter = document.getElementById("bioCounter");

  bioTextarea.addEventListener("input", function (inputEvent) {
    const usedCharacters = inputEvent.target.value.length;
    const remainingCharacters = bioTextarea.maxLength - usedCharacters;
    bioCounter.textContent = remainingCharacters + " characters left";
    console.log("used:", usedCharacters, "left:", remainingCharacters);
  });

  bioTextarea.value = "Hi";
  bioTextarea.dispatchEvent(new Event("input", { bubbles: true }));

  bioTextarea.value = "Hi there";
  bioTextarea.dispatchEvent(new Event("input", { bubbles: true }));
}

// ---- OUTPUT ----
// Browser: the counter under the textarea reads "72 characters left".
// Console: used: 2 left: 78
//          used: 8 left: 72

// ---- ANSWER ----
// Listen for "input" on the textarea and write value.length against
// maxLength into a counter element.
