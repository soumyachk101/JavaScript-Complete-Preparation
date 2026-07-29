/* =============================================================
   02-DataTypes / 03-strings-and-booleans / Q04
   ============================================================= */

// ---- QUESTION ----
// Why does "5" + 2 give "52" but "5" - 2 gives 3?

// ---- EXPLANATION ----
// The + operator is overloaded: if either side is a string it means
// concatenation, so the number is converted to text.
// Every other arithmetic operator (- * / %) has only a numeric meaning, so the
// string is converted to a number instead.
// This is why totals from form inputs come out as "1020" until you convert.

// ---- CODE ----
console.log('"5" + 2 :', "5" + 2, "| type:", typeof ("5" + 2));
console.log('"5" - 2 :', "5" - 2, "| type:", typeof ("5" - 2));
console.log('"5" * "2":', "5" * "2");
console.log('"10" / 2 :', "10" / 2);

const priceFromInput = "100";
const quantityFromInput = "2";
console.log("wrong total:", priceFromInput + quantityFromInput);
console.log("right total:", Number(priceFromInput) * Number(quantityFromInput));

// ---- OUTPUT ----
// "5" + 2 : 52 | type: string
// "5" - 2 : 3 | type: number
// "5" * "2": 10
// "10" / 2 : 5
// wrong total: 1002
// right total: 200

// ---- ANSWER ----
// + means concatenation when either side is a string; the other operators only
// do maths, so they convert to numbers.
