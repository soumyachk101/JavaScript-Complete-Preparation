/* =============================================================
   10-DOM / 01-dom-introduction / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you read and change the browser tab title from JavaScript?

// ---- EXPLANATION ----
// document.title can be both read and written - writing it changes the
// tab's name immediately.
// This is useful in real apps: showing an unread count like "(3) Inbox".
// Trap: this changes the <title> tag, not the page's <h1> heading - the two are different.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const originalTitleText = document.title;
  console.log("Previous title:", originalTitleText);

  const unreadMessageCount = 3;
  document.title = "(" + unreadMessageCount + ") " + originalTitleText;
  console.log("New title:", document.title);

  const pageHeadingElement = document.getElementById("pageTitle");
  console.log("h1 is still:", pageHeadingElement.textContent);
}

// ---- OUTPUT ----
// Browser: the tab's name becomes "(3) 10-DOM / 01-dom-introduction".
// Console: Previous title: 10-DOM / 01-dom-introduction
//          New title: (3) 10-DOM / 01-dom-introduction
//          h1 is still: DOM Practice Page

// ---- ANSWER ----
// document.title reads/writes the tab's name; the h1 is a separate thing.
