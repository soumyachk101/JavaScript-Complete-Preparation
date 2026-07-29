/* =============================================================
   10-DOM / 03-content-and-attributes / Q10
   ============================================================= */

// ---- QUESTION ----
// How do you add or change an attribute with `setAttribute`?

// ---- EXPLANATION ----
// setAttribute("name", "value") changes an attribute if it exists, or
// creates a new one if it doesn't.
// If the value isn't a string, the browser converts it to a string automatically.
// This is very common for setting accessibility attributes (aria-label, role).
// Trap: setting class with setAttribute("class", ...) erases the old
// classes - classList.add is better for that.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const cardButtonElement = document.getElementById("cardButton");

  cardButtonElement.setAttribute("title", "Click this button");
  cardButtonElement.setAttribute("aria-label", "Card action button");
  cardButtonElement.setAttribute("data-clicks", 0);

  console.log("title:", cardButtonElement.getAttribute("title"));
  console.log("aria-label:", cardButtonElement.getAttribute("aria-label"));
  console.log("data-clicks type:", typeof cardButtonElement.getAttribute("data-clicks"));
  console.log("current markup:", cardButtonElement.outerHTML.slice(0, 70));
}

// ---- OUTPUT ----
// Browser: hovering over the card's button shows the tooltip "Click this button".
// Console: title: Click this button
//          aria-label: Card action button
//          data-clicks type: string
//          current markup: <button class="card-button" id="cardButton" title="Click this

// ---- ANSWER ----
// setAttribute(name, value) sets/updates an attribute, and the value becomes a string.
