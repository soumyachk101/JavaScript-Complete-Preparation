/* =============================================================
   10-DOM / 02-selecting-elements / Q17
   ============================================================= */

// ---- QUESTION ----
// How do you get the first, last and Nth element from a NodeList safely?

// ---- BEKKHA (Bangla) ----
// Index diye: list[0] prothom, list[list.length - 1] sesh.
// NodeList-e .item(i) method-o ache, ar array-te convert korle .at(-1) chole.
// Trap: khali list-e list[0] undefined dey (null noy), tarpor property
// dhorle crash - tai length age check koro.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const taskNodeList = document.querySelectorAll(".task");

  console.log("Prothom:", taskNodeList[0].textContent);
  console.log("Sesh:", taskNodeList[taskNodeList.length - 1].textContent);
  console.log("item(1) diye:", taskNodeList.item(1).textContent);
  console.log("Array + at(-1):", [...taskNodeList].at(-1).textContent);

  const emptyNodeList = document.querySelectorAll(".no-such-class");
  console.log("Khali list-er [0]:", emptyNodeList[0]);
}

// ---- OUTPUT ----
// Console: Prothom: Learn selectors
//          Sesh: Build a todo app
//          item(1) diye: Learn events
//          Array + at(-1): Build a todo app
//          Khali list-er [0]: undefined

// ---- UTTOR (short answer) ----
// list[0] / list[length-1] / .item(i); khali hole undefined pabe, age check koro.
