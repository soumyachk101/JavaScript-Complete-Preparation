/* =============================================================
   02-DataTypes / 02-numbers / Q20
   ============================================================= */

// ---- QUESTION ----
// What goes wrong when you compare numbers that arrived as strings?

// ---- EXPLANATION ----
// With < and >, a string is converted to a number first, so "10" > "9" is
// FALSE - both stay strings and are compared character by character, and "1"
// is less than "9".
// Mixed types convert, same types do not. Convert form input with Number()
// before comparing anything.

// ---- CODE ----
console.log('"10" > "9"  :', "10" > "9", "(both strings, char by char)");
console.log('"10" > 9    :', "10" > 9, "(mixed, string converts)");
console.log("10 > 9      :", 10 > 9);

const firstInput = "10";
const secondInput = "9";
console.log("raw form values:", firstInput > secondInput);
console.log("after Number():", Number(firstInput) > Number(secondInput));

const sortedWrong = ["10", "9", "2"].sort();
const sortedRight = [10, 9, 2].sort((first, second) => first - second);
console.log("string sort:", sortedWrong);
console.log("number sort:", sortedRight);

// ---- OUTPUT ----
// "10" > "9"  : false (both strings, char by char)
// "10" > 9    : true (mixed, string converts)
// 10 > 9      : true
// raw form values: false
// after Number(): true
// string sort: [ '10', '2', '9' ]
// number sort: [ 2, 9, 10 ]

// ---- ANSWER ----
// Two strings compare character by character, so convert with Number() before
// any numeric comparison or sort.
