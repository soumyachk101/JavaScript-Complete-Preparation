/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q13
   ============================================================= */

// ---- QUESTION ----
// Copy an array of objects with spread, change a nested object in the copy,
// and check whether the original survived.

// ---- EXPLANATION ----
// Spread copies each element by VALUE, but an object element's value is a reference.
// So the new array is genuinely new, while the objects inside are the very same objects.
// Editing a top-level slot (push, replacing an element) is safe.
// Editing a property inside an element is NOT safe - both arrays see the change.
// Trap: this is the classic "I made a copy but the original changed" bug, and it
// hides for a long time because the top-level checks all look correct.

// ---- CODE ----
const originalPlayers = [
  { playerName: "Imran", playerScore: 10 },
  { playerName: "Joya", playerScore: 20 },
];

const copiedPlayers = [...originalPlayers];

console.log("Step 1 - same array reference?", copiedPlayers === originalPlayers);
console.log("Step 1 - same first element?", copiedPlayers[0] === originalPlayers[0]);

// Top-level change is safe
copiedPlayers.push({ playerName: "Kabir", playerScore: 5 });
console.log("Step 2 - copy length:", copiedPlayers.length, "original length:", originalPlayers.length);

// Nested change leaks into the original
copiedPlayers[0].playerScore = 999;
console.log("Step 3 - copy first score    :", copiedPlayers[0].playerScore);
console.log("Step 3 - original first score:", originalPlayers[0].playerScore);

// Replacing the whole element instead of editing it is safe
copiedPlayers[1] = { playerName: "Joya", playerScore: 77 };
console.log("Step 4 - copy second score    :", copiedPlayers[1].playerScore);
console.log("Step 4 - original second score:", originalPlayers[1].playerScore);

// A one-level-deeper copy keeps the elements separate
const deeperCopy = originalPlayers.map(function (currentPlayer) {
  return { ...currentPlayer };
});
deeperCopy[0].playerScore = -1;
console.log("Step 5 - deeperCopy first score:", deeperCopy[0].playerScore);
console.log("Step 5 - original first score  :", originalPlayers[0].playerScore);

// ---- OUTPUT ----
// Step 1 - same array reference? false
// Step 1 - same first element? true
// Step 2 - copy length: 3 original length: 2
// Step 3 - copy first score    : 999
// Step 3 - original first score: 999
// Step 4 - copy second score    : 77
// Step 4 - original second score: 20
// Step 5 - deeperCopy first score: -1
// Step 5 - original first score  : 999

// ---- ANSWER ----
// Spread copies only one level: the array is new but the objects inside are shared.
// Copy each element too (map with { ...item }) when you need them independent.
