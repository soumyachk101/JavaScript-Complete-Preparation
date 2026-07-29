/* =============================================================
   11-Events / 01-listener-basics / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you pass your own arguments to an event handler?

// ---- EXPLANATION ----
// The browser always calls the listener with exactly one argument, the event
// object, so you cannot hand it extra values directly.
// Wrap the real function in a small listener that calls it with whatever
// arguments you want.
// Writing addEventListener("click", greetUser("Ada")) is the classic bug:
// that calls greetUser immediately and registers its return value, usually
// undefined, so nothing happens on click.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const greetButtons = document.querySelectorAll(".greet-button");

  function greetUser(userName, greetingWord) {
    console.log(greetingWord + ", " + userName + "!");
  }

  greetButtons.forEach(function (greetButton) {
    const nameFromMarkup = greetButton.dataset.name;

    greetButton.addEventListener("click", function () {
      greetUser(nameFromMarkup, "Hello");
    });
  });

  greetButtons.forEach(function (greetButton) {
    greetButton.click();
  });
}

// ---- OUTPUT ----
// Browser: each greet button logs a greeting built from its data-name.
// Console: Hello, Ada!
//          Hello, Grace!

// ---- ANSWER ----
// Register a wrapper function that calls your real function with the extra
// arguments; never call the function inside addEventListener.
