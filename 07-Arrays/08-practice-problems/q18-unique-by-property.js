/* =============================================================
   07-Arrays / 08-practice-problems / Q18
   ============================================================= */

// ---- QUESTION ----
// Deduplicate an array of objects by their `id` field, keeping the first object
// seen for each id. Why does [...new Set(objectList)] not work here?

// ---- EXPLANATION ----
// A Set compares by reference for objects, not by contents. Two separate objects
// with the same id are two different references, so a Set treats them as distinct
// and removes nothing. That is why the usual one-liner fails on object arrays.
// The fix is to dedupe on a scalar key instead: keep a Set of ids already seen,
// and let an element through only the first time its id shows up.
// A Map keyed by id does the same in one pass and reads even better - though note
// map.set overwrites, so a plain Map loop keeps the LAST duplicate unless you
// check has() first. Decide which one you want, first-wins or last-wins.
// Edge case: an id of 0 or "" is a valid key here, since Set.has works on the
// value itself and never on its truthiness.

// ---- CODE ----
const userList = [
  { id: 1, name: "Riya" },
  { id: 2, name: "Arjun" },
  { id: 1, name: "Riya duplicate" },
  { id: 3, name: "Meera" },
  { id: 2, name: "Arjun duplicate" }
];

// Why the naive attempt does nothing:
console.log("Step 1 - input length ->", userList.length);
console.log("Step 2 - [...new Set(userList)] length ->", [...new Set(userList)].length);
console.log("Step 3 - two objects with the same id are not equal ->", { id: 1 } === { id: 1 });

function uniqueByKey(itemList, keyName) {
  const seenKeys = new Set();
  return itemList.filter(function (currentItem) {
    const currentKey = currentItem[keyName];
    if (seenKeys.has(currentKey)) {
      return false;
    }
    seenKeys.add(currentKey);
    return true;
  });
}

const firstWins = uniqueByKey(userList, "id");
console.log("Step 4 - unique by id, first wins ->", JSON.stringify(firstWins));

// Last-wins, using a Map keyed by id:
const lastWins = [...new Map(userList.map(function (currentUser) {
  return [currentUser.id, currentUser];
})).values()];
console.log("Step 5 - unique by id, last wins ->", JSON.stringify(lastWins));

// A falsy id must still be kept:
const withZeroId = [{ id: 0, name: "zero" }, { id: 0, name: "zero again" }, { id: 5, name: "five" }];
console.log("Step 6 - id 0 handled correctly ->", JSON.stringify(uniqueByKey(withZeroId, "id")));

// The same helper works on any key, not just id:
const productList = [
  { sku: "A1", name: "pen" },
  { sku: "B2", name: "book" },
  { sku: "A1", name: "pen refill" }
];
console.log("Step 7 - unique by sku ->", JSON.stringify(uniqueByKey(productList, "sku")));

console.log("Step 8 - empty input ->", JSON.stringify(uniqueByKey([], "id")));

// ---- OUTPUT ----
// Step 1 - input length -> 5
// Step 2 - [...new Set(userList)] length -> 5
// Step 3 - two objects with the same id are not equal -> false
// Step 4 - unique by id, first wins -> [{"id":1,"name":"Riya"},{"id":2,"name":"Arjun"},{"id":3,"name":"Meera"}]
// Step 5 - unique by id, last wins -> [{"id":1,"name":"Riya duplicate"},{"id":2,"name":"Arjun duplicate"},{"id":3,"name":"Meera"}]
// Step 6 - id 0 handled correctly -> [{"id":0,"name":"zero"},{"id":5,"name":"five"}]
// Step 7 - unique by sku -> [{"sku":"A1","name":"pen"},{"sku":"B2","name":"book"}]
// Step 8 - empty input -> []

// ---- ANSWER ----
// A Set of objects compares references, so dedupe on the id instead: filter with
// a Set of seen ids for first-wins, or build a Map keyed by id for last-wins.
