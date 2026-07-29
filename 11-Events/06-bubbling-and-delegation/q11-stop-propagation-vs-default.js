/* =============================================================
   11-Events / 06-bubbling-and-delegation / Q11
   ============================================================= */

// ---- QUESTION ----
// Does stopPropagation() prevent the default browser action?

// ---- EXPLANATION ----
// No. Propagation and the default action are two separate things.
// stopPropagation() only controls which LISTENERS get the event; the browser
// still follows the link, still ticks the checkbox, still submits the form.
// Only preventDefault() cancels the built in behaviour, and it only works when
// the event is cancelable.
// The trap is stopping propagation on a link and being surprised the page
// navigates away anyway.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const agreeCheckbox = document.getElementById("agreeCheckbox");

  agreeCheckbox.addEventListener("click", function (clickEvent) {
    clickEvent.stopPropagation();
    console.log("stopPropagation called; checked is now", clickEvent.target.checked);
  });

  agreeCheckbox.checked = false;
  agreeCheckbox.click();
  console.log("after the click the box is ticked:", agreeCheckbox.checked);

  const demoLink = document.getElementById("demoLink");
  demoLink.addEventListener("click", function (clickEvent) {
    clickEvent.stopPropagation();
    clickEvent.preventDefault();
    console.log("link click: propagation stopped AND navigation prevented");
  });
  demoLink.click();
}

// ---- OUTPUT ----
// Browser: the checkbox really does get ticked; the link does not navigate.
// Console: stopPropagation called; checked is now true
//          after the click the box is ticked: true
//          link click: propagation stopped AND navigation prevented

// ---- ANSWER ----
// stopPropagation() controls listeners only; preventDefault() is what cancels the
// browser's own action.
