/* =============================================================
   15-Classes-OOP / 02-constructor-and-fields / Q09
   ============================================================= */

// ---- QUESTION ----
// What happens when a class has no constructor at all?

// ---- EXPLANATION ----
// If you do not write a constructor, JavaScript supplies an empty one, so new
// still works and still creates an object.
// Fields declared in the class body are still initialised, and methods still work,
// so a class of pure behaviour needs no constructor.
// The trap is passing arguments anyway -> nothing receives them and they vanish.

// ---- CODE ----
class TemperatureConverter {
  lastResult = 0;

  celsiusToFahrenheit(celsiusValue) {
    this.lastResult = celsiusValue * 9 / 5 + 32;
    return this.lastResult;
  }
}

const converter = new TemperatureConverter("this argument goes nowhere");
console.log("starting last result:", converter.lastResult);
console.log("25 C in F:", converter.celsiusToFahrenheit(25));
console.log("remembered last result:", converter.lastResult);
console.log("own keys:", Object.keys(converter));

// ---- OUTPUT ----
// starting last result: 0
// 25 C in F: 77
// remembered last result: 77
// own keys: [ 'lastResult' ]

// ---- ANSWER ----
// A missing constructor is replaced by an empty default one, so instances are
// created normally but any arguments are ignored.
