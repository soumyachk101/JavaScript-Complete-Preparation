/* =============================================================
   07-Arrays / 05-reduce / Q22
   ============================================================= */

// ---- QUESTION ----
// When should you NOT use reduce(), and what reads better instead?

// ---- BEKKHA (Bangla) ----
// reduce() shokti-shali kintu porhte kothin - je kaj filter/map/some kore, seta reduce-e likho na.
// "Ekhane ki hocche" ek nojore bojha na gele sei code maintenance-e bipod.
// Filter, map, includes, some, every - egulor naam-i bole dey ki hocche.
// reduce() rakho tokhon-i jokhon ek-ta value-te fold korte hobe (sum, group, lookup).

// ---- CODE ----
const markList = [35, 78, 92, 40, 66];

const passedWithReduce = markList.reduce(function (collected, currentMark) {
  if (currentMark >= 50) {
    collected.push(currentMark);
  }
  return collected;
}, []);
const passedWithFilter = markList.filter(function (currentMark) {
  return currentMark >= 50;
});

const hasTopperWithReduce = markList.reduce(function (found, currentMark) {
  return found || currentMark > 90;
}, false);
const hasTopperWithSome = markList.some(function (currentMark) {
  return currentMark > 90;
});

console.log("reduce diye filter ->", passedWithReduce);
console.log("filter diye ->", passedWithFilter);
console.log("reduce diye some ->", hasTopperWithReduce);
console.log("some diye ->", hasTopperWithSome);

// ---- OUTPUT ----
// reduce diye filter -> [ 78, 92, 66 ]
// filter diye -> [ 78, 92, 66 ]
// reduce diye some -> true
// some diye -> true

// ---- UTTOR (short answer) ----
// filter/map/some jei kaj kore seta reduce-e likho na; reduce shudhu fold-er jonno.
