/* =============================================================
   10-DOM / 05-create-insert-remove / Q02
   ============================================================= */

// ---- QUESTION ----
// When you are BUILDING an element, should you use createTextNode/textContent
// or innerHTML?

// ---- EXPLANATION ----
// document.createTextNode("hi") makes a pure text node - it is never parsed as
// HTML, so tags inside it stay visible characters.
// textContent = "hi" does exactly the same thing in one line, and it is the
// version you will actually write day to day.
// innerHTML hands the string to the HTML parser, so any tag in the data becomes
// a real element - that is the classic injection hole, and it is slower.
// Rule: text from a variable goes in through textContent, not innerHTML.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const outputBoxElement = document.getElementById("outputBox");
  const untrustedComment = "<b>I am supposed to be plain text</b>";

  const safeParagraph = document.createElement("p");
  safeParagraph.appendChild(document.createTextNode(untrustedComment));

  const shortcutParagraph = document.createElement("p");
  shortcutParagraph.textContent = untrustedComment;

  const unsafeParagraph = document.createElement("p");
  unsafeParagraph.innerHTML = untrustedComment;

  console.log("text node -> child elements:", safeParagraph.children.length);
  console.log("textContent -> child elements:", shortcutParagraph.children.length);
  console.log("innerHTML -> child elements:", unsafeParagraph.children.length);
  console.log("innerHTML actually created:", unsafeParagraph.firstElementChild.tagName);

  outputBoxElement.append(safeParagraph, shortcutParagraph, unsafeParagraph);
}

// ---- OUTPUT ----
// Browser: the output box shows the tags literally twice, then the same words
//          once more in real bold - that is the innerHTML version.
// Console: text node -> child elements: 0
//          textContent -> child elements: 0
//          innerHTML -> child elements: 1
//          innerHTML actually created: B

// ---- ANSWER ----
// Build text with textContent (a text node); innerHTML parses the string as HTML, which is slower and unsafe for data.
