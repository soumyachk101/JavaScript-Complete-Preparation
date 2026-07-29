/* =============================================================
   07-Arrays / 02-add-and-remove / Q19
   ============================================================= */

// ---- QUESTION ----
// Add an item to the end, to the front, and into the middle of a list using the
// spread operator only, so the original array is never mutated.

// ---- EXPLANATION ----
// Spread (...) spreads all the items of an existing array into a new array.
// [...list, item] = add at the end, [item, ...list] = add at the front - no mutation at all.
// To insert in the middle, use slice to split it into two parts and place the item in between.
// In React state or Redux, mutation is forbidden, so this pattern is the standard.
// Trap: this is shallow, the inner objects are still shared, and it can be a bit slower on large arrays.

// ---- CODE ----
const baseSkillList = ["html", "css", "js"];

const appendedSkillList = [...baseSkillList, "react"];
const prependedSkillList = ["typing", ...baseSkillList];
const insertedSkillList = [
  ...baseSkillList.slice(0, 2),
  "sass",
  ...baseSkillList.slice(2),
];

console.log("baseSkillList ->", baseSkillList);
console.log("Append at end ->", appendedSkillList);
console.log("Prepend at front ->", prependedSkillList);
console.log("Insert at index 2 ->", insertedSkillList);
console.log("Original untouched? ->", baseSkillList.length === 3);
console.log("New array is a different object? ->", baseSkillList !== appendedSkillList);

// ---- OUTPUT ----
// baseSkillList -> [ 'html', 'css', 'js' ]
// Append at end -> [ 'html', 'css', 'js', 'react' ]
// Prepend at front -> [ 'typing', 'html', 'css', 'js' ]
// Insert at index 2 -> [ 'html', 'css', 'sass', 'js' ]
// Original untouched? -> true
// New array is a different object? -> true

// ---- ANSWER ----
// Writing [...list, item] or [item, ...list] with spread keeps the original array completely safe.
// To insert in the middle, split with slice into two parts and place the item in between.
