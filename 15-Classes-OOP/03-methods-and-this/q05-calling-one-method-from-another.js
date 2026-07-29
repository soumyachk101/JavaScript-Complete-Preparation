/* =============================================================
   15-Classes-OOP / 03-methods-and-this / Q05
   ============================================================= */

// ---- QUESTION ----
// How does one method call another method of the same class?

// ---- EXPLANATION ----
// Through `this`, exactly like an outside caller would: `this.otherMethod()`.
// This lets you split a long method into small named steps that each do one thing.
// The trap is writing the bare name `otherMethod()` without `this` -> that looks
// for a standalone function and throws a ReferenceError.

// ---- CODE ----
class ReportBuilder {
  constructor(reportTitle, rowValues) {
    this.reportTitle = reportTitle;
    this.rowValues = rowValues;
  }

  buildHeader() {
    return `== ${this.reportTitle} ==`;
  }

  buildTotalLine() {
    const total = this.rowValues.reduce((runningTotal, value) => runningTotal + value, 0);
    return `total: ${total}`;
  }

  buildReport() {
    return `${this.buildHeader()} | ${this.buildTotalLine()}`;
  }

  buildBrokenReport() {
    return buildHeader();
  }
}

const salesReport = new ReportBuilder("Sales", [100, 250, 75]);
console.log(salesReport.buildHeader());
console.log(salesReport.buildTotalLine());
console.log(salesReport.buildReport());

try {
  console.log(salesReport.buildBrokenReport());
} catch (missingThisError) {
  console.log("calling without this gives:", missingThisError.constructor.name);
}

// ---- OUTPUT ----
// == Sales ==
// total: 425
// == Sales == | total: 425
// calling without this gives: ReferenceError

// ---- ANSWER ----
// Methods call each other through `this`, and dropping `this` turns the call into
// a lookup for a global function that does not exist.
