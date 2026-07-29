/* =============================================================
   07-Arrays / 01-array-basics / Q14
   ============================================================= */

// ---- QUESTION ----
// Increase an array's length property and also assign to a far index, then show
// that both actions only create empty holes, not real undefined values.

// ---- EXPLANATION ----
// Increasing the length doesn't create new elements - it only creates empty holes.
// The same thing happens when you assign a value to a far-off index, like index 6,
// where the in-between indexes become holes and the length increases automatically.
// Trap: seeing <n empty items> in the console means those indexes don't actually exist.
// map/forEach skip these holes, but a regular for loop does not - you'll get two different results.

// ---- CODE ----
const scoreList = [10, 20];
scoreList.length = 4;
console.log("after length = 4 ->", scoreList, "| length ->", scoreList.length);

scoreList[6] = 99;
console.log("after index 6 set ->", scoreList, "| length ->", scoreList.length);
console.log("has index 3 ->", 3 in scoreList);
console.log("real keys ->", Object.keys(scoreList));

let forEachCount = 0;
scoreList.forEach(function countReal() {
  forEachCount = forEachCount + 1;
});
console.log("forEach visited ->", forEachCount, "out of length", scoreList.length);

// ---- OUTPUT ----
// after length = 4 -> [ 10, 20, <2 empty items> ] | length -> 4
// after index 6 set -> [ 10, 20, <4 empty items>, 99 ] | length -> 7
// has index 3 -> false
// real keys -> [ '0', '1', '6' ]
// forEach visited -> 3 out of length 7

// ---- ANSWER ----
// Increasing the length or writing to a far index only creates holes.
// forEach skips holes, so the visited count is less than the length.
