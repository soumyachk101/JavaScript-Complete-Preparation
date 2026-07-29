/* =============================================================
   10-DOM / 05-create-insert-remove / Q19
   ============================================================= */

// ---- QUESTION ----
// What are the three ways to empty a container, and which one should you use?

// ---- EXPLANATION ----
// innerHTML = "" is short, but it goes through the HTML parser and it silently
// throws away every child, listener included.
// A while loop with removeChild(firstChild) is the old, always-supported way -
// correct but four lines of noise.
// replaceChildren() with no arguments is the modern one: one call, no parsing,
// and the same method can clear and refill in a single step.
// All three are equivalent in result; replaceChildren is the one to reach for.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const outputBoxElement = document.getElementById("outputBox");
  const cardContainerElement = document.getElementById("cardContainer");
  const taskListElement = document.getElementById("taskList");

  outputBoxElement.innerHTML = "<p>one</p><p>two</p>";
  outputBoxElement.innerHTML = "";
  console.log("after innerHTML = '':", outputBoxElement.childNodes.length);

  while (cardContainerElement.firstChild) {
    cardContainerElement.removeChild(cardContainerElement.firstChild);
  }
  console.log("after the removeChild loop:", cardContainerElement.childNodes.length);

  taskListElement.replaceChildren();
  console.log("after replaceChildren():", taskListElement.childNodes.length);

  const freshItem = document.createElement("li");
  freshItem.className = "task";
  freshItem.textContent = "Cleared and refilled in one call";
  taskListElement.replaceChildren(freshItem);
  console.log("clear plus refill, items:", taskListElement.children.length);
}

// ---- OUTPUT ----
// Browser: the output box, the card container and the task list all go empty,
//          then the list gets one new item back.
// Console: after innerHTML = '': 0
//          after the removeChild loop: 0
//          after replaceChildren(): 0
//          clear plus refill, items: 1

// ---- ANSWER ----
// All three empty a container; replaceChildren() is the modern one and can refill in the same call.
