/* =============================================================
   06-Functions / 01-function-basics / Q18
   ============================================================= */

// ---- QUESTION ----
// What does fn.length count, and which parameters does it ignore?

// ---- BEKKHA (Bangla) ----
// `fn.length` bole function koyta parameter expect kore.
// Kintu eta shudhu prothom default value ba rest parameter porjonto gone.
// Default value ba `...rest` ashar por-er kono parameter count-e dhora pore na.
// Bug: keu bhabe length = "koyta argument dilam" - na, ota arguments.length.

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
  return "kichu nei";
}

console.log("duto normal param ->", calculateTotal.length);
console.log("ekta default ache ->", greetWithDefault.length);
console.log("rest param ache ->", sumAllValues.length);
console.log("kono param nei ->", noParameters.length);
console.log("beshi argument dile-o length same ->", calculateTotal(10, 2, 99), calculateTotal.length);

// ---- OUTPUT ----
// duto normal param -> 2
// ekta default ache -> 1
// rest param ache -> 1
// kono param nei -> 0
// beshi argument dile-o length same -> 20 2

// ---- UTTOR (short answer) ----
// fn.length = default/rest ashar age porjonto parameter-er sonkha.
