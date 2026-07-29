/* =============================================================
   07-Arrays / 02-add-and-remove / Q21
   ============================================================= */

// ---- QUESTION ----
// Change one item by index using with() instead of direct assignment, support a
// negative index, and show what happens when the index is out of range.

// ---- BEKKHA (Bangla) ----
// with(index, value) ekta notun array dey jekhane sudhu oi index-er value bodlano.
// Direct assignment list[1] = "x" original array-ke mutate kore, with() kore na.
// with() negative index-o bujhe: -1 mane sesh item, at()-er moto-i niyom.
// Trap: index range-er baire dile RangeError throw kore, chup kore ignore kore na.
// Tai user input theke asha index age validate kora ba try/catch kora bhalo.

// ---- CODE ----
const gradeList = ["A", "B", "C", "D"];

const updatedGradeList = gradeList.with(1, "B-plus");
console.log("Original gradeList ->", gradeList);
console.log("with(1, 'B-plus') ->", updatedGradeList);
console.log("Original untouched? ->", gradeList[1] === "B");

const lastFixedList = gradeList.with(-1, "D-minus");
console.log("with(-1, 'D-minus') ->", lastFixedList);
console.log("Read last with at(-1) ->", lastFixedList.at(-1));

try {
  const brokenList = gradeList.with(99, "Z");
  console.log("This never prints ->", brokenList);
} catch (err) {
  console.log("Caught error ->", err.message);
}

const mutatedList = ["A", "B"];
mutatedList[0] = "A-plus";
console.log("Direct assignment mutated ->", mutatedList);

// ---- OUTPUT ----
// Original gradeList -> [ 'A', 'B', 'C', 'D' ]
// with(1, 'B-plus') -> [ 'A', 'B-plus', 'C', 'D' ]
// Original untouched? -> true
// with(-1, 'D-minus') -> [ 'A', 'B', 'C', 'D-minus' ]
// Read last with at(-1) -> D-minus
// Caught error -> Invalid index : 99
// Direct assignment mutated -> [ 'A-plus', 'B' ]

// ---- UTTOR (short answer) ----
// with(index, value) index-e value bodle notun array dey, original mutate kore na.
// Negative index cholbe, kintu range-er baire dile RangeError throw kore.
