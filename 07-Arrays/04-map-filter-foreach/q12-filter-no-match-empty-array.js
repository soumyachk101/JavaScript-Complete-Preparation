/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q12
   ============================================================= */

// ---- QUESTION ----
// What does filter() return when no element matches the condition?

// ---- EXPLANATION ----
// If filter() finds nothing, it doesn't give null or undefined - it gives an empty array [].
// So you have to check with .length, otherwise you'll get confused.
// Big trap: an empty array [] is TRUTHY in JavaScript, so if (result) is always true.
// The correct check: if (result.length === 0).

// ---- CODE ----
const temperatureList = [22, 25, 28];

const veryHotDays = temperatureList.filter(function (currentTemperature) {
  return currentTemperature > 40;
});

console.log("result ->", veryHotDays);
console.log("type ->", typeof veryHotDays, "| isArray ->", Array.isArray(veryHotDays));
console.log("if (veryHotDays) truthy? ->", veryHotDays ? true : false);
console.log("correct check length === 0 ->", veryHotDays.length === 0);

// ---- OUTPUT ----
// result -> []
// type -> object | isArray -> true
// if (veryHotDays) truthy? -> true
// correct check length === 0 -> true

// ---- ANSWER ----
// If nothing matches, filter() gives an empty array, and an empty array is truthy - check its length.
