/* =============================================================
   11-Events / 03-mouse-and-pointer / Q13
   ============================================================= */

// ---- QUESTION ----
// What does event.button tell you about which mouse button caused the event?

// ---- EXPLANATION ----
// event.button names the single button that changed state for this event:
// 0 is the primary button (usually left), 1 is the middle button or wheel
// press, and 2 is the secondary button (usually right).
// The trap number one: the values are 0 based, so a truthy test like
// if (mouseEvent.button) silently ignores every left click.
// The trap number two: on mousemove no button changed, so button is 0 there
// and means nothing. For "which buttons are held right now" use event.buttons.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const buttonReport = document.getElementById("buttonReport");
  const buttonNames = { 0: "primary (left)", 1: "middle (wheel)", 2: "secondary (right)" };

  buttonReport.addEventListener("mousedown", function (mouseEvent) {
    console.log("button:", mouseEvent.button, "means", buttonNames[mouseEvent.button]);
  });

  [0, 1, 2].forEach(function (buttonNumber) {
    buttonReport.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, button: buttonNumber, clientX: 40, clientY: 12 }));
  });
}

// ---- OUTPUT ----
// Browser: pressing each mouse button on the button report box logs its number.
// Console: button: 0 means primary (left)
//          button: 1 means middle (wheel)
//          button: 2 means secondary (right)

// ---- ANSWER ----
// event.button is 0 for left, 1 for middle and 2 for right, and because 0 is
// falsy you must compare it explicitly.
