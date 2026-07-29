/* =============================================================
   07-Arrays / 02-add-and-remove / Q10
   ============================================================= */

// ---- QUESTION ----
// Insert two new songs into the middle of a playlist without deleting anything,
// using splice() with a deleteCount of 0.

// ---- BEKKHA (Bangla) ----
// splice(startIndex, 0, item1, item2) - deleteCount 0 dile kichu-i muche na, sudhu dhoke.
// Notun item gulo startIndex-er thik AGE boshe, mane oi index-e giye boshe.
// deleteCount 0 dite bhule gele purano item muche jabe - eta sob cheye common bhul.
// Return value tokhon khali array [] hobe, karon kono item remove hoy ni.
// Ei technique diye array-er jekono jaygay item dhokano jay, sudhu suru ba sesh-e na.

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

// ---- UTTOR (short answer) ----
// deleteCount 0 dile splice() sudhu insert kore, kichu-i mochhe na.
// Notun item gulo start index theke boshe ar baki sob dan dike sore jay.
