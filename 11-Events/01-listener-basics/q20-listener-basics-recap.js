/* =============================================================
   11-Events / 01-listener-basics / Q20
   ============================================================= */

// ---- QUESTION ----
// What are the listener rules from this folder, shown in one small example?

// ---- EXPLANATION ----
// Register with addEventListener(type, handler, options) and pass the
// function without calling it.
// Name the handler if you ever want to remove it, because removal matches on
// type, function reference and capture flag.
// Prefer addEventListener over the onclick property, which holds only one
// handler and gets overwritten silently.
// Use { once: true } for one time work, and run your script late enough that
// the elements already exist.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const recapButton = document.getElementById("recapButton");

  function handleRecapClick(clickEvent) {
    console.log("named handler on", clickEvent.currentTarget.id);
  }

  recapButton.addEventListener("click", handleRecapClick);
  recapButton.addEventListener("click", function () {
    console.log("a second listener runs too");
  });
  recapButton.addEventListener("click", function () {
    console.log("once listener, first click only");
  }, { once: true });

  recapButton.click();

  recapButton.removeEventListener("click", handleRecapClick);
  console.log("named handler removed");

  recapButton.click();
}

// ---- OUTPUT ----
// Browser: the Recap button logs less on each following click.
// Console: named handler on recapButton
//          a second listener runs too
//          once listener, first click only
//          named handler removed
//          a second listener runs too

// ---- ANSWER ----
// addEventListener stacks named handlers you can remove, options like once
// automate cleanup, and the script must run after the elements exist.
