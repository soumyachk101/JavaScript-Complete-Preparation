/* =============================================================
   10-DOM / 02-selecting-elements / Q09
   ============================================================= */

// ---- QUESTION ----
// What are the practical differences between a NodeList and an HTMLCollection?

// ---- BEKKHA (Bangla) ----
// HTMLCollection: getElementsBy* theke ase, LIVE, forEach nei.
// NodeList (querySelectorAll theke): STATIC, forEach ache.
// Duitai array noy - map/filter chaile convert korte hobe.
// Mone rakhar niyom: "querySelectorAll = photo, getElementsBy* = live video".

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const liveCollection = document.getElementsByClassName("task");
  const staticNodeList = document.querySelectorAll(".task");

  console.log("Age -> live:", liveCollection.length, "| static:", staticNodeList.length);

  const extraTaskItem = document.createElement("li");
  extraTaskItem.className = "task";
  extraTaskItem.textContent = "Notun kaj";
  document.getElementById("taskList").appendChild(extraTaskItem);

  console.log("Pore -> live:", liveCollection.length, "| static:", staticNodeList.length);
  console.log("forEach -> collection:", typeof liveCollection.forEach, "| nodelist:", typeof staticNodeList.forEach);
}

// ---- OUTPUT ----
// Browser: list-e "Notun kaj" joma hobe.
// Console: Age -> live: 3 | static: 3
//          Pore -> live: 4 | static: 3
//          forEach -> collection: undefined | nodelist: function

// ---- UTTOR (short answer) ----
// HTMLCollection live kintu forEach nei; NodeList static kintu forEach ache.
