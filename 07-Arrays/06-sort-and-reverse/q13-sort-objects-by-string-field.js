/* =============================================================
   07-Arrays / 06-sort-and-reverse / Q13
   ============================================================= */

// ---- QUESTION ----
// How do you sort an array of objects by a text property such as a city name,
// and what is the cleanest comparator to use for it?

// ---- EXPLANATION ----
// You cannot subtract two strings, so pull the field out and compare it with
// localeCompare(), which already returns a negative / zero / positive number.
// firstEmployee.city.localeCompare(secondEmployee.city) is the whole comparator.
// The hand-written < and > version works too, it is just three lines instead of one.
// Trap 1: subtracting text fields gives NaN, and a comparator that returns NaN is
// treated as 0, so the array comes back looking almost unsorted.
// Trap 2: if a record is missing the field, calling localeCompare on undefined
// throws - default it with (record.city || "") when the data is not clean.

// ---- CODE ----
const employees = [
  { name: "Nina", city: "Pune" },
  { name: "Omar", city: "Delhi" },
  { name: "Priya", city: "chennai" },
  { name: "Rahul", city: "Bhopal" },
];

const showCities = function (list) {
  return list.map(function (employee) {
    return employee.name + "@" + employee.city;
  });
};

console.log("Step 1 - original employees ->", showCities(employees));

const byCity = [...employees].sort(function (firstEmployee, secondEmployee) {
  return firstEmployee.city.localeCompare(secondEmployee.city);
});
console.log("Step 2 - sorted by city with localeCompare ->", showCities(byCity));

const byCityManual = [...employees].sort(function (firstEmployee, secondEmployee) {
  if (firstEmployee.city < secondEmployee.city) {
    return -1;
  }
  if (firstEmployee.city > secondEmployee.city) {
    return 1;
  }
  return 0;
});
console.log("Step 3 - hand-written comparator, raw code units ->", showCities(byCityManual));

const brokenSubtraction = [...employees].sort(function (firstEmployee, secondEmployee) {
  return firstEmployee.city - secondEmployee.city;
});
console.log("Step 4 - subtracting text returns ->", employees[0].city - employees[1].city);
console.log("Step 5 - so the array barely moves ->", showCities(brokenSubtraction));

// ---- OUTPUT ----
// Step 1 - original employees -> [ 'Nina@Pune', 'Omar@Delhi', 'Priya@chennai', 'Rahul@Bhopal' ]
// Step 2 - sorted by city with localeCompare -> [ 'Rahul@Bhopal', 'Priya@chennai', 'Omar@Delhi', 'Nina@Pune' ]
// Step 3 - hand-written comparator, raw code units -> [ 'Rahul@Bhopal', 'Omar@Delhi', 'Nina@Pune', 'Priya@chennai' ]
// Step 4 - subtracting text returns -> NaN
// Step 5 - so the array barely moves -> [ 'Nina@Pune', 'Omar@Delhi', 'Priya@chennai', 'Rahul@Bhopal' ]

// ---- ANSWER ----
// Compare the text field with localeCompare(); subtraction on strings gives NaN,
// which sort() reads as "equal" and leaves the array unsorted.
