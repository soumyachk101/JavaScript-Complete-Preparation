/* =============================================================
   09-Objects / 08-practice-problems / Q06
   ============================================================= */

// ---- QUESTION ----
// Write a function that groups an array of objects by one of their properties.

// ---- EXPLANATION ----
// Grouping builds an object where each distinct value becomes a key holding an
// array of the matching items.
// The trap is forgetting to create the empty array first — pushing into
// undefined throws a TypeError, so initialise the bucket before pushing.
// This is the standard shape behind "orders by status" or "students by class".

// ---- CODE ----
function groupBy(itemList, keyName) {
  const groupedResult = {};
  for (const currentItem of itemList) {
    const groupKey = currentItem[keyName];
    if (!groupedResult[groupKey]) groupedResult[groupKey] = [];
    groupedResult[groupKey].push(currentItem);
  }
  return groupedResult;
}

const studentList = [
  { studentName: "Soumya", department: "CSE" },
  { studentName: "Rahul", department: "ECE" },
  { studentName: "Priya", department: "CSE" },
];

const groupedByDepartment = groupBy(studentList, "department");

console.log("group keys =", Object.keys(groupedByDepartment));
console.log("CSE count =", groupedByDepartment.CSE.length);
console.log("CSE names =", groupedByDepartment.CSE.map((student) => student.studentName));
console.log("full grouping =", JSON.stringify(groupedByDepartment));

// ---- OUTPUT ----
// group keys = [ 'CSE', 'ECE' ]
// CSE count = 2
// CSE names = [ 'Soumya', 'Priya' ]
// full grouping = {"CSE":[{"studentName":"Soumya","department":"CSE"},{"studentName":"Priya","department":"CSE"}],"ECE":[{"studentName":"Rahul","department":"ECE"}]}

// ---- ANSWER ----
// Loop the array, read the group key from each item, create the bucket array if missing, then push.
