/* =============================================================
   10-DOM / 07-events-basics / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you stop a link from navigating with `event.preventDefault()`?

// ---- EXPLANATION ----
// Some elements have a built-in browser action: a link navigates, a checkbox
// toggles, a form submits. preventDefault cancels that built-in action only.
// The event still travels up the tree as usual - preventDefault and
// stopPropagation are independent tools.
// event.defaultPrevented afterwards tells you whether it was cancelled.
// This is how single-page-app routers intercept in-page links.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const demoLink = document.getElementById("demoLink");
  const outputBox = document.getElementById("outputBox");

  demoLink.addEventListener("click", function (clickEvent) {
    clickEvent.preventDefault();
    console.log("Navigation cancelled. href was:", clickEvent.currentTarget.getAttribute("href"));
    console.log("defaultPrevented:", clickEvent.defaultPrevented);
    outputBox.textContent = "The link was clicked but the page did not change.";
  });

  demoLink.click();
}

// ---- OUTPUT ----
// Browser: clicking the demo link stays on the page and the output box shows a message.
// Console: Navigation cancelled. href was: https://example.com
//          defaultPrevented: true

// ---- ANSWER ----
// preventDefault cancels the browser's built-in action; the event still bubbles.
