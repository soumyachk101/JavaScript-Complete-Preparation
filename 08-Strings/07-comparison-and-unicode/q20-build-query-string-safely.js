/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you build a query string from user values without breaking the URL?

// ---- BEKKHA (Bangla) ----
// Prottek key ar prottek value alada kore encodeURIComponent kore tarpor
// "=" diye jorte hoy, ar pair-gulo "&" diye jorte hoy.
// Raw value boshale value-r bhitorer & ba = extra parameter toiri kore dey -
// seta data corruption ba injection-er moto bug.
// Modern code-e ei kaj URLSearchParams nije-i kore dey, tai seta prefer koro.

// ---- CODE ----
const searchFilters = {
  query: "tea & coffee",
  city: "Kolkata",
  note: "price=low",
};

const unsafeQuery = Object.entries(searchFilters)
  .map(([filterKey, filterValue]) => filterKey + "=" + filterValue)
  .join("&");
console.log("unsafe query ->", unsafeQuery);

const safeQuery = Object.entries(searchFilters)
  .map(([filterKey, filterValue]) => encodeURIComponent(filterKey) + "=" + encodeURIComponent(filterValue))
  .join("&");
console.log("safe query   ->", safeQuery);

console.log("URLSearchParams ->", new URLSearchParams(searchFilters).toString());

const parsedBack = new URLSearchParams(safeQuery);
console.log("parsed note back ->", parsedBack.get("note"));
console.log("parsed query back ->", parsedBack.get("query"));

// ---- OUTPUT ----
// unsafe query -> query=tea & coffee&city=Kolkata&note=price=low
// safe query   -> query=tea%20%26%20coffee&city=Kolkata&note=price%3Dlow
// URLSearchParams -> query=tea+%26+coffee&city=Kolkata&note=price%3Dlow
// parsed note back -> price=low
// parsed query back -> tea & coffee

// ---- UTTOR (short answer) ----
// Prottek key ar value alada kore encodeURIComponent kore tarpor jodo.
// Sohoj upay: URLSearchParams nije-i thik moto encode kore dey.
