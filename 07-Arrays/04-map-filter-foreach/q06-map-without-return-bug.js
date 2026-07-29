/* =============================================================
   07-Arrays / 04-map-filter-foreach / Q06
   ============================================================= */

// ---- QUESTION ----
// Why does map() sometimes return an array full of undefined values?

// ---- BEKKHA (Bangla) ----
// Callback jodi kichu return na kore, JavaScript nijei undefined return kore.
// map() sei undefined-gulo niye array banay -> [undefined, undefined, ...].
// Ei bug ta beginner-der number-one bhul, karon kono error dekhay na.
// Rule: map()-er callback-e "return" thakte-i hobe.

// ---- CODE ----
const numberList = [1, 2, 3];

const brokenResult = numberList.map(function (currentNumber) {
  currentNumber * 2;
});
const fixedResult = numberList.map(function (currentNumber) {
  return currentNumber * 2;
});

console.log("return chhara ->", brokenResult);
console.log("return dile ->", fixedResult);

// ---- OUTPUT ----
// return chhara -> [ undefined, undefined, undefined ]
// return dile -> [ 2, 4, 6 ]

// ---- UTTOR (short answer) ----
// return na dile callback undefined dey, tai map() undefined-er array banay.
