/* =============================================================
   10-DOM / 02-selecting-elements / Q16
   ============================================================= */

// ---- QUESTION ----
// How do you use combined CSS selectors (descendant, child, group, pseudo-class) in querySelectorAll?

// ---- EXPLANATION ----
// querySelectorAll has the full power of CSS selectors:
// "ul li" (descendant), "ul > li" (direct child), "h1, h2" (group),
// "li:first-child", "li:not(.done)".
// This shortens code - reducing the need to loop and filter.
// Trap: a very long selector becomes hard to read and can break if the HTML changes.

// ---- CODE ----
if (typeof document === "undefined") {
  console.log("This file is meant for the browser. Open it with the index.html in this folder, or paste the code into the browser console.");
} else {
  console.log("all li inside a ul:", document.querySelectorAll("ul li").length);
  console.log("direct child li:", document.querySelectorAll("#taskList > li").length);
  console.log("h1 and h2 combined:", document.querySelectorAll("h1, h2").length);
  console.log("first li:", document.querySelector("#taskList li:first-child").textContent);
  console.log("last li:", document.querySelector("#taskList li:last-child").textContent);
  console.log("li without the done class:", document.querySelectorAll("#taskList li:not(.done)").length);
}

// ---- OUTPUT ----
// Console: all li inside a ul: 3
//          direct child li: 3
//          h1 and h2 combined: around 8
//          first li: Learn selectors
//          last li: Build a todo app
//          li without the done class: 3

// ---- ANSWER ----
// Full CSS selector syntax works in querySelectorAll - ">", ",", ":not()" and more.
