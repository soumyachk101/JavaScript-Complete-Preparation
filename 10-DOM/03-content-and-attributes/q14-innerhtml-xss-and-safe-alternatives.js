/* =============================================================
   10-DOM / 03-content-and-attributes / Q14
   ============================================================= */

// ---- QUESTION ----
// What exactly does an XSS payload do to `innerHTML`, and what are the safe alternatives?

// ---- EXPLANATION ----
// innerHTML parses the string as real HTML, so any tag inside it becomes a
// live element - including one carrying an event handler that fires immediately.
// A plain <script> tag inserted this way does NOT run, which fools people into
// thinking innerHTML is safe. Handlers like onerror and onload still run.
// Two safe alternatives: put the text in textContent, or build the element
// yourself with createElement and set only the attributes you decided on.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const outputBoxElement = document.getElementById("outputBox");
  const attackerComment = '<img src="broken.png" onerror="console.log(\'STOLEN: \' + document.cookie)">';

  outputBoxElement.innerHTML = attackerComment;
  console.log("unsafe -> live img element created:", outputBoxElement.querySelector("img") !== null);

  outputBoxElement.textContent = attackerComment;
  console.log("safe way 1 -> img created:", outputBoxElement.querySelector("img") !== null);

  outputBoxElement.textContent = "";
  const commentParagraph = document.createElement("p");
  commentParagraph.textContent = attackerComment;
  outputBoxElement.appendChild(commentParagraph);
  console.log("safe way 2 -> img created:", outputBoxElement.querySelector("img") !== null);
  console.log("safe way 2 -> shown as text:", commentParagraph.textContent.startsWith("<img"));
}

// ---- OUTPUT ----
// Browser: a broken image icon flashes in #outputBox, then the box shows the
//          payload as ordinary readable text inside a paragraph.
// Console: STOLEN: (whatever cookies the page has)
//          unsafe -> live img element created: true
//          safe way 1 -> img created: false
//          safe way 2 -> img created: false
//          safe way 2 -> shown as text: true

// ---- ANSWER ----
// innerHTML executes attacker markup; use textContent or createElement for anything a user typed.
