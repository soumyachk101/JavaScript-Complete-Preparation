/* =============================================================
   07-Arrays / 02-add-and-remove / Q24
   ============================================================= */

// ---- QUESTION ----
// Remove EVERY occurrence of a value from an array. Show the classic forward-loop bug
// with splice(), then two correct fixes: a backward loop (mutating) and filter (copy).

// ---- BEKKHA (Bangla) ----
// Forward loop-e splice() korle array chhoto hoye jay kintu index bere jay -> item skip hoy.
// Pashapashi duplicate thakle ekta bade jay - classic "skipped element" bug.
// Fix 1: PICHON theke loop koren (i = length - 1 theke 0), tokhon shift hoya index gulo age-i dekha hoye geche.
// Fix 2: filter() diye notun array banan - shob cheye porishkar, original-o safe thake.
// while + indexOf-o kaj kore, kintu boro array-e barbar scan kore, tai slow.

// ---- CODE ----
const buggyList = ["keep", "junk", "junk", "keep", "junk"];
for (let position = 0; position < buggyList.length; position++) {
  if (buggyList[position] === "junk") {
    buggyList.splice(position, 1);
  }
}
console.log("Forward loop BUG result ->", buggyList);

const backwardList = ["keep", "junk", "junk", "keep", "junk"];
for (let position = backwardList.length - 1; position >= 0; position--) {
  if (backwardList[position] === "junk") {
    backwardList.splice(position, 1);
  }
}
console.log("Backward loop (mutating) ->", backwardList);

const sourceList = ["keep", "junk", "junk", "keep", "junk"];
const filteredList = sourceList.filter((currentItem) => currentItem !== "junk");
console.log("filter() copy ->", filteredList);
console.log("sourceList untouched ->", sourceList);

const whileList = ["keep", "junk", "junk", "keep", "junk"];
let foundIndex = whileList.indexOf("junk");
while (foundIndex !== -1) {
  whileList.splice(foundIndex, 1);
  foundIndex = whileList.indexOf("junk");
}
console.log("while + indexOf ->", whileList);

// ---- OUTPUT ----
// Forward loop BUG result -> [ 'keep', 'junk', 'keep' ]
// Backward loop (mutating) -> [ 'keep', 'keep' ]
// filter() copy -> [ 'keep', 'keep' ]
// sourceList untouched -> [ 'keep', 'junk', 'junk', 'keep', 'junk' ]
// while + indexOf -> [ 'keep', 'keep' ]

// ---- UTTOR (short answer) ----
// Forward loop-e splice korle pashapashi duplicate skip hoy - classic bug.
// Pichon theke loop korun (mutate lagle) na hole filter() diye notun array banan.
