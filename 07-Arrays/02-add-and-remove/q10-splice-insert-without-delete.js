/* =============================================================
   07-Arrays / 02-add-and-remove / Q10
   ============================================================= */

// ---- QUESTION ----
// Insert two new songs into the middle of a playlist without deleting anything,
// using splice() with a deleteCount of 0.

// ---- EXPLANATION ----
// splice(startIndex, 0, item1, item2) - passing a deleteCount of 0 means nothing gets removed, items are just inserted.
// The new items get placed right BEFORE startIndex, i.e. they land at that index.
// Forgetting to pass 0 for deleteCount will delete existing items - this is the most common mistake.
// The return value will then be an empty array [], since no items were removed.
// This technique lets you insert items anywhere in the array, not just at the start or end.

// ---- CODE ----
const playList = ["song-alpha", "song-beta", "song-gamma"];
console.log("Before insert playList ->", playList);

const removedSongs = playList.splice(1, 0, "song-new-one", "song-new-two");

console.log("splice() returned ->", removedSongs);
console.log("After insert playList ->", playList);
console.log("Item at index 1 ->", playList[1]);
console.log("Old song-beta moved to index ->", playList.indexOf("song-beta"));

// ---- OUTPUT ----
// Before insert playList -> [ 'song-alpha', 'song-beta', 'song-gamma' ]
// splice() returned -> []
// After insert playList -> [
//   'song-alpha',
//   'song-new-one',
//   'song-new-two',
//   'song-beta',
//   'song-gamma'
// ]
// Item at index 1 -> song-new-one
// Old song-beta moved to index -> 3

// ---- ANSWER ----
// A deleteCount of 0 makes splice() only insert, nothing gets removed.
// The new items are placed starting at the start index, and everything else shifts to the right.
