/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q04
   ============================================================= */

// ---- QUESTION ----
// How do you build a numbered list like "1. Rice" using map() and the index?

// ---- EXPLANATION ----
// Indexes start at 0, but humans count from 1 -> so we do index + 1.
// Using a template literal makes the string concatenation cleaner to read.
// This pattern is used everywhere - menus, invoices, rankings.
// Trap: forgetting index + 1 will make the list start from "0."

// ---- CODE ----
const groceryItems = ["Rice", "Dal", "Mustard Oil"];

const numberedItems = groceryItems.map(function (currentItem, currentIndex) {
  return (currentIndex + 1) + ". " + currentItem;
});

numberedItems.forEach(function (line) {
  console.log(line);
});

// ---- OUTPUT ----
// 1. Rice
// 2. Dal
// 3. Mustard Oil

// ---- ANSWER ----
// map()'s second parameter gives the index; for humans you display index + 1.
