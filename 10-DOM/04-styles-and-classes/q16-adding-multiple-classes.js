/* =============================================================
   10-DOM / 04-styles-and-classes / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you add several classes at once, and why does
// classList.add("rounded shadow") throw?

// ---- EXPLANATION ----
// add() takes any number of arguments, one class per argument, and a spread
// works too when the names live in an array.
// Each argument must be a single TOKEN. A space inside a token is illegal, so
// add("rounded shadow") throws an InvalidCharacterError instead of quietly
// doing something odd - and an empty string throws a SyntaxError.
// That strictness is a feature: it catches the mistake at the call site.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const multiClassBoxElement = document.getElementById("multiClassBox");

  multiClassBoxElement.classList.add("rounded", "shadow");
  console.log("two arguments worked:", multiClassBoxElement.className);

  const wantedClassNames = ["card", "highlight"];
  multiClassBoxElement.classList.add(...wantedClassNames);
  console.log("spread from an array:", multiClassBoxElement.className);

  try {
    multiClassBoxElement.classList.add("extra classes here");
  } catch (tokenError) {
    console.log("space inside one token:", tokenError.name);
  }
}

// ---- OUTPUT ----
// Browser: the box becomes a rounded, shadowed, highlighted card.
// Console: two arguments worked: box rounded shadow
//          spread from an array: box rounded shadow card highlight
//          space inside one token: InvalidCharacterError

// ---- ANSWER ----
// classList.add takes one class per argument (spread an array if needed); a space inside a single argument throws InvalidCharacterError.
