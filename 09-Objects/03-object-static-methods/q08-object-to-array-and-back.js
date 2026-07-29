/* =============================================================
   09-Objects / 03-object-static-methods / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you convert an object into a list of records and back again?

// ---- EXPLANATION ----
// This is often needed in the UI: turning an object into an array of
// {id, value}, since rendering a list needs an array. Break it apart with
// entries, then build records with map.
// If you need to go back, use reduce or fromEntries to rebuild the object.
// An object gives fast lookups (O(1)), an array preserves order — use whichever fits.

// ---- CODE ----
const scoreByPlayer = { rahul: 45, meera: 78, karan: 62 };

const playerList = Object.entries(scoreByPlayer).map(([playerName, scoreValue]) => ({
  playerName,
  scoreValue,
}));
console.log("array of records =", playerList);

const backToObject = Object.fromEntries(
  playerList.map((record) => [record.playerName, record.scoreValue])
);
console.log("back to an object =", backToObject);
console.log("data matches ->", JSON.stringify(backToObject) === JSON.stringify(scoreByPlayer));

// ---- OUTPUT ----
// array of records = [
//   { playerName: 'rahul', scoreValue: 45 },
//   { playerName: 'meera', scoreValue: 78 },
//   { playerName: 'karan', scoreValue: 62 }
// ]
// back to an object = { rahul: 45, meera: 78, karan: 62 }
// data matches -> true

// ---- ANSWER ----
// entries+map gives an array of records, fromEntries turns it back into an object.
