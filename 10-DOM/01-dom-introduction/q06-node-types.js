/* =============================================================
   10-DOM / 01-dom-introduction / Q06
   ============================================================= */

// ---- QUESTION ----
// What do the nodeType numbers 1, 3 and 8 mean?

// ---- BEKKHA (Bangla) ----
// nodeType ekta number diye bole node-ta ki dhoroner.
// 1 = element, 3 = text, 8 = comment, 9 = document nije.
// nodeName-o dekhte paro - text node-er nodeName hoy "#text".
// Trap: number mone rakhar cheye `node.nodeType === Node.ELEMENT_NODE`
// likhle code beshi porhte shohoj.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const taskListElement = document.getElementById("taskList");

  taskListElement.childNodes.forEach(function (childNode) {
    console.log(childNode.nodeType, childNode.nodeName);
  });

  console.log("ELEMENT_NODE ki?", Node.ELEMENT_NODE);
  console.log("TEXT_NODE ki?", Node.TEXT_NODE);
  console.log("document nije-r nodeType:", document.nodeType);
}

// ---- OUTPUT ----
// Console: 3 #text
//          1 LI
//          3 #text
//          1 LI
//          3 #text
//          1 LI
//          3 #text
//          ELEMENT_NODE ki? 1
//          TEXT_NODE ki? 3
//          document nije-r nodeType: 9

// ---- UTTOR (short answer) ----
// 1 = element, 3 = text, 8 = comment, 9 = document.
