/* =============================================================
   11-Events / 04-keyboard-events / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you detect the four arrow keys and turn them into a direction?

// ---- EXPLANATION ----
// The arrow keys report key values "ArrowUp", "ArrowDown", "ArrowLeft" and
// "ArrowRight". A switch or a small lookup object turns them into whatever
// your app needs: a direction, a step, a menu move.
// Two traps. The old IE names were "Up" and "Left" with no "Arrow" prefix.
// And arrows scroll the page by default, so call preventDefault() when you
// are handling them yourself.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const stepByArrowKey = {
    ArrowUp: "move up",
    ArrowDown: "move down",
    ArrowLeft: "move left",
    ArrowRight: "move right"
  };

  document.addEventListener("keydown", function (keyEvent) {
    const chosenMove = stepByArrowKey[keyEvent.key];
    if (chosenMove === undefined) {
      return;
    }
    keyEvent.preventDefault();
    console.log(keyEvent.key, "->", chosenMove);
  });

  ["ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft", "Enter"].forEach(function (arrowKeyName) {
    document.dispatchEvent(new KeyboardEvent("keydown", { key: arrowKeyName, code: arrowKeyName, bubbles: true, cancelable: true }));
  });
}

// ---- OUTPUT ----
// Browser: the page no longer scrolls when you press the arrow keys.
// Console: ArrowUp -> move up
//          ArrowRight -> move right
//          ArrowDown -> move down
//          ArrowLeft -> move left

// ---- ANSWER ----
// Match event.key against "ArrowUp", "ArrowDown", "ArrowLeft" and
// "ArrowRight", and preventDefault() to stop the page scrolling.
