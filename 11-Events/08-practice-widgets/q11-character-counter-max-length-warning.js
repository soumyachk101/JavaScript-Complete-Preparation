/* =============================================================
   11-Events / 08-practice-widgets / Q11
   ============================================================= */

// ---- QUESTION ----
// How do you show a live character count and warn the user as they approach a
// max length?

// ---- EXPLANATION ----
// On every input event, read textarea.value.length and the maxLength
// attribute, then display "used / max" and add a warning class once the
// remaining characters drop below some threshold, like 10.
// Reading maxLength from the element itself (rather than hardcoding the
// number again in JavaScript) keeps the HTML attribute as the single source
// of truth.
// The trap is only checking length === maxLength for the warning - that
// misses the warning zone entirely and only reacts at the exact limit.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const charInput = document.getElementById("charInput");
  const charCountDisplay = document.getElementById("charCountDisplay");
  const warningThreshold = 10;

  charInput.addEventListener("input", function () {
    const maxLength = charInput.maxLength;
    const usedLength = charInput.value.length;
    const remaining = maxLength - usedLength;
    charCountDisplay.textContent = usedLength + " / " + maxLength;
    charCountDisplay.classList.toggle("warning", remaining <= warningThreshold);
    console.log("used:", usedLength, "remaining:", remaining, "warning:", remaining <= warningThreshold);
  });

  charInput.value = "a".repeat(44);
  charInput.dispatchEvent(new Event("input"));
}

// ---- OUTPUT ----
// Browser: the counter updates live and turns into a warning style near the limit.
// Console: used: 44 remaining: 6 warning: true

// ---- ANSWER ----
// Compare maxLength minus the current value length against a threshold on
// every input event to decide when to show the warning state.
