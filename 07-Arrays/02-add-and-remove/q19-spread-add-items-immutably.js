/* =============================================================
   07-Arrays / 02-add-and-remove / Q19
   ============================================================= */

// ---- QUESTION ----
// Add an item to the end, to the front, and into the middle of a list using the
// spread operator only, so the original array is never mutated.

// ---- BEKKHA (Bangla) ----
// Spread (...) purano array-er sob item ekta notun array-e chhoriye dey.
// [...list, item] = sesh-e add, [item, ...list] = samne add - kono mutation nei.
// Majhkhane dhokate slice diye du bhag kore majhe item boshiye dite hoy.
// React state ba Redux-e mutation nishiddho, tai ei pattern-i standard.
// Trap: eta shallow, bhitorer object gulo ekhono share hoy, ar boro array-e ektu slow.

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

// ---- UTTOR (short answer) ----
// Spread diye [...list, item] ba [item, ...list] likhle original array ekdom safe thake.
// Majhe dhokate slice diye du tukro kore majhkhane item boshate hoy.
