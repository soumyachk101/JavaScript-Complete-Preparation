/* =============================================================
   07-Arrays / 02-add-and-remove / Q24
   ============================================================= */

// ---- QUESTION ----
// Remove EVERY occurrence of a value from an array. Show the classic forward-loop bug
// with splice(), then two correct fixes: a backward loop (mutating) and filter (copy).

// ---- EXPLANATION ----
// Splicing inside a forward loop shrinks the array while the index keeps increasing -> items get skipped.
// If there are adjacent duplicates, one of them gets skipped - the classic "skipped element" bug.
// Fix 1: loop BACKWARD (i = length - 1 down to 0), so already-shifted indexes have already been visited.
// Fix 2: build a new array with filter() - the cleanest option, and it keeps the original safe too.
// while + indexOf also works, but it re-scans repeatedly on a large array, so it's slower.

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

// ---- ANSWER ----
// Splicing while looping forward skips adjacent duplicates - the classic bug.
// Loop backward (if you need to mutate), or otherwise build a new array with filter().
