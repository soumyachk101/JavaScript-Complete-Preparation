/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q12
   ============================================================= */

// ---- QUESTION ----
// What does filter() return when no element matches the condition?

// ---- BEKKHA (Bangla) ----
// filter() kichu na pele null ba undefined dey na - khali array [] dey.
// Ei jonno .length dekhe check korte hoy, na hole confusion hobe.
// Boro trap: khali array [] JavaScript-e TRUTHY, tai if (result) always true.
// Sothik check: if (result.length === 0).

// ---- CODE ----
const temperatureList = [22, 25, 28];

const veryHotDays = temperatureList.filter(function (currentTemperature) {
  return currentTemperature > 40;
});

console.log("result ->", veryHotDays);
console.log("type ->", typeof veryHotDays, "| isArray ->", Array.isArray(veryHotDays));
console.log("if (veryHotDays) truthy? ->", veryHotDays ? true : false);
console.log("sothik check length === 0 ->", veryHotDays.length === 0);

// ---- OUTPUT ----
// result -> []
// type -> object | isArray -> true
// if (veryHotDays) truthy? -> true
// sothik check length === 0 -> true

// ---- UTTOR (short answer) ----
// Kichu match na korle filter() khali array dey, ar khali array truthy - length dekho.
