/* =============================================================
   06-Functions / 05-this-keyword / Q22
   ============================================================= */

// ---- QUESTION ----
// How does the optional second argument of forEach (thisArg) set `this` inside the callback?

// ---- EXPLANATION ----
// forEach, map, filter take an optional second argument - thisArg.
// That value becomes this inside the callback.
// This does NOT work with an arrow function, because an arrow has no own this.
// So to use thisArg, a normal function must be written - this is a common mistake.

// ---- CODE ----
const priceFormatter = {
  currencyLabel: "INR",
  formatAll: function (priceList) {
    priceList.forEach(function (priceValue) {
      console.log(this.currencyLabel, priceValue);
    }, this);
  },
};

priceFormatter.formatAll([100, 250]);

// ---- OUTPUT ----
// INR 100
// INR 250

// ---- ANSWER ----
// forEach's second argument sets the callback's this, but it doesn't work with an arrow.
