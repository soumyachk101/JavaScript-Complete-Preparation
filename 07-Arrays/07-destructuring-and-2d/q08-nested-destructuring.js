/* =============================================================
   07-Arrays / 07-destructuring-and-2d / Q08
   ============================================================= */

// ---- QUESTION ----
// Pull values out of an array that contains other arrays inside it, using a
// nested destructuring pattern instead of chained index lookups.

// ---- EXPLANATION ----
// A destructuring pattern can mirror the shape of the data: put another [ ] where
// the data has an inner array, and JS keeps unpacking one level deeper.
// This replaces long chains like data[1][0] with one readable line.
// Defaults and skips work at every level, exactly as they do at the top level.
// Trap: if an inner position is missing, destructuring INTO it throws, because
// you cannot unpack undefined - always give that position a default like = [].

// ---- CODE ----
const teamStandings = [
  ["Dhaka", 12],
  ["Sylhet", 9],
  ["Khulna", 7],
];

console.log("Step 1 - teamStandings:", teamStandings);

const [[topTeamName, topTeamPoints], [, secondTeamPoints]] = teamStandings;
console.log("Step 2 - topTeamName    :", topTeamName);
console.log("Step 2 - topTeamPoints  :", topTeamPoints);
console.log("Step 2 - secondTeamPoints:", secondTeamPoints);

// Three levels deep
const nestedShipment = ["box", ["bottle", ["cap", "seal"]]];
const [outerItem, [middleItem, [innerItem, innerExtra]]] = nestedShipment;
console.log("Step 3 - levels:", outerItem, middleItem, innerItem, innerExtra);

// Unpacking a missing inner array throws unless you default it
const incompleteStandings = [["Rajshahi", 5]];
try {
  const [, [missingTeamName]] = incompleteStandings;
  console.log("Step 4 - never reached:", missingTeamName);
} catch (err) {
  console.log("Step 4 - caught error:", err.message);
}

const [, [safeTeamName = "no second team"] = []] = incompleteStandings;
console.log("Step 5 - with a default:", safeTeamName);

// ---- OUTPUT ----
// Step 1 - teamStandings: [ [ 'Dhaka', 12 ], [ 'Sylhet', 9 ], [ 'Khulna', 7 ] ]
// Step 2 - topTeamName    : Dhaka
// Step 2 - topTeamPoints  : 12
// Step 2 - secondTeamPoints: 9
// Step 3 - levels: box bottle cap seal
// Step 4 - caught error: undefined is not iterable (cannot read property Symbol(Symbol.iterator))
// Step 5 - with a default: no second team

// ---- ANSWER ----
// A nested [ ] in the pattern unpacks a nested array in one readable line.
// Give a missing inner position a default like = [], or destructuring undefined throws.
