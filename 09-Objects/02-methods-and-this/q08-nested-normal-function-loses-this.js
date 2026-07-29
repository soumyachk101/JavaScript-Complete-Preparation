/* =============================================================
   09-Objects / 02-methods-and-this / Q08
   ============================================================= */

// ---- QUESTION ----
// What happens to `this` inside a normal (non-arrow) function nested in a method?

// ---- BEKKHA (Bangla) ----
// Method-er bhitor jodi normal function likhe seta simple bhabe call koro,
// tokhon tar this object noy - non-strict mode-e globalThis hoye jay.
// Karon call-ta obj.fn() bhabe hocche na, sudhu fn() bhabe hocche.
// Sob theke lazy fix: normal function-er bodole arrow function likho.

// ---- CODE ----
const reportPrinter = {
  reportTitle: "Sales Report",
  printWithNormalFunction() {
    function innerHelper() {
      return "inner theke title = " + this.reportTitle;
    }
    return innerHelper();
  },
  printWithArrowFunction() {
    const innerHelper = () => "inner theke title = " + this.reportTitle;
    return innerHelper();
  },
};

console.log(reportPrinter.printWithNormalFunction());
console.log(reportPrinter.printWithArrowFunction());

// ---- OUTPUT ----
//__AUTO__

// ---- UTTOR (short answer) ----
// Nested normal function this hariye globalThis dhore; arrow likhle object-i thake.
