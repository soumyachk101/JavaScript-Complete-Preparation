/* =============================================================
   10-DOM / 06-traversal / Q19
   ============================================================= */

// ---- QUESTION ----
// Why can looping over a live collection hang the page or skip elements?

// ---- EXPLANATION ----
// A live collection is re-checked on every single read of .length.
// Adding a matching element inside the loop makes length grow as fast as the
// index does, so the condition is never false - the tab freezes.
// Removing inside the loop is the mirror problem: everything shifts down one
// place, so the loop steps straight over the next element.
// Fix: snapshot first with Array.from, or loop backwards when removing.
// The growing loop below carries a safety limit so this file cannot hang you.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const cardContainerElement = document.getElementById("cardContainer");
  const liveCardCollection = cardContainerElement.getElementsByClassName("card");

  const safetyLimit = 6;
  let loopCount = 0;
  for (let cardIndex = 0; cardIndex < liveCardCollection.length; cardIndex++) {
    loopCount = loopCount + 1;
    if (loopCount >= safetyLimit) {
      console.log("safety limit hit - without it this loop would never end");
      break;
    }
    const clonedCard = liveCardCollection[cardIndex].cloneNode(true);
    cardContainerElement.appendChild(clonedCard);
  }

  console.log("live length is now:", liveCardCollection.length);

  const safeCardArray = Array.from(liveCardCollection);
  console.log("snapshot length stays:", safeCardArray.length);
  safeCardArray.forEach(function (cardElement, cardIndex) {
    cardElement.dataset.visitedAt = cardIndex;
  });
  console.log("visited every card safely:", safeCardArray.length);
}

// ---- OUTPUT ----
// Browser: five cloned cards get appended before the safety limit stops the loop.
// Console: safety limit hit - without it this loop would never end
//          live length is now: 8
//          snapshot length stays: 8
//          visited every card safely: 8

// ---- ANSWER ----
// The live collection's length changes as you add or remove inside the loop;
// snapshot it with Array.from first, or iterate backwards when removing.
