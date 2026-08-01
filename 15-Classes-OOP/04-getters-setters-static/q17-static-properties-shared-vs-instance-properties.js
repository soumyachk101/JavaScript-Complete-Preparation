/* =============================================================
   15-Classes-OOP / 04-getters-setters-static / Q17
   ============================================================= */

// ---- QUESTION ----
// Can an instance read a static property the same way it reads an instance
// property?

// ---- EXPLANATION ----
// Instance methods live on the prototype, which every instance can reach, so
// `instance.method()` works.
// Static members live on the class (constructor function) itself, which is
// not part of that prototype chain, so plain `instance.staticField` is
// undefined -> you have to go through the class name, or through
// `instance.constructor.staticField`.
// The trap is assuming static behaves like a "shared instance field" that
// instances read directly -> it is shared, but only reachable via the class.

// ---- CODE ----
class Team {
  static leagueName = "Premier League";

  constructor(teamName) {
    this.teamName = teamName;
  }
}

const teamA = new Team("Falcons");
const teamB = new Team("Tigers");

console.log("reading directly on an instance is undefined:", teamA.leagueName);
console.log("reading through the class name works:", Team.leagueName);
console.log("reading through instance.constructor also works:", teamA.constructor.leagueName);

Team.leagueName = "Championship";
console.log("both instances see the change via the class:", teamA.constructor.leagueName, teamB.constructor.leagueName);

teamA.leagueName = "Custom League";
console.log("assigning through an instance only creates its own property:", teamA.leagueName);
console.log("the real static value on the class is unaffected:", Team.leagueName);

// ---- OUTPUT ----
// reading directly on an instance is undefined: undefined
// reading through the class name works: Premier League
// reading through instance.constructor also works: Premier League
// both instances see the change via the class: Championship Championship
// assigning through an instance only creates its own property: Custom League
// the real static value on the class is unaffected: Championship

// ---- ANSWER ----
// Static properties live on the class, not on the prototype, so instances
// only reach them through the class name or instance.constructor.
