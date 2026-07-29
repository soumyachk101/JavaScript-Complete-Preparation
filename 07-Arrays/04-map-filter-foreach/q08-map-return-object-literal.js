/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q08
   ============================================================= */

// ---- QUESTION ----
// Why do you need parentheses when an arrow function returns an object literal?

// ---- BEKKHA (Bangla) ----
// Arrow-er por { dekhle JavaScript bhabe eta function BODY shuru hocche,
// object literal noy. Tai n => { id: n } ke syntax gondogol mone hoy.
// Solution: object-take bracket-e mure dao -> n => ({ id: n }).
// Bracket bole dey "eta ekta expression, body noy".

// ---- CODE ----
const rollNumbers = [11, 12, 13];

const functionKeywordWay = rollNumbers.map(function (currentRoll) {
  return { roll: currentRoll };
});
const parenthesisWay = rollNumbers.map((currentRoll) => ({ roll: currentRoll, present: true }));

console.log("function keyword diye ->", functionKeywordWay);
console.log("arrow + bracket diye ->", parenthesisWay);
console.log("first object er roll ->", parenthesisWay[0].roll);

// ---- OUTPUT ----
// function keyword diye -> [ { roll: 11 }, { roll: 12 }, { roll: 13 } ]
// arrow + bracket diye -> [
//   { roll: 11, present: true },
//   { roll: 12, present: true },
//   { roll: 13, present: true }
// ]
// first object er roll -> 11

// ---- UTTOR (short answer) ----
// Arrow theke object return korte ({ ... }) bracket lagbe, noile body mone kore.
