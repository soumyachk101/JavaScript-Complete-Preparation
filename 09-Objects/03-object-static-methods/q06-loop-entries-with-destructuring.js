/* =============================================================
   09-Objects / 03-object-static-methods / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you loop over an object and get key and value at the same time?

// ---- EXPLANATION ----
// for (const [currentKey, currentValue] of Object.entries(obj)) is the modern way.
// entries gives [key, value] pairs, and array destructuring unpacks them.
// You don't need to write obj[key] again, making the code easier to read.
// Remember: entries needs `of`, not `in` — because you're looping over an array.

// ---- CODE ----
const cityPopulation = {
  Kolkata: 14900000,
  Pune: 6800000,
  Kochi: 2100000,
};

for (const [cityName, populationCount] of Object.entries(cityPopulation)) {
  console.log(cityName, "population =", populationCount);
}

const summaryLines = Object.entries(cityPopulation).map(
  ([cityName, populationCount]) => cityName + ":" + populationCount / 1000000 + "M"
);
console.log("summary =", summaryLines);

// ---- OUTPUT ----
// Kolkata population = 14900000
// Pune population = 6800000
// Kochi population = 2100000
// summary = [ 'Kolkata:14.9M', 'Pune:6.8M', 'Kochi:2.1M' ]

// ---- ANSWER ----
// for (const [key, value] of Object.entries(obj)) gives you key and value together.
