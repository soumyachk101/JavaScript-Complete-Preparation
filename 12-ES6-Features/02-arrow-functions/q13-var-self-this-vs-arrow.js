/* =============================================================
   12-ES6-Features / 02-arrow-functions / Q13
   ============================================================= */

// ---- QUESTION ----
// What did the old `var self = this` trick do, and how does an arrow replace it?

// ---- EXPLANATION ----
// Before ES6 a callback could not see the outer this, so people copied it into a
// plain variable - self, that or _this - and used the copy inside the callback.
// The other pre-ES6 fix was .bind(this) on the callback function.
// An arrow does the same thing at the language level: it has no this, so it just
// keeps using the outer one. No copy and no bind needed.
// The trap when maintaining old code: mixing both styles, or copying self and
// then still writing this inside the callback by accident.

// ---- CODE ----
const reportOldWay = {
  label: "old",
  scores: [10, 20],
  describe: function () {
    var self = this;
    return this.scores.map(function (score) {
      return self.label + ":" + score;
    });
  },
};

const reportBindWay = {
  label: "bind",
  scores: [10, 20],
  describe: function () {
    return this.scores.map(
      function (score) {
        return this.label + ":" + score;
      }.bind(this)
    );
  },
};

const reportArrowWay = {
  label: "arrow",
  scores: [10, 20],
  describe() {
    return this.scores.map((score) => this.label + ":" + score);
  },
};

console.log("var self = this:", reportOldWay.describe());
console.log("bind(this)     :", reportBindWay.describe());
console.log("arrow function :", reportArrowWay.describe());

// ---- OUTPUT ----
// var self = this: [ 'old:10', 'old:20' ]
// bind(this)     : [ 'bind:10', 'bind:20' ]
// arrow function : [ 'arrow:10', 'arrow:20' ]

// ---- ANSWER ----
// `var self = this` and .bind(this) were manual workarounds; an arrow inherits
// the outer this automatically and replaces both.
