/* =============================================================
   03-Operators / 03-comparison / Q18
   ============================================================= */

// ---- QUESTION ----
// Why can you use < and > on Date objects but not === ?

// ---- EXPLANATION ----
// Relational operators convert their operands to primitives with a numeric hint,
// and a Date converts to its millisecond timestamp - so < > <= >= work perfectly.
// === compares object identity instead, so two Dates for the same instant are
// never ===.
// == is no help either: it converts both sides with a string hint, and two Date
// objects are still compared by reference.
// Compare timestamps explicitly with getTime() or the unary + operator.

// ---- CODE ----
const launchDate = new Date("2024-01-01T00:00:00Z");
const sameLaunchDate = new Date("2024-01-01T00:00:00Z");
const deadlineDate = new Date("2024-06-01T00:00:00Z");

console.log("launch < deadline   :", launchDate < deadlineDate);
console.log("launch > deadline   :", launchDate > deadlineDate);
console.log("launch === same     :", launchDate === sameLaunchDate);
console.log("launch == same      :", launchDate == sameLaunchDate);

// Correct equality: compare the numeric timestamps.
console.log("getTime() compare   :", launchDate.getTime() === sameLaunchDate.getTime());
console.log("unary + compare     :", +launchDate === +sameLaunchDate);
console.log("Number(launchDate)  :", Number(launchDate));

// <= and >= work on equal instants because they compare numbers.
console.log("launch <= same      :", launchDate <= sameLaunchDate);
console.log("launch >= same      :", launchDate >= sameLaunchDate);

// Sorting dates needs a numeric comparator, like any other sort.
const releaseDates = [deadlineDate, launchDate, new Date("2024-03-15T00:00:00Z")];
const sortedDates = [...releaseDates].sort((left, right) => left - right);
console.log("sorted:", sortedDates.map((currentDate) => currentDate.toISOString().slice(0, 10)));

// Difference in days.
const millisecondsPerDay = 24 * 60 * 60 * 1000;
console.log("days between        :", (deadlineDate - launchDate) / millisecondsPerDay);

// ---- OUTPUT ----
// launch < deadline   : true
// launch > deadline   : false
// launch === same     : false
// launch == same      : false
// getTime() compare   : true
// unary + compare     : true
// Number(launchDate)  : 1704067200000
// launch <= same      : true
// launch >= same      : true
// sorted: [ '2024-01-01', '2024-03-15', '2024-06-01' ]
// days between        : 152

// ---- ANSWER ----
// Dates convert to timestamps for < > <= >= but compare by reference for === -
// use getTime() or +date for equality.
