/* =============================================================
   07-Arrays / 08-practice-problems / Q12
   ============================================================= */

// ---- QUESTION ----
// Given an array of student objects, group them by their `grade` property so the
// result is an object whose keys are grades and whose values are arrays of
// students. Write it with reduce, then compare it to Object.groupBy.

// ---- EXPLANATION ----
// reduce carries an accumulator object across the whole array. For each item, read
// its key, and if that key has no bucket yet, create an empty array for it, then
// push the item in.
// The line that everyone forgets is the bucket creation. Without
// `accumulated[key] = accumulated[key] || []`, the first push on a new key throws
// "Cannot read properties of undefined".
// Note object keys are always strings, so a numeric grade becomes "1".
// Node 22 ships Object.groupBy, which does exactly this and returns an object with
// a null prototype - so it has no inherited keys like "constructor" to collide with.

// ---- CODE ----
const studentList = [
  { name: "Riya", grade: "A" },
  { name: "Arjun", grade: "B" },
  { name: "Meera", grade: "A" },
  { name: "Kabir", grade: "C" },
  { name: "Zoya", grade: "B" }
];

function groupByKey(itemList, keyName) {
  return itemList.reduce(function (accumulated, currentItem) {
    const bucketKey = currentItem[keyName];
    if (!accumulated[bucketKey]) {
      accumulated[bucketKey] = [];
    }
    accumulated[bucketKey].push(currentItem);
    return accumulated;
  }, {});
}

const groupedByGrade = groupByKey(studentList, "grade");
console.log("Step 1 - keys found ->", Object.keys(groupedByGrade));
console.log("Step 2 - grouped by grade ->", JSON.stringify(groupedByGrade, null, 2));

// Counting per group is the same shape with a number instead of an array:
const countPerGrade = studentList.reduce(function (accumulated, currentStudent) {
  accumulated[currentStudent.grade] = (accumulated[currentStudent.grade] || 0) + 1;
  return accumulated;
}, {});
console.log("Step 3 - count per grade ->", countPerGrade);

// The built-in, available from Node 21 onward:
const builtInGrouping = Object.groupBy(studentList, function (currentStudent) {
  return currentStudent.grade;
});
console.log("Step 4 - Object.groupBy names per grade ->", JSON.stringify(
  Object.fromEntries(Object.entries(builtInGrouping).map(function (entry) {
    return [entry[0], entry[1].map(function (student) { return student.name; })];
  }))
));

// Object.groupBy can group by anything you compute, not only an existing property:
const orderList = [
  { item: "pen", price: 20 },
  { item: "laptop", price: 55000 },
  { item: "notebook", price: 80 },
  { item: "monitor", price: 12000 }
];
const byPriceBand = Object.groupBy(orderList, function (currentOrder) {
  return currentOrder.price >= 1000 ? "expensive" : "cheap";
});
console.log("Step 5 - grouped by a computed band ->", JSON.stringify(byPriceBand));

console.log("Step 6 - empty input ->", JSON.stringify(groupByKey([], "grade")));

// ---- OUTPUT ----
// Step 1 - keys found -> [ 'A', 'B', 'C' ]
// Step 2 - grouped by grade -> {
//   "A": [
//     {
//       "name": "Riya",
//       "grade": "A"
//     },
//     {
//       "name": "Meera",
//       "grade": "A"
//     }
//   ],
//   "B": [
//     {
//       "name": "Arjun",
//       "grade": "B"
//     },
//     {
//       "name": "Zoya",
//       "grade": "B"
//     }
//   ],
//   "C": [
//     {
//       "name": "Kabir",
//       "grade": "C"
//     }
//   ]
// }
// Step 3 - count per grade -> { A: 2, B: 2, C: 1 }
// Step 4 - Object.groupBy names per grade -> {"A":["Riya","Meera"],"B":["Arjun","Zoya"],"C":["Kabir"]}
// Step 5 - grouped by a computed band -> {"cheap":[{"item":"pen","price":20},{"item":"notebook","price":80}],"expensive":[{"item":"laptop","price":55000},{"item":"monitor","price":12000}]}
// Step 6 - empty input -> {}

// ---- ANSWER ----
// With reduce, create the bucket if it is missing then push; or use
// Object.groupBy(list, item => item.key), which does the same in one call.
