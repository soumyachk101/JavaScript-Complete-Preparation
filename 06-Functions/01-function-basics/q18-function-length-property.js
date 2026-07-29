/* =============================================================
   06-Functions / 01-function-basics / Q18
   ============================================================= */

// ---- QUESTION ----
// What does fn.length count, and which parameters does it ignore?

// ---- EXPLANATION ----
// `fn.length` tells how many parameters a function expects.
// But it only counts up to the first default value or rest parameter.
// Any parameter after a default value or `...rest` is not included in the count.
// Bug: someone might think length means "how many arguments were passed" - no, that's arguments.length.

// ---- CODE ----
function calculateTotal(unitPrice, quantity) {
  return unitPrice * quantity;
}

function greetWithDefault(userName, greetingWord = "Hello") {
  return greetingWord + " " + userName;
}

function sumAllValues(firstValue, ...restValues) {
  return firstValue + restValues.length;
}

function noParameters() {
  return "nothing here";
}

console.log("two normal params ->", calculateTotal.length);
console.log("has a default ->", greetWithDefault.length);
console.log("has a rest param ->", sumAllValues.length);
console.log("no params ->", noParameters.length);
console.log("length stays the same even with extra arguments ->", calculateTotal(10, 2, 99), calculateTotal.length);

// ---- OUTPUT ----
// two normal params -> 2
// has a default -> 1
// has a rest param -> 1
// no params -> 0
// length stays the same even with extra arguments -> 20 2

// ---- ANSWER ----
// fn.length = the number of parameters before a default/rest parameter appears.
