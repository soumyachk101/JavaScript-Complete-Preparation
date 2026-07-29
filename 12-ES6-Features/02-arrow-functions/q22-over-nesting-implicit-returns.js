/* =============================================================
   12-ES6-Features / 02-arrow-functions / Q22
   ============================================================= */

// ---- QUESTION ----
// When does the concise arrow style stop helping and start hurting readability?

// ---- EXPLANATION ----
// Implicit returns are great for one small idea per function. Stacked together -
// nested arrows, chained ternaries and inline object literals in one expression -
// they hide where each function begins and ends.
// The reader has to count arrows and parentheses instead of reading logic, and a
// misplaced parenthesis moves the bug far from where it is reported.
// The cure is not "never use arrows": name the intermediate steps, give the arrow
// a block body, or pull the inner arrow out into its own const.
// The trap: the dense version and the clear version behave identically, so tests
// pass either way and only the next reader pays the cost.

// ---- CODE ----
const employees = [
  { name: "Ana", department: "eng", salary: 90 },
  { name: "Ben", department: "sales", salary: 60 },
  { name: "Cara", department: "eng", salary: 120 },
];

const dense = (department) => (list) =>
  list.filter((employee) => employee.department === department).map((employee) => ({
    name: employee.name,
    band: employee.salary > 100 ? "senior" : employee.salary > 70 ? "mid" : "junior",
  }));

const bandFor = (salary) => {
  if (salary > 100) return "senior";
  if (salary > 70) return "mid";
  return "junior";
};

const inDepartment = (department) => (employee) => employee.department === department;
const toSummary = (employee) => ({ name: employee.name, band: bandFor(employee.salary) });

const readable = (department) => (list) => list.filter(inDepartment(department)).map(toSummary);

console.log("dense version   :", JSON.stringify(dense("eng")(employees)));
console.log("readable version:", JSON.stringify(readable("eng")(employees)));
console.log("same result?", JSON.stringify(dense("eng")(employees)) === JSON.stringify(readable("eng")(employees)));

// ---- OUTPUT ----
// dense version   : [{"name":"Ana","band":"mid"},{"name":"Cara","band":"senior"}]
// readable version: [{"name":"Ana","band":"mid"},{"name":"Cara","band":"senior"}]
// same result? true

// ---- ANSWER ----
// Once one expression hides several nested arrows or ternaries, split it into
// named helpers or a block body - identical behaviour, far cheaper to read.
