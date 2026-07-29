/* =============================================================
   10-DOM / 03-content-and-attributes / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you safely show user-typed text that may contain HTML characters?

// ---- EXPLANATION ----
// The easiest and safest way: textContent = userText. The browser itself
// escapes "<", ">", "&" - you don't need to do anything.
// Need it wrapped with a tag? Create an element (createElement) and put
// just the text into its textContent.
// Trap: don't try to "sanitize" by manually replacing strings - it will be wrong.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const userTypedText = "I'm typing <b>bold</b> & a special character";
  const outputBoxElement = document.getElementById("outputBox");

  const messageParagraph = document.createElement("p");
  messageParagraph.className = "user-message";
  messageParagraph.textContent = userTypedText;

  outputBoxElement.textContent = "";
  outputBoxElement.appendChild(messageParagraph);

  console.log("Displayed text:", messageParagraph.textContent);
  console.log("Browser's escaped markup:", messageParagraph.innerHTML);
}

// ---- OUTPUT ----
// Browser: #outputBox literally shows - I'm typing <b>bold</b> & a special character
// Console: Displayed text: I'm typing <b>bold</b> & a special character
//          Browser's escaped markup: I'm typing &lt;b&gt;bold&lt;/b&gt; &amp; a special character

// ---- ANSWER ----
// Create an element + put the user text into its textContent - the browser escapes it automatically.
