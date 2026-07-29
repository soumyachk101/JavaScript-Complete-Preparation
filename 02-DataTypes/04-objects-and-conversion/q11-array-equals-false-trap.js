/* =============================================================
   02-DataTypes / 04-objects-and-conversion / Q11
   ============================================================= */

// ---- QUESTION ----
// Why is [] == false true, while [] is truthy in an if?

// ---- EXPLANATION ----
// They are two different mechanisms. An if uses TRUTHINESS: every object is
// truthy, so [] passes.
// == uses COERCION: the array becomes "" via toString, "" becomes 0, false
// becomes 0, and 0 == 0 is true.
// The lesson is not to memorise the steps but to use === and check length.

// ---- CODE ----
const emptyList = [];

if (emptyList) console.log("truthiness: empty array passes the if");
console.log("[] == false :", emptyList == false);
console.log("[] === false:", emptyList === false);

console.log("step 1, [] as text  :", JSON.stringify(String(emptyList)));
console.log("step 2, '' as number:", Number(""));
console.log("step 3, false as number:", Number(false));

console.log("[] == ![]:", [] == ![], "(![] is false, so this is [] == false)");

// ---- OUTPUT ----
// truthiness: empty array passes the if
// [] == false : true
// [] === false: false
// step 1, [] as text  : ""
// step 2, '' as number: 0
// step 3, false as number: 0
// [] == ![]: true (![] is false, so this is [] == false)

// ---- ANSWER ----
// if uses truthiness (objects are truthy) while == coerces [] to "" to 0 - use
// === and length instead.
