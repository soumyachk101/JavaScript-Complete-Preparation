/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q05
   ============================================================= */

// ---- QUESTION ----
// What does the old boolean third argument of addEventListener mean?

// ---- EXPLANATION ----
// Before the options object existed, the third argument was a plain boolean
// called useCapture. true means capture phase, false means bubble phase.
// So addEventListener("click", handler, true) is the same as passing
// { capture: true }, and false is the same as leaving it out.
// The trap is reading that boolean as "once" or "passive" - it never was.
// Old code in the wild is full of the bare true, so you must recognise it.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const outerBox = document.getElementById("outerBox");
  const middleBox = document.getElementById("middleBox");
  const innerButton = document.getElementById("innerButton");

  outerBox.addEventListener("click", function () {
    console.log("outerBox with the old boolean true -> capture");
  }, true);

  middleBox.addEventListener("click", function () {
    console.log("middleBox with the old boolean false -> bubble");
  }, false);

  innerButton.addEventListener("click", function () {
    console.log("innerButton with no third argument -> bubble");
  });

  innerButton.click();
}

// ---- OUTPUT ----
// Browser: nothing visible; the console shows the capture listener first.
// Console: outerBox with the old boolean true -> capture
//          innerButton with no third argument -> bubble
//          middleBox with the old boolean false -> bubble

// ---- ANSWER ----
// The legacy third argument is useCapture: true equals { capture: true }, false and
// omitted both mean the bubble phase.
