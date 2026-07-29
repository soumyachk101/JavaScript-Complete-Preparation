/* =============================================================
   05-Loops / 05-for-of-for-in / Q21
   ============================================================= */

// ---- QUESTION ----
// for...of, forEach and for...in - which one should you pick and when?

// ---- EXPLANATION ----
// for...of walks the values of any iterable and supports break, continue and
// await, which makes it the default choice for arrays, strings, Map and Set.
// forEach walks array elements through a callback, so break is impossible and
// the callback cannot be awaited usefully, but it chains well with map/filter.
// for...in walks enumerable string keys, including inherited ones, so it
// belongs on plain objects only - never on arrays.
// The code below prints the comparison as a table using padEnd.

// ---- CODE ----
const comparisonRows = [
  ["feature", "for...of", "forEach", "for...in"],
  ["walks", "values", "elements", "keys"],
  ["works on", "iterables", "arrays only", "objects"],
  ["break works", "yes", "no", "yes"],
  ["index handy", "via entries()", "second arg", "key is index"],
  ["async await", "yes", "no", "yes"]
];

for (const tableRow of comparisonRows) {
  const [featureName, forOfCell, forEachCell, forInCell] = tableRow;
  console.log(
    featureName.padEnd(13) +
      forOfCell.padEnd(15) +
      forEachCell.padEnd(13) +
      forInCell
  );
}

const scoreList = [10, 20, 30];
for (const scoreValue of scoreList) {
  if (scoreValue === 20) {
    console.log("for...of stopped at", scoreValue);
    break;
  }
}
scoreList.forEach((scoreValue, scoreIndex) => {
  console.log("forEach saw index", scoreIndex, "value", scoreValue);
});

// ---- OUTPUT ----
// feature      for...of       forEach      for...in
// walks        values         elements     keys
// works on     iterables      arrays only  objects
// break works  yes            no           yes
// index handy  via entries()  second arg   key is index
// async await  yes            no           yes
// for...of stopped at 20
// forEach saw index 0 value 10
// forEach saw index 1 value 20
// forEach saw index 2 value 30

// ---- ANSWER ----
// Use for...of for values of any iterable, forEach for short side-effect
// callbacks on arrays, and for...in only for the keys of a plain object.
