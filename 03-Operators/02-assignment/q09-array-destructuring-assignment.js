/* =============================================================
   03-Operators / 02-assignment / Q09
   ============================================================= */

// ---- QUESTION ----
// How does array destructuring assignment work?

// ---- EXPLANATION ----
// Putting a pattern on the LEFT of = pulls values out by position:
// "const [first, second] = list" reads index 0 and index 1.
// Extra names get undefined, and a default after = fills in only when the value
// is undefined (not when it is null).
// Holes are skipped with a bare comma, and a ...rest name collects everything
// left over into a new array.
// It works on any iterable, so strings, Sets and Map entries destructure too.

// ---- CODE ----
const rgbColour = [255, 128, 0];
const [redChannel, greenChannel, blueChannel] = rgbColour;
console.log("red:", redChannel, "| green:", greenChannel, "| blue:", blueChannel);

// Missing values and defaults.
const shortList = [1];
const [firstItem, secondItem, thirdItem = 99] = shortList;
console.log("first:", firstItem, "| second:", secondItem, "| third (default):", thirdItem);

// Defaults do not fire on null.
const [nullSlot = "default"] = [null];
console.log("null keeps null:", nullSlot);

// Skipping positions.
const csvRow = ["2024-01-01", "ignored", "42"];
const [rowDate, , rowAmount] = csvRow;
console.log("date:", rowDate, "| amount:", rowAmount);

// Rest collects the remainder.
const rankedPlayers = ["Ada", "Grace", "Alan", "Edsger"];
const [winnerName, ...remainingPlayers] = rankedPlayers;
console.log("winner:", winnerName, "| rest:", remainingPlayers);

// Any iterable works.
const [firstLetter, secondLetter] = "JS";
console.log("letters:", firstLetter, secondLetter);

// Destructuring without const, on existing variables, needs no extra syntax.
let leftValue = 0;
let rightValue = 0;
[leftValue, rightValue] = [10, 20];
console.log("left:", leftValue, "| right:", rightValue);

// ---- OUTPUT ----
// red: 255 | green: 128 | blue: 0
// first: 1 | second: undefined | third (default): 99
// null keeps null: null
// date: 2024-01-01 | amount: 42
// winner: Ada | rest: [ 'Grace', 'Alan', 'Edsger' ]
// letters: J S
// left: 10 | right: 20

// ---- ANSWER ----
// Array destructuring assigns by position, supports defaults for undefined,
// skipped slots and a ...rest tail.
