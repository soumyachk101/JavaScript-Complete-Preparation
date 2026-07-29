/* =============================================================
   11-Events / 01-listener-basics / Q15
   ============================================================= */

// ---- QUESTION ----
// Why does a script placed in `<head>` without `defer` find `null` when it
// looks for elements?

// ---- EXPLANATION ----
// The HTML parser runs top to bottom. A plain script tag in the head is
// executed immediately, before the body has been parsed, so the elements you
// want simply do not exist in the DOM yet.
// getElementById then returns null and addEventListener on null throws
// "Cannot read properties of null".
// The three fixes are: put the script just before </body>, add the defer
// attribute, or wrap the code in a DOMContentLoaded listener.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  // A half parsed page imitated with a container whose children do not exist
  // yet - exactly what a head script sees.
  const halfParsedPage = document.createElement("div");
  console.log("searched too early, found:", halfParsedPage.querySelector("#lateButton"));

  halfParsedPage.innerHTML = "<button id=\"lateButton\">Late</button>";
  console.log("after parsing, found a:", halfParsedPage.querySelector("#lateButton").tagName);

  // This file is loaded at the bottom of the page, so the real button exists.
  const lateButton = document.getElementById("lateButton");
  lateButton.addEventListener("click", function () {
    console.log("real late button reacted because the script ran late enough");
  });

  lateButton.click();
}

// ---- OUTPUT ----
// Browser: the Late button works because the script tag sits before </body>.
// Console: searched too early, found: null
//          after parsing, found a: BUTTON
//          real late button reacted because the script ran late enough

// ---- ANSWER ----
// A head script runs before the body exists, so queries return null; use
// defer, a bottom script tag, or DOMContentLoaded.
