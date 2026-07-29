/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q21
   ============================================================= */

// ---- QUESTION ----
// How does join() turn an array into a string, what separator does it use by
// default, and what happens to null, undefined and empty slots?

// ---- EXPLANATION ----
// join(separator) glues the elements together into one string. Leave the argument
// out and you get a comma; pass "" and you get them stuck together with nothing.
// Every element is converted with String(), except null, undefined and holes, which
// all become an empty string - so you see the separators but no value between them.
// join() never mutates, it just returns a new string, and it pairs naturally with
// sort(): sort first, then join for display.
// Trap: nested arrays are joined recursively with commas, so [1,[2,3]].join("-")
// gives "1-2,3", not "1-2-3".

// ---- CODE ----
const tags = ["node", "arrays", "sort"];

console.log("Step 1 - join with no argument ->", tags.join());
console.log("Step 2 - join with ' | ' ->", tags.join(" | "));
console.log("Step 3 - join with empty string ->", tags.join(""));
console.log("Step 4 - original array untouched ->", tags);

const patchyList = ["start", null, undefined, "end"];
console.log("Step 5 - null and undefined vanish ->", patchyList.join("-"));
console.log("Step 6 - length is still ->", patchyList.length);

const sparseList = ["a", , "c"];
console.log("Step 7 - an empty slot behaves the same ->", sparseList.join("-"));

const nestedList = [1, [2, 3], 4];
console.log("Step 8 - nested arrays join recursively ->", nestedList.join("-"));

const leaderboard = [42, 7, 91, 15];
const displayLine = leaderboard
  .toSorted(function (firstScore, secondScore) {
    return secondScore - firstScore;
  })
  .join(" > ");
console.log("Step 9 - sort then join for display ->", displayLine);
console.log("Step 10 - joining an empty array ->", "[" + [].join("-") + "]");

// ---- OUTPUT ----
// Step 1 - join with no argument -> node,arrays,sort
// Step 2 - join with ' | ' -> node | arrays | sort
// Step 3 - join with empty string -> nodearrayssort
// Step 4 - original array untouched -> [ 'node', 'arrays', 'sort' ]
// Step 5 - null and undefined vanish -> start---end
// Step 6 - length is still -> 4
// Step 7 - an empty slot behaves the same -> a--c
// Step 8 - nested arrays join recursively -> 1-2,3-4
// Step 9 - sort then join for display -> 91 > 42 > 15 > 7
// Step 10 - joining an empty array -> []

// ---- ANSWER ----
// join(separator) returns a string of the elements glued by the separator (comma by
// default); null, undefined and holes contribute an empty string, not the word.
