/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q09
   ============================================================= */

// ---- QUESTION ----
// Can map() be used to remove unwanted items from an array?

// ---- BEKKHA (Bangla) ----
// Na. map() output-er length always input-er length-er soman thake.
// Callback-e if likhe kichu return na korle sekhane undefined bosbe, item uthbe na.
// Bad korte hole filter() lagbe - eta-i sothik tool.
// Rule: length bodlate chao -> filter; value bodlate chao -> map.

// ---- CODE ----
const markList = [35, 78, 92, 40];

const mapAttempt = markList.map(function (currentMark) {
  if (currentMark >= 50) {
    return currentMark;
  }
});
const filterCorrect = markList.filter(function (currentMark) {
  return currentMark >= 50;
});

console.log("map diye chesta ->", mapAttempt, "| length ->", mapAttempt.length);
console.log("filter diye sothik ->", filterCorrect, "| length ->", filterCorrect.length);

// ---- OUTPUT ----
// map diye chesta -> [ undefined, 78, 92, undefined ] | length -> 4
// filter diye sothik -> [ 78, 92 ] | length -> 2

// ---- UTTOR (short answer) ----
// map() length bodlay na; item bad dite hole filter() use korte hobe.
