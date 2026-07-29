/* =============================================================
   09-Objects / 02-methods-and-this / Q21
   ============================================================= */

// ---- QUESTION ----
// What are the three common ways to pass an object method as a callback safely?

// ---- EXPLANATION ----
// Passing a method directly as a callback loses this. There are three fixes:
// (1) .bind(obj), (2) an arrow wrapper () => obj.method(), (3) making an
// arrow property inside the object itself. All three work, and the arrow
// wrapper is the most common.
// Mistake: passing obj.method directly — that's the original bug.

// ---- CODE ----
const loggerService = {
  prefixText: "[APP]",
  writeLine(message) {
    return this.prefixText + " " + message;
  },
};

function runWithMessage(handlerFunction) {
  return handlerFunction("server started");
}

console.log("directly =", runWithMessage(loggerService.writeLine));
console.log("with bind =", runWithMessage(loggerService.writeLine.bind(loggerService)));
console.log("arrow wrapper =", runWithMessage((msg) => loggerService.writeLine(msg)));

// ---- OUTPUT ----
// directly = undefined server started
// with bind = [APP] server started
// arrow wrapper = [APP] server started

// ---- ANSWER ----
// To pass a method as a callback, bind it or call it through an arrow wrapper.
