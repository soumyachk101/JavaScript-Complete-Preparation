/* =============================================================
   10-DOM / 03-content-and-attributes / Q04
   ============================================================= */

// ---- QUESTION ----
// What happens when you assign a string containing tags to `innerHTML`?

// ---- EXPLANATION ----
// Assigning a string to innerHTML makes the browser PARSE that string as
// HTML and build real elements. So <strong>bold</strong> actually becomes bold.
// The previous content is completely erased.
// Trap: never put user-provided text directly into innerHTML (see Q05).

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const outputBoxElement = document.getElementById("outputBox");

  outputBoxElement.innerHTML = "<strong>Bold text</strong> and <em>italic text</em>";
  console.log("Number of elements inside now:", outputBoxElement.children.length);
  console.log("First child's tag:", outputBoxElement.children[0].tagName);

  const textVersionBox = document.querySelector(".card-text");
  textVersionBox.textContent = "<strong>This tag will not work</strong>";
  console.log("With textContent, the tag stays literal.");
}

// ---- OUTPUT ----
// Browser: #outputBox shows "Bold text and italic text" (actually bold/italic);
//          the card's paragraph will literally show "<strong>This tag will not work</strong>".
// Console: Number of elements inside now: 2
//          First child's tag: STRONG
//          With textContent, the tag stays literal.

// ---- ANSWER ----
// innerHTML parses the string as HTML; textContent keeps tags as plain text.
