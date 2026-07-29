/* =============================================================
   11-Events / 01-listener-basics / Q04
   ============================================================= */

// ---- QUESTION ----
// How does an inline `onclick` attribute in the HTML compare with
// `addEventListener` in a script?

// ---- EXPLANATION ----
// An inline onclick="..." attribute is JavaScript written inside HTML.
// The browser turns it into a listener while parsing, so it is registered
// before any script at the bottom of the page runs.
// It works, but it mixes markup with behaviour, allows only one handler,
// runs its code in an odd scope, and is blocked by strict Content Security
// Policy. addEventListener keeps behaviour in the JS file and allows many
// handlers, which is why it is the version used in real projects.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const inlineButton = document.getElementById("inlineButton");

  console.log("attribute text in the HTML:", inlineButton.getAttribute("onclick"));

  inlineButton.addEventListener("click", function () {
    console.log("addEventListener handler fired second");
  });

  inlineButton.click();
}

// ---- OUTPUT ----
// Browser: clicking Inline onclick logs both the inline line and the
//          addEventListener line.
// Console: attribute text in the HTML: console.log('inline onclick attribute fired');
//          inline onclick attribute fired
//          addEventListener handler fired second

// ---- ANSWER ----
// Inline onclick works but hides behaviour in the markup and allows only one
// handler; addEventListener is the maintainable choice.
