/* =============================================================
   08-Strings / 07-comparison-and-unicode / Q20
   ============================================================= */

// ---- QUESTION ----
// How do you build a query string from user values without breaking the URL?

// ---- EXPLANATION ----
// Encode each key and each value separately with encodeURIComponent, then
// join them with "=", and join the pairs with "&".
// Placing raw values lets a stray & or = inside a value create an extra
// parameter — a data corruption or injection-like bug.
// In modern code, URLSearchParams handles this for you, so prefer that.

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

// ---- ANSWER ----
// Encode each key and value separately with encodeURIComponent, then join them.
// The easy way: URLSearchParams handles the encoding correctly for you.
