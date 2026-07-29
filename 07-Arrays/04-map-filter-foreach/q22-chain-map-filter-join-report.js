/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you chain filter(), map() and join() to build a single report line?

// ---- BEKKHA (Bangla) ----
// filter() ar map() duitoi array return kore, tai dot diye chain kora jay.
// Sesh-e join() diye array-ke ekta string banano jay - report/CSV-r jonno perfect.
// Chain porhte hoy upor theke niche - protita step-e array-ta bodlay.
// join() array noy, STRING dey - tai er por array method chalano jabe na.

// ---- CODE ----
const cartItems = [
  { name: "Rice", price: 250, inStock: true },
  { name: "Sugar", price: 45, inStock: false },
  { name: "Tea", price: 180, inStock: true }
];

const reportLine = cartItems
  .filter(function (currentItem) { return currentItem.inStock; })
  .map(function (currentItem) { return currentItem.name + " (Rs " + currentItem.price + ")"; })
  .join(", ");

console.log("report ->", reportLine);
console.log("type of report ->", typeof reportLine);

// ---- OUTPUT ----
// report -> Rice (Rs 250), Tea (Rs 180)
// type of report -> string

// ---- UTTOR (short answer) ----
// filter -> map -> join chain kore array theke ekta porishkar report string bana jay.
