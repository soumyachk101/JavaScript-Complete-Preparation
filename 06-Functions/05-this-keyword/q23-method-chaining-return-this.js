/* =============================================================
   06-Functions / 05-this-keyword / Q23
   ============================================================= */

// ---- QUESTION ----
// How does returning `this` from a method enable method chaining?

// ---- EXPLANATION ----
// Writing `return this;` at the end of each method makes that method return
// its own object, so another method can immediately be chained with a dot.
// This is the secret behind chaining in jQuery or query builders.
// Forgetting return this in any one method causes an undefined error at the next step in the chain.

// ---- CODE ----
const queryBuilder = {
  queryParts: [],
  select: function (fieldName) {
    this.queryParts.push("SELECT " + fieldName);
    return this;
  },
  from: function (tableName) {
    this.queryParts.push("FROM " + tableName);
    return this;
  },
  where: function (conditionText) {
    this.queryParts.push("WHERE " + conditionText);
    return this;
  },
  build: function () {
    return this.queryParts.join(" ");
  },
};

const finalQuery = queryBuilder.select("userName").from("users").where("age > 18").build();
console.log("built query ->", finalQuery);

// ---- OUTPUT ----
// built query -> SELECT userName FROM users WHERE age > 18

// ---- ANSWER ----
// Writing `return this` at the end of a method returns the same object, making chaining work.
