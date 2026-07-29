/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q08
   ============================================================= */

// ---- QUESTION ----
// What does event.stopPropagation() actually stop?

// ---- EXPLANATION ----
// stopPropagation() tells the browser not to carry the event to the NEXT
// element on the path. Listeners already reached still ran, and other
// listeners on the SAME element still run.
// So calling it in a bubbling handler means no ancestor ever hears the event.
// The trap is treating it as a general off switch: it does not cancel the
// default browser action and it does not stop listeners on the same element.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const outerBox = document.getElementById("outerBox");
  const middleBox = document.getElementById("middleBox");
  const innerButton = document.getElementById("innerButton");

  innerButton.addEventListener("click", function (clickEvent) {
    console.log("innerButton handles the click and stops it here");
    clickEvent.stopPropagation();
  });

  middleBox.addEventListener("click", function () {
    console.log("middleBox never sees the click");
  });

  outerBox.addEventListener("click", function () {
    console.log("outerBox never sees the click either");
  });

  innerButton.click();
  console.log("done");
}

// ---- OUTPUT ----
// Browser: clicking the inner button leaves the boxes around it unaware.
// Console: innerButton handles the click and stops it here
//          done

// ---- ANSWER ----
// stopPropagation() cuts the event off after the current element, so no further
// ancestor listener runs.
