/* =============================================================
   10-DOM / 02-selecting-elements / Q08
   ============================================================= */

// ---- QUESTION ----
// What does `querySelectorAll` return, and how do you loop over it?

// ---- BEKKHA (Bangla) ----
// querySelectorAll ekta STATIC NodeList dey - matching sob element.
// NodeList-e forEach ACHE (HTMLCollection-e nei), tai direct loop kora jay.
// Kintu map/filter nei - tai olo dorkar hole Array.from koro.
// Na pele khali NodeList (length 0), null noy.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const taskNodeList = document.querySelectorAll("#taskList .task");

  console.log("Koyta:", taskNodeList.length);
  console.log("Kon jinis:", taskNodeList.constructor.name);
  console.log("forEach ache?", typeof taskNodeList.forEach);
  console.log("map ache?", typeof taskNodeList.map);

  taskNodeList.forEach(function (taskItemElement, itemIndex) {
    console.log(itemIndex + 1, taskItemElement.textContent);
  });
}

// ---- OUTPUT ----
// Console: Koyta: 3
//          Kon jinis: NodeList
//          forEach ache? function
//          map ache? undefined
//          1 Learn selectors
//          2 Learn events
//          3 Build a todo app

// ---- UTTOR (short answer) ----
// Static NodeList dey; forEach direct chole, map-er jonno array banate hobe.
