/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q08
   ============================================================= */

// ---- QUESTION ----
// When two elements compare as equal, does sort() keep them in their original
// relative order? Prove it with objects whose sort key ties.

// ---- EXPLANATION ----
// A sort is called "stable" when elements your comparator calls equal (return 0)
// come out in the same relative order they went in.
// Since ES2019 every JavaScript engine, including V8 in Node, must be stable.
// This is what makes multi-pass sorting work: sort by the minor key first,
// then by the major key, and the minor order survives inside each group.
// Trap: stability is only guaranteed when the comparator really returns 0 for
// ties - a comparator that returns a random or inconsistent value destroys it.

// ---- CODE ----
const players = [
  { name: "Riya", score: 90 },
  { name: "Arun", score: 75 },
  { name: "Meera", score: 90 },
  { name: "Kabir", score: 75 },
  { name: "Sana", score: 90 },
];

console.log("Step 1 - original entry order ->", players.map(function (player) {
  return player.name;
}));

const byScoreDescending = [...players].sort(function (firstPlayer, secondPlayer) {
  return secondPlayer.score - firstPlayer.score;
});

console.log("Step 2 - sorted by score, high to low ->", byScoreDescending.map(function (player) {
  return player.name + ":" + player.score;
}));

const tiedAt90 = byScoreDescending.filter(function (player) {
  return player.score === 90;
});
console.log("Step 3 - the three players tied at 90 ->", tiedAt90.map(function (player) {
  return player.name;
}));
console.log("Step 4 - same order as they were entered? ->", tiedAt90.map(function (player) {
  return player.name;
}).join(",") === "Riya,Meera,Sana");

const alwaysEqual = [...players].sort(function () {
  return 0;
});
console.log("Step 5 - comparator that always returns 0 ->", alwaysEqual.map(function (player) {
  return player.name;
}));

// ---- OUTPUT ----
// Step 1 - original entry order -> [ 'Riya', 'Arun', 'Meera', 'Kabir', 'Sana' ]
// Step 2 - sorted by score, high to low -> [ 'Riya:90', 'Meera:90', 'Sana:90', 'Arun:75', 'Kabir:75' ]
// Step 3 - the three players tied at 90 -> [ 'Riya', 'Meera', 'Sana' ]
// Step 4 - same order as they were entered? -> true
// Step 5 - comparator that always returns 0 -> [ 'Riya', 'Arun', 'Meera', 'Kabir', 'Sana' ]

// ---- ANSWER ----
// sort() is stable in modern JavaScript, so elements that tie keep their original
// relative order - a comparator returning 0 for everything changes nothing at all.
