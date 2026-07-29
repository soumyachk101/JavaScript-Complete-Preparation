/* =============================================================
   06-Functions / 01-function-basics / Q08
   ============================================================= */

// ---- QUESTION ----
// What is an anonymous function and where is it normally used?

// ---- BEKKHA (Bangla) ----
// Anonymous function mane naam-chhara function - `function () {}`.
// Eta sadharonoto callback hisebe pathano hoy, jemon map/filter/setTimeout-e.
// Ekbar-i lagbe emon chhoto kaaj-er jonno naam deoar dorkar nei.
// Osubidha: stack trace-e naam thake na, tai debug kora ektu kothin hoy.
// Variable-e boshale JavaScript variable-er naam-tai function-er naam kore dey.

// ---- CODE ----
const numberList = [4, 9, 16];

const doubledList = numberList.map(function (currentNumber) {
  return currentNumber * 2;
});

console.log("map-er bhitor anonymous ->", doubledList);

const anonymousInVariable = function (userName) {
  return "Hello " + userName;
};

console.log("call ->", anonymousInVariable("Soumya"));
console.log("infer kora naam ->", anonymousInVariable.name);

setTimeout(function () {
  console.log("setTimeout-er anonymous callback cholechhe");
}, 0);

// ---- OUTPUT ----
// map-er bhitor anonymous -> [ 8, 18, 32 ]
// call -> Hello Soumya
// infer kora naam -> anonymousInVariable
// setTimeout-er anonymous callback cholechhe

// ---- UTTOR (short answer) ----
// Naam-chhara function-i anonymous, mostly callback hisebe use hoy.
