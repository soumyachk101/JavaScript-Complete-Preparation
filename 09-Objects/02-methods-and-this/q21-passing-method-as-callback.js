/* =============================================================
   09-Objects / 02-methods-and-this / Q21
   ============================================================= */

// ---- QUESTION ----
// What are the three common ways to pass an object method as a callback safely?

// ---- BEKKHA (Bangla) ----
// Method sorasori callback-e pathale this hariye jay. Teen ta fix ache:
// (1) .bind(obj), (2) arrow wrapper () => obj.method(), (3) object-er bhitorei
// arrow property banano. Prottek-tai kaj kore, arrow wrapper shob cheye common.
// Bhul: obj.method sorasori pathano - eta-i original bug.

// ---- CODE ----
const loggerService = {
  prefixText: "[APP]",
  writeLine(message) {
    return this.prefixText + " " + message;
  },
};

function runWithMessage(handlerFunction) {
  return handlerFunction("server chalu holo");
}

console.log("sorasori =", runWithMessage(loggerService.writeLine));
console.log("bind diye =", runWithMessage(loggerService.writeLine.bind(loggerService)));
console.log("arrow wrapper =", runWithMessage((msg) => loggerService.writeLine(msg)));

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Callback-e method pathate bind koro ba arrow wrapper diye call koro.
