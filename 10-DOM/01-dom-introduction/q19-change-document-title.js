/* =============================================================
   10-DOM / 01-dom-introduction / Q19
   ============================================================= */

// ---- QUESTION ----
// How do you read and change the browser tab title from JavaScript?

// ---- BEKKHA (Bangla) ----
// document.title porhleo pao, likhleo bosay - sathe sathe tab-er nam bodlay.
// Real app-e eta kaje lage: "(3) Inbox" er moto unread count dekhate.
// Trap: eta <title> tag bodlay, page-er <h1> heading bodlay na - duita alada.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const originalTitleText = document.title;
  console.log("Age-r title:", originalTitleText);

  const unreadMessageCount = 3;
  document.title = "(" + unreadMessageCount + ") " + originalTitleText;
  console.log("Notun title:", document.title);

  const pageHeadingElement = document.getElementById("pageTitle");
  console.log("h1 kintu ekhono:", pageHeadingElement.textContent);
}

// ---- OUTPUT ----
// Browser: tab-er nam hobe "(3) 10-DOM / 01-dom-introduction".
// Console: Age-r title: 10-DOM / 01-dom-introduction
//          Notun title: (3) 10-DOM / 01-dom-introduction
//          h1 kintu ekhono: DOM Practice Page

// ---- UTTOR (short answer) ----
// document.title read/write kore tab-er nam bodlay; h1 alada jinis.
