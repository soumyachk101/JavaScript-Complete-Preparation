/* =============================================================
   10-DOM / 03-content-and-attributes / Q07
   ============================================================= */

// ---- QUESTION ----
// Why is `element.innerHTML += "..."` a bad way to add content?

// ---- BEKKHA (Bangla) ----
// "+=" mane: purata porho -> string join koro -> puro bhitor-ta MUCHE
// abar banao. Fole:
// 1) purano element-er sob event listener ar state (jemon typed input value) chole jay,
// 2) boro list-e eta khub slow.
// Fix: insertAdjacentHTML("beforeend", ...) ba appendChild use koro.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("Ei file browser-e chole. HTML-er sathe kholo, ba browser console-e code-ta paste koro.");
} else {
  const taskListElement = document.getElementById("taskList");
  const firstTaskElement = taskListElement.querySelector(".task");

  firstTaskElement.addEventListener("click", function () {
    console.log("Listener ekhono beche ache");
  });

  taskListElement.innerHTML += "<li class='task'>Added with +=</li>";
  const firstTaskAfterRebuild = taskListElement.querySelector(".task");

  console.log("Ki ek-i element?", firstTaskElement === firstTaskAfterRebuild);
  console.log("Purano element ekhono page-e ache?", document.contains(firstTaskElement));

  taskListElement.insertAdjacentHTML("beforeend", "<li class='task'>Added safely</li>");
  console.log("insertAdjacentHTML kichu bhange na.");
}

// ---- OUTPUT ----
// Browser: list-e "Added with +=" ar "Added safely" duita item joma hobe.
//          Prothom item-e click korle console-e kichu ashbe na (listener mara geche).
// Console: Ki ek-i element? false
//          Purano element ekhono page-e ache? false
//          insertAdjacentHTML kichu bhange na.

// ---- UTTOR (short answer) ----
// "+=" puro bhitor-ta rebuild kore - listener mare ar slow; insertAdjacentHTML nao.
