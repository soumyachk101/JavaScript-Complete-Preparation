/* =============================================================
   15-Classes-OOP / 03-methods-and-this / Q07
   ============================================================= */

// ---- QUESTION ----
// How does returning `this` from a method enable chaining?

// ---- EXPLANATION ----
// If a method returns the instance, the next dot in the same expression is applied
// to that same instance, so calls can be written one after another.
// This is how builder style APIs read like a sentence.
// The trap is chaining after a method that returns real data -> the moment one
// link returns a number or undefined, the chain breaks.

// ---- CODE ----
class QueryBuilder {
  constructor(tableName) {
    this.tableName = tableName;
    this.whereParts = [];
    this.limitCount = null;
  }

  where(condition) {
    this.whereParts.push(condition);
    return this;
  }

  limit(count) {
    this.limitCount = count;
    return this;
  }

  build() {
    const wherePart = this.whereParts.length ? ` WHERE ${this.whereParts.join(" AND ")}` : "";
    const limitPart = this.limitCount === null ? "" : ` LIMIT ${this.limitCount}`;
    return `SELECT * FROM ${this.tableName}${wherePart}${limitPart}`;
  }
}

const builtQuery = new QueryBuilder("users").where("age > 18").where("city = 'Kolkata'").limit(10).build();
console.log(builtQuery);

const chainStep = new QueryBuilder("orders").where("total > 100");
console.log("a chainable method returns the instance:", chainStep instanceof QueryBuilder);

try {
  new QueryBuilder("orders").build().limit(5);
} catch (brokenChainError) {
  console.log("chaining after build() gives:", brokenChainError.constructor.name);
}

// ---- OUTPUT ----
// SELECT * FROM users WHERE age > 18 AND city = 'Kolkata' LIMIT 10
// a chainable method returns the instance: true
// chaining after build() gives: TypeError

// ---- ANSWER ----
// Returning `this` keeps the same instance in the expression so calls can be
// chained, until a method returns something else.
