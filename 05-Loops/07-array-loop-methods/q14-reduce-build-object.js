/* =============================================================
   05-Loops / 07-array-loop-methods / Q14
   ============================================================= */

// ---- QUESTION ----
// How do you group an array of objects into a lookup object using reduce?

// ---- BEKKHA (Bangla) ----
// reduce-er accumulator shudhu number na — object o hote pare. Initial
// value {} dile protita step-e accumulator-e key boshate paro. Trap:
// accumulator-ke MUTATE kore return korte hobe; spread {...acc} likhle
// protita step-e notun object copy hoy, choto array-te thik ache kintu
// boro array-te O(n^2) hoye slow hoye jay.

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

// ---- UTTOR (short answer) ----
// reduce-e {} initial diye grouping hoy; accumulator mutate koro, spread na.
