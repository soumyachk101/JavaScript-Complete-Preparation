/* =============================================================
   09-Objects / 03-object-static-methods / Q08
   ============================================================= */

// ---- QUESTION ----
// How do you convert an object into a list of records and back again?

// ---- BEKKHA (Bangla) ----
// UI-te prai dorkar hoy: object-ke array of {id, value} bananor, karon list render
// korte array lage. entries diye bhenge map diye record banao.
// Ulta dorkar hole reduce ba fromEntries diye abar object banao.
// Object lookup fast (O(1)), array order rakhe - jekhane ja dorkar.

// ---- CODE ----
const scoreByPlayer = { rahul: 45, meera: 78, karan: 62 };

const playerList = Object.entries(scoreByPlayer).map(([playerName, scoreValue]) => ({
  playerName,
  scoreValue,
}));
console.log("array of record =", playerList);

const backToObject = Object.fromEntries(
  playerList.map((record) => [record.playerName, record.scoreValue])
);
console.log("abar object =", backToObject);
console.log("data ek ache ->", JSON.stringify(backToObject) === JSON.stringify(scoreByPlayer));

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// entries+map diye array of record, fromEntries diye abar object.
