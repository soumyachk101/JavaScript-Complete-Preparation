/* =============================================================
   09-Objects / 03-object-static-methods / Q06
   ============================================================= */

// ---- QUESTION ----
// How do you loop over an object and get key and value at the same time?

// ---- BEKKHA (Bangla) ----
// for (const [currentKey, currentValue] of Object.entries(obj)) - eta-i modern rasta.
// entries dey [key, value] pair, ar array destructuring seta khule dey.
// obj[key] abar likhte hoy na, code porte sohoj hoy.
// Mone rakho: entries-e `of` lagbe, `in` noy - karon eta array-r upor loop.

// ---- CODE ----
const cityPopulation = {
  Kolkata: 14900000,
  Pune: 6800000,
  Kochi: 2100000,
};

for (const [cityName, populationCount] of Object.entries(cityPopulation)) {
  console.log(cityName, "er lok sonkhya =", populationCount);
}

const summaryLines = Object.entries(cityPopulation).map(
  ([cityName, populationCount]) => cityName + ":" + populationCount / 1000000 + "M"
);
console.log("summary =", summaryLines);

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// for (const [key, value] of Object.entries(obj)) - ek sathe key ar value pao.
