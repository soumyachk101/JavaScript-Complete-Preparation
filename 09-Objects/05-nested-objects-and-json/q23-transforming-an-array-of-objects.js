/* =============================================================
   09-Objects / 05-nested-objects-and-json / Q23
   ============================================================= */

// ---- QUESTION ----
// How do you reshape an array of nested objects into a flatter form?

// ---- EXPLANATION ----
// map walks the list and returns a NEW array, so you build the shape the UI
// needs without mutating the source data.
// Inside the callback you can flatten nested levels and compute derived fields
// in one step.
// Real-world use: turning an API payload into rows for a table.
// The common trap: returning the same nested object reference instead of a new
// one means edits to the "copy" still change the original.

// ---- CODE ----
const apiEmployees = [
  { id: 1, name: { first: "Soumya", last: "Chakraborty" }, salary: { base: 50000, bonus: 5000 } },
  { id: 2, name: { first: "Riya", last: "Sen" }, salary: { base: 62000, bonus: 3000 } },
];

const tableRows = apiEmployees.map((employee) => ({
  id: employee.id,
  fullName: employee.name.first + " " + employee.name.last,
  totalPay: employee.salary.base + employee.salary.bonus,
}));
console.log("flattened rows =", tableRows);

const namesOnly = apiEmployees.map((employee) => employee.name.first);
console.log("just first names =", namesOnly);

const sharedReference = apiEmployees.map((employee) => ({ id: employee.id, name: employee.name }));
sharedReference[0].name.first = "CHANGED";
console.log("original was mutated =", apiEmployees[0].name.first);
console.log("source array length is unchanged =", apiEmployees.length);

// ---- OUTPUT ----
// flattened rows = [
//   { id: 1, fullName: 'Soumya Chakraborty', totalPay: 55000 },
//   { id: 2, fullName: 'Riya Sen', totalPay: 65000 }
// ]
// just first names = [ 'Soumya', 'Riya' ]
// original was mutated = CHANGED
// source array length is unchanged = 2

// ---- ANSWER ----
// Use map to build a new array with the shape you want; copy nested objects
// rather than reusing their references if the result must be independent.
