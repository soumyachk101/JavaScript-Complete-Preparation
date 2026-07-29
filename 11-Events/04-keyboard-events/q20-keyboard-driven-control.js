/* =============================================================
   11-Events / 04-keyboard-events / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you put it all together into a small keyboard driven control that
// moves a box with the arrow keys?

// ---- EXPLANATION ----
// This recap uses one document keydown listener and everything from this
// folder: event.key for the arrows and Escape, event.repeat to allow smooth
// repeated movement, preventDefault() to stop the page scrolling, and
// keyEvent.target so the shortcut ignores keys typed into an input.
// Shift acts as a speed modifier, and Escape sends the box back home.
// One listener plus a lookup table beats a pile of separate listeners.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const moverBox = document.getElementById("moverBox");
  const moverPosition = document.getElementById("moverPosition");
  const stepByArrowKey = { ArrowLeft: -1, ArrowRight: 1 };
  let currentPosition = 0;

  function renderPosition() {
    moverBox.style.marginLeft = currentPosition + "px";
    moverPosition.textContent = String(currentPosition);
  }

  document.addEventListener("keydown", function (keyEvent) {
    if (keyEvent.target.tagName === "INPUT") {
      return;
    }
    if (keyEvent.key === "Escape") {
      currentPosition = 0;
      renderPosition();
      console.log("Escape -> position reset to", currentPosition);
      return;
    }
    const direction = stepByArrowKey[keyEvent.key];
    if (direction === undefined) {
      return;
    }
    keyEvent.preventDefault();
    currentPosition = currentPosition + direction * (keyEvent.shiftKey ? 50 : 10);
    renderPosition();
    console.log(keyEvent.key, "repeat:", keyEvent.repeat, "-> position", currentPosition);
  });

  renderPosition();

  document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", code: "ArrowRight", bubbles: true, cancelable: true }));
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", code: "ArrowRight", repeat: true, bubbles: true, cancelable: true }));
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", code: "ArrowRight", shiftKey: true, bubbles: true, cancelable: true }));
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape", bubbles: true, cancelable: true }));
}

// ---- OUTPUT ----
// Browser: the box slides right on the arrow keys, jumps further with Shift,
//          and snaps back to 0 on Escape; the page never scrolls.
// Console: ArrowRight repeat: false -> position 10
//          ArrowRight repeat: true -> position 20
//          ArrowRight repeat: false -> position 70
//          Escape -> position reset to 0

// ---- ANSWER ----
// One document keydown listener plus event.key, modifier flags and
// preventDefault() is enough to build a complete keyboard driven control.
