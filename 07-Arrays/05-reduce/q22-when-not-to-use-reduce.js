/* =============================================================
   07-Arrays / 05-reduce / Q22
   ============================================================= */

// ---- QUESTION ----
// When should you NOT use reduce(), and what reads better instead?

// ---- EXPLANATION ----
// reduce() is powerful but can be hard to read - don't write in reduce() what filter/map/some already do.
// If you can't understand "what's happening here" at a glance, that code becomes a maintenance risk.
// Filter, map, includes, some, every - their names already tell you what they do.
// Keep reduce() for when you truly need to fold everything into a single value (sum, group, lookup).

// ---- CODE ----
const markList = [35, 78, 92, 40, 66];

const passedWithReduce = markList.reduce(function (collected, currentMark) {
  if (currentMark >= 50) {
    collected.push(currentMark);
  }
  return collected;
}, []);
const passedWithFilter = markList.filter(function (currentMark) {
  return currentMark >= 50;
});

const hasTopperWithReduce = markList.reduce(function (found, currentMark) {
  return found || currentMark > 90;
}, false);
const hasTopperWithSome = markList.some(function (currentMark) {
  return currentMark > 90;
});

console.log("filtering with reduce ->", passedWithReduce);
console.log("using filter ->", passedWithFilter);
console.log("some-check with reduce ->", hasTopperWithReduce);
console.log("using some ->", hasTopperWithSome);

// ---- OUTPUT ----
// filtering with reduce -> [ 78, 92, 66 ]
// using filter -> [ 78, 92, 66 ]
// some-check with reduce -> true
// using some -> true

// ---- ANSWER ----
// filter/map/some already do the job - don't rewrite them in reduce(); reduce is only for folding.
