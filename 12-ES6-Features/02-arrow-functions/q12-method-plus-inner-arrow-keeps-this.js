/* =============================================================
   12-ES6-Features / 02-arrow-functions / Q12
   ============================================================= */

// ---- QUESTION ----
// What is the standard pattern of a normal method containing an inner arrow, and
// why does it fix this?

// ---- EXPLANATION ----
// The outer function must be a normal method so that calling team.list() sets
// this to team.
// Any arrow written inside that method then inherits the method's this, so
// this.teamName keeps working inside a map or forEach callback.
// This is the everyday reason arrows exist: nested callbacks used to lose this.
// A plain function callback passed to map gets no receiver, so its this falls
// back to the global object in sloppy mode and this.teamName is undefined.
// The trap: flipping the outer method to an arrow breaks the whole pattern.

// ---- CODE ----
const team = {
  teamName: "Falcons",
  members: ["Ana", "Ben"],
  listWithArrow() {
    return this.members.map((member) => this.teamName + " - " + member);
  },
  listWithPlainCallback() {
    return this.members.map(function (member) {
      return String(this && this.teamName) + " - " + member;
    });
  },
};

console.log("inner arrow    :", team.listWithArrow());
console.log("plain callback :", team.listWithPlainCallback());

// ---- OUTPUT ----
// inner arrow    : [ 'Falcons - Ana', 'Falcons - Ben' ]
// plain callback : [ 'undefined - Ana', 'undefined - Ben' ]

// ---- ANSWER ----
// Keep the outer method a normal function and write the inner callback as an
// arrow; the arrow inherits the method's this.
