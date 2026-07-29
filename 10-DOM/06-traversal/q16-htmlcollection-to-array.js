/* =============================================================
   10-DOM / 06-traversal / Q16
   ============================================================= */

// ---- QUESTION ----
// Why do you have to convert an HTMLCollection before using map or filter?

// ---- EXPLANATION ----
// An HTMLCollection (what children and getElementsByClassName return) is
// array-LIKE: it has length and numeric indexes, but none of the array methods.
// No map, no filter, no forEach - calling them throws a TypeError.
// Array.from(collection) copies it into a real array, and from that moment you
// get every array method. The copy is also static, which is often what you want.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  const cardCollection = document.getElementById("cardContainer").children;

  console.log("is it an array?", Array.isArray(cardCollection));
  console.log("has map?", typeof cardCollection.map);

  const cardArray = Array.from(cardCollection);
  console.log("after Array.from, is it an array?", Array.isArray(cardArray));

  const cardTitles = cardArray.map(function (cardElement) {
    return cardElement.querySelector(".card-title").textContent;
  });
  console.log("titles:", cardTitles.join(", "));

  const laterCards = cardArray.filter(function (cardElement) {
    return Number(cardElement.dataset.cardId) > 1;
  });
  console.log("cards after the first:", laterCards.length);
}

// ---- OUTPUT ----
// Browser: nothing visible changes.
// Console: is it an array? false
//          has map? undefined
//          after Array.from, is it an array? true
//          titles: First card, Second card, Third card
//          cards after the first: 2

// ---- ANSWER ----
// An HTMLCollection is only array-like; Array.from() turns it into a real array
// with map, filter and the rest.
