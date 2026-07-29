/* =============================================================
   05-Loops / 07-array-loop-methods / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you group an array of objects into a lookup object using reduce?

// ---- EXPLANATION ----
// reduce's accumulator doesn't have to be a number — it can be an object
// too. Giving {} as the initial value lets you set keys on the accumulator
// at each step. Trap: you must MUTATE the accumulator and return it;
// writing spread {...acc} would copy a new object at every step, which is
// fine for small arrays but becomes O(n^2) and slow for large ones.

// ---- CODE ----
const employeeList = [
  { employeeName: "Rina", department: "dev" },
  { employeeName: "Arif", department: "sales" },
  { employeeName: "Sumi", department: "dev" },
];

const employeeByDepartment = employeeList.reduce((groupedResult, currentEmployee) => {
  const departmentKey = currentEmployee.department;
  if (!groupedResult[departmentKey]) {
    groupedResult[departmentKey] = [];
  }
  groupedResult[departmentKey].push(currentEmployee.employeeName);
  return groupedResult;
}, {});

console.log("Grouped:", employeeByDepartment);
console.log("dev team:", employeeByDepartment.dev);

// ---- OUTPUT ----
// Grouped: { dev: [ 'Rina', 'Sumi' ], sales: [ 'Arif' ] }
// dev team: [ 'Rina', 'Sumi' ]

// ---- ANSWER ----
// Grouping works with {} as the initial value in reduce; mutate the accumulator, don't spread.
