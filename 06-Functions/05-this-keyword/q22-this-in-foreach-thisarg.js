/* =============================================================
   06-Functions / 05-this-keyword / Q22
   ============================================================= */

// ---- QUESTION ----
// How does the optional second argument of forEach (thisArg) set `this` inside the callback?

// ---- BEKKHA (Bangla) ----
// forEach, map, filter egulo ekta optional dwitiyo argument ney - thisArg.
// Oi value-i callback-er bhitore this hoy. Arrow function-e eta kaaj kore NA,
// karon arrow-er nijer this-i nei. Tai thisArg use korte hole normal function
// lekhte hobe - eta ekta common bhul.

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

// ---- UTTOR (short answer) ----
// forEach-er dwitiyo argument callback-er this set kore, kintu arrow-e kaaj kore na.
