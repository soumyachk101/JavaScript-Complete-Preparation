/* =============================================================
   10-DOM / 02-selecting-elements / Q03
   ============================================================= */

// ---- QUESTION ----
// How does `getElementsByClassName` work and what does it return?

// ---- BEKKHA (Bangla) ----
// Class-er nam diye SOB matching element-er ekta HTMLCollection dey.
// Ekta element-o na pele khali collection dey (length 0), null noy.
// Trap: eta array noy - forEach nei. Index ar length ache, tai for loop
// ba Array.from lage.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const taskItemCollection = document.getElementsByClassName("task");

  console.log("Koyta paoa gelo:", taskItemCollection.length);
  console.log("Prothom item:", taskItemCollection[0].textContent);

  for (let itemIndex = 0; itemIndex < taskItemCollection.length; itemIndex++) {
    console.log(itemIndex, "->", taskItemCollection[itemIndex].textContent);
  }

  const noMatchCollection = document.getElementsByClassName("nothing-here");
  console.log("Na pele:", noMatchCollection.length, "(null noy)");
}

// ---- OUTPUT ----
// Console: Koyta paoa gelo: 3
//          Prothom item: Learn selectors
//          0 -> Learn selectors
//          1 -> Learn events
//          2 -> Build a todo app
//          Na pele: 0 (null noy)

// ---- UTTOR (short answer) ----
// Class-er sob element-er live HTMLCollection dey; na pele length 0.
