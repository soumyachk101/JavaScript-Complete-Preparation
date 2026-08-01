/* =============================================================
   15-Classes-OOP / 05-inheritance-and-super / Q22
   ============================================================= */

// ---- QUESTION ----
// How can a method defined once on the base class end up running different
// logic depending on the subclass?

// ---- EXPLANATION ----
// The base class defines one fixed "outer" method that calls several smaller
// "step" methods on `this` in a set order.
// Each subclass only overrides the small step methods it cares about; the
// outer method itself is never touched or duplicated.
// Because `this` inside the base method still refers to whichever instance
// called it, the overridden steps run instead of the base's own -> this is
// the "template method" pattern, and it is really just polymorphism used
// deliberately on internal steps rather than the whole method.

// ---- CODE ----
class ReportGenerator {
  generate() {
    const header = this.buildHeader();
    const body = this.buildBody();
    return `${header}\n${body}`;
  }

  buildHeader() {
    return "=== Report ===";
  }

  buildBody() {
    return "(no content)";
  }
}

class SalesReport extends ReportGenerator {
  buildBody() {
    return "Sales: 42 units sold this week";
  }
}

const genericReport = new ReportGenerator();
const salesReport = new SalesReport();

console.log(genericReport.generate());
console.log("---");
console.log(salesReport.generate());

// ---- OUTPUT ----
// === Report ===
// (no content)
// ---
// === Report ===
// Sales: 42 units sold this week

// ---- ANSWER ----
// The base method's fixed structure calls overridable steps on `this`, so
// each subclass changes the result just by overriding those steps.
