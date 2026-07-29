/* =============================================================
   06-Functions / 06-callbacks-and-hof / Q22
   ============================================================= */

// ---- QUESTION ----
// How do you implement compose (right-to-left) and pipe (left-to-right) with reduce, and how do their results differ?

// ---- BEKKHA (Bangla) ----
// Function composition mane chhoto chhoto function jure ekta boro function banano.
// compose(f, g, h)(value) mane f(g(h(value))) - dan theke bame, math er notation er moto.
// pipe(f, g, h)(value) mane h(g(f(value))) - bam theke dan, porar jonno sohoj.
// reduceRight diye compose, reduce diye pipe - duitai ek e reduce pattern.
// Common bug: order ulto kore fela - subtract ar divide er moto non-commutative step e
// compose ar pipe alada answer dey, ar bug dhora mushkil hoy.

// ---- CODE ----
const addTen = (inputNumber) => inputNumber + 10;
const doubleIt = (inputNumber) => inputNumber * 2;
const subtractThree = (inputNumber) => inputNumber - 3;

function composeFunctions(...functionList) {
  return function composedFunction(initialValue) {
    return functionList.reduceRight((currentValue, singleFunction) => singleFunction(currentValue), initialValue);
  };
}

function pipeFunctions(...functionList) {
  return function pipedFunction(initialValue) {
    return functionList.reduce((currentValue, singleFunction) => singleFunction(currentValue), initialValue);
  };
}

const composedCalculation = composeFunctions(subtractThree, doubleIt, addTen);
const pipedCalculation = pipeFunctions(subtractThree, doubleIt, addTen);

console.log("compose(subtractThree, doubleIt, addTen)(5) = subtractThree(doubleIt(addTen(5))):", composedCalculation(5));
console.log("pipe(subtractThree, doubleIt, addTen)(5) = addTen(doubleIt(subtractThree(5))):", pipedCalculation(5));
console.log("same functions, different order, different answer:", composedCalculation(5) !== pipedCalculation(5));

// pipe reads in the order you would say it out loud
const trimText = (inputText) => inputText.trim();
const lowerText = (inputText) => inputText.toLowerCase();
const dashText = (inputText) => inputText.split(" ").join("-");

const makeSlug = pipeFunctions(trimText, lowerText, dashText);
console.log("slug from pipe:", makeSlug("   Hello JavaScript World  "));

const makeSlugComposed = composeFunctions(dashText, lowerText, trimText);
console.log("same slug from compose (reversed list):", makeSlugComposed("   Hello JavaScript World  "));

console.log("empty pipe returns the value unchanged:", pipeFunctions()(42));

// ---- OUTPUT ----
// __OUTPUT__

// ---- UTTOR (short answer) ----
// compose = dan theke bame (reduceRight), pipe = bam theke dan (reduce).
// Same function list, ulto order - answer o alada hoy.
