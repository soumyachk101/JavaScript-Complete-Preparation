/* =============================================================
   03-Operators / 04-logical-and-others / Q19
   ============================================================= */

// ---- QUESTION ----
// What does instanceof check, and where does it fail?

// ---- EXPLANATION ----
// "value instanceof Constructor" walks value's prototype chain and returns true
// if Constructor.prototype appears anywhere in it - it checks INHERITANCE, not
// the type name typeof would give.
// It works for arrays, dates, errors, custom classes, and any built-in that is
// created through a constructor.
// It FAILS for primitives that are not wrapped in an object - 5 instanceof
// Number is false, because a primitive number has no prototype chain of its own.
// It can also give the wrong answer across different realms (like a value
// created inside an iframe), a rarer trap worth knowing about.

// ---- CODE ----
console.log("[] instanceof Array   :", [] instanceof Array);
console.log("[] instanceof Object  :", [] instanceof Object, " (arrays are objects too)");
console.log("new Date() instanceof Date:", new Date() instanceof Date);

class Animal {}
class Dog extends Animal {}
const myDog = new Dog();
console.log("myDog instanceof Dog    :", myDog instanceof Dog);
console.log("myDog instanceof Animal :", myDog instanceof Animal, " (inherited)");

// It fails on unwrapped primitives.
console.log("5 instanceof Number       :", 5 instanceof Number);
console.log("new Number(5) instanceof Number:", new Number(5) instanceof Number);
console.log('typeof 5 === "number"    :', typeof 5 === "number", " (the right check for primitives)");

// Error subclassing is a very common real use.
class ValidationError extends Error {}
try {
  throw new ValidationError("bad input");
} catch (error) {
  console.log("is ValidationError:", error instanceof ValidationError);
  console.log("is Error         :", error instanceof Error);
}

// ---- OUTPUT ----
// [] instanceof Array   : true
// [] instanceof Object  : true  (arrays are objects too)
// new Date() instanceof Date: true
// myDog instanceof Dog    : true
// myDog instanceof Animal : true  (inherited)
// 5 instanceof Number       : false
// new Number(5) instanceof Number: true
// typeof 5 === "number"    : true  (the right check for primitives)
// is ValidationError: true
// is Error         : true

// ---- ANSWER ----
// instanceof checks whether Constructor.prototype is in value's prototype
// chain; it works for objects and class instances but not unwrapped primitives.
