/* =============================================================
   07-Arrays / 03-search-and-check / Q22
   ============================================================= */

// ---- QUESTION ----
// Write a reliable array equality check using a length comparison plus every() with
// index-based element comparison, and extend it to handle NaN and arrays of objects.

// ---- BEKKHA (Bangla) ----
// Sothik uttor: age length compare koro, tarpor every((value, position) => ...) diye milao.
// every()-er second parameter index dey, tai onno array-er ekoi position-er value pawa jay.
// Length check age korar karon - eta o(1), ar khali every() holo [1] vs [1,2] bhul bolto.
// NaN handle korte Object.is() use koro, karon Object.is(NaN, NaN) true dey.
// Trap: eta shallow compare - nested array ba object holo abar reference-e atke jabe,
// tai object array-er jonno nijer comparator (jemon id compare) pass korte hobe.

// ---- CODE ----
function areArraysEqual(leftList, rightList, compareValues = Object.is) {
  if (leftList.length !== rightList.length) {
    return false;
  }
  return leftList.every((value, position) => compareValues(value, rightList[position]));
}

const originalTags = ["news", "sports", "tech"];
const copiedTags = ["news", "sports", "tech"];
const shuffledTags = ["sports", "news", "tech"];

console.log("Step 1 - original tags:", originalTags);
console.log("Step 2 - equal contents:", areArraysEqual(originalTags, copiedTags));
console.log("Step 3 - different order:", areArraysEqual(originalTags, shuffledTags));
console.log("Step 4 - different length:", areArraysEqual(originalTags, ["news", "sports"]));
console.log("Step 5 - both empty:", areArraysEqual([], []));

console.log("Step 6 - NaN handled by Object.is:", areArraysEqual([NaN, 1], [NaN, 1]));
console.log("Step 7 - strict === would have failed:", NaN === NaN);
console.log("Step 8 - undefined vs null kept distinct:", areArraysEqual([undefined], [null]));
console.log("Step 9 - JSON shortcut got this wrong:", JSON.stringify([undefined]) === JSON.stringify([null]));

const leftUsers = [{ id: 1, name: "Rahim" }, { id: 2, name: "Karim" }];
const rightUsers = [{ id: 1, name: "Rahim" }, { id: 2, name: "Karim" }];

console.log("Step 10 - object arrays with default comparator:", areArraysEqual(leftUsers, rightUsers));

const compareUsersById = (leftUser, rightUser) => leftUser.id === rightUser.id;
console.log("Step 11 - object arrays with id comparator:", areArraysEqual(leftUsers, rightUsers, compareUsersById));
console.log("Step 12 - id comparator on different ids:", areArraysEqual(leftUsers, [{ id: 9 }, { id: 2 }], compareUsersById));

// ---- OUTPUT ----
// Step 1 - original tags: [ 'news', 'sports', 'tech' ]
// Step 2 - equal contents: true
// Step 3 - different order: false
// Step 4 - different length: false
// Step 5 - both empty: true
// Step 6 - NaN handled by Object.is: true
// Step 7 - strict === would have failed: false
// Step 8 - undefined vs null kept distinct: false
// Step 9 - JSON shortcut got this wrong: true
// Step 10 - object arrays with default comparator: false
// Step 11 - object arrays with id comparator: true
// Step 12 - id comparator on different ids: false

// ---- UTTOR (short answer) ----
// Length check + every((value, position) => Object.is(value, rightList[position])) holo
// nirbhorjoggo shallow equality; nested/object element-er jonno nijer comparator dite hobe.
