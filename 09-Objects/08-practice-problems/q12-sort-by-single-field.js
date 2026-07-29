/* =============================================================
   09-Objects / 08-practice-problems / Q12
   ============================================================= */

// ---- QUESTION ----
// Write a function that sorts an array of objects by one numeric field and one text field.

// ---- EXPLANATION ----
// sort() needs a comparator returning a negative number, zero, or a positive
// number; subtracting numbers works, and localeCompare works for strings.
// The big trap is that sort() mutates the original array — use toSorted() or
// copy with a spread first if you still need the original order.
// Without a comparator, sort() compares items as strings, so 10 lands before 9.

// ---- CODE ----
const employeeList = [
  { employeeName: "Soumya", salary: 90 },
  { employeeName: "Rahul", salary: 120 },
  { employeeName: "Priya", salary: 75 },
];

const bySalaryAscending = [...employeeList].sort((firstItem, secondItem) => firstItem.salary - secondItem.salary);
const byNameAscending = [...employeeList].sort((firstItem, secondItem) =>
  firstItem.employeeName.localeCompare(secondItem.employeeName)
);

console.log("by salary =", bySalaryAscending.map((employee) => employee.employeeName));
console.log("by name =", byNameAscending.map((employee) => employee.employeeName));
console.log("original order kept =", employeeList.map((employee) => employee.employeeName));
console.log("default string sort of numbers =", [10, 9, 100, 1].sort());

// ---- OUTPUT ----
// by salary = [ 'Priya', 'Soumya', 'Rahul' ]
// by name = [ 'Priya', 'Rahul', 'Soumya' ]
// original order kept = [ 'Soumya', 'Rahul', 'Priya' ]
// default string sort of numbers = [ 1, 10, 100, 9 ]

// ---- ANSWER ----
// Sort a copy with a comparator: subtraction for numbers, localeCompare for strings.
