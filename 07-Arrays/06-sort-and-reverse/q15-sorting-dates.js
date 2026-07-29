/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q15
   ============================================================= */

// ---- QUESTION ----
// How do you sort date strings, and how do you sort real Date objects, and why
// does the format of the string decide whether the naive sort works?

// ---- EXPLANATION ----
// An ISO string "YYYY-MM-DD" is built biggest-unit-first and every part is zero
// padded, so plain text order and real time order agree - a default sort() is enough.
// Any other layout, like "11-03-2024", sorts by day first and gives nonsense.
// Real Date objects cannot be subtracted safely by sort() unless you force a number:
// firstDate - secondDate works because a Date coerces to its millisecond timestamp,
// and getTime() makes that explicit.
// Trap: never mix Date objects and strings in the same array - the comparison rules
// differ and you get an order nobody can explain.

// ---- CODE ----
const isoDates = ["2024-03-11", "2023-12-01", "2024-01-05", "2023-12-25"];
console.log("Step 1 - ISO strings, default sort ->", [...isoDates].sort());

const dayFirstDates = ["11-03-2024", "01-12-2023", "05-01-2024", "25-12-2023"];
console.log("Step 2 - day-first strings, default sort is wrong ->", [...dayFirstDates].sort());

const fixedByReordering = [...dayFirstDates].sort(function (firstText, secondText) {
  const firstParts = firstText.split("-");
  const secondParts = secondText.split("-");
  const firstKey = firstParts[2] + firstParts[1] + firstParts[0];
  const secondKey = secondParts[2] + secondParts[1] + secondParts[0];
  return firstKey.localeCompare(secondKey);
});
console.log("Step 3 - same list, rebuilt as year-month-day ->", fixedByReordering);

const eventDates = [
  new Date("2024-03-11"),
  new Date("2023-12-01"),
  new Date("2024-01-05"),
];

const sortedEventDates = [...eventDates].sort(function (firstDate, secondDate) {
  return firstDate.getTime() - secondDate.getTime();
});
console.log("Step 4 - Date objects sorted oldest first ->", sortedEventDates.map(function (eventDate) {
  return eventDate.toISOString().slice(0, 10);
}));

console.log("Step 5 - a Date minus a Date is milliseconds ->", eventDates[0] - eventDates[1]);
console.log("Step 6 - newest first, just flip the sides ->", [...eventDates]
  .sort(function (firstDate, secondDate) {
    return secondDate - firstDate;
  })
  .map(function (eventDate) {
    return eventDate.toISOString().slice(0, 10);
  }));

// ---- OUTPUT ----
// Step 1 - ISO strings, default sort -> [ '2023-12-01', '2023-12-25', '2024-01-05', '2024-03-11' ]
// Step 2 - day-first strings, default sort is wrong -> [ '01-12-2023', '05-01-2024', '11-03-2024', '25-12-2023' ]
// Step 3 - same list, rebuilt as year-month-day -> [ '01-12-2023', '25-12-2023', '05-01-2024', '11-03-2024' ]
// Step 4 - Date objects sorted oldest first -> [ '2023-12-01', '2024-01-05', '2024-03-11' ]
// Step 5 - a Date minus a Date is milliseconds -> 8726400000
// Step 6 - newest first, just flip the sides -> [ '2024-03-11', '2024-01-05', '2023-12-01' ]

// ---- ANSWER ----
// ISO "YYYY-MM-DD" strings sort correctly with a plain sort(); any other layout needs
// a rebuilt key. Date objects sort with firstDate.getTime() - secondDate.getTime().
