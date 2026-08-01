/* =============================================================
   12-ES6-Features / 04-destructuring / Q08
   ============================================================= */

// ---- QUESTION ----
// How does object destructuring differ from array destructuring, and what does
// it replace?

// ---- EXPLANATION ----
// Object destructuring matches by property name instead of by position, so the
// order you write the names in does not matter at all.
// It replaces a run of const value = source.value lines, which repeated the
// object name once per property.
// The name in the pattern is used twice by default: once to look up the property
// and once as the new binding name.
// The trap is thinking order matters, or thinking a missing property is an
// error - an unknown name simply binds undefined.

// ---- CODE ----
const employeeRecord = {
  employeeName: "Priya",
  department: "Design",
  yearsOfService: 4,
};

// old way - dot access
const oldEmployeeName = employeeRecord.employeeName;
const oldDepartment = employeeRecord.department;
console.log("old way:", oldEmployeeName, oldDepartment);

// new way - object destructuring
const { employeeName, department, yearsOfService } = employeeRecord;
console.log("new way:", employeeName, department, yearsOfService);

// order in the pattern is irrelevant
const { yearsOfService: sameYears, employeeName: sameName } = employeeRecord;
console.log("order does not matter:", sameName, sameYears);

// pick only what you need
const { department: onlyDepartment } = employeeRecord;
console.log("only one property:", onlyDepartment);

// destructuring reads, it does not copy the object
console.log("source still complete:", Object.keys(employeeRecord).join(","));

// ---- OUTPUT ----
// old way: Priya Design
// new way: Priya Design 4
// order does not matter: Priya 4
// only one property: Design
// source still complete: employeeName,department,yearsOfService

// ---- ANSWER ----
// Object destructuring pulls properties out by name rather than position, so the
// pattern order is free and you can take just the properties you need.
