/* =============================================================
   06-Functions / 05-this-keyword / Q23
   ============================================================= */

// ---- QUESTION ----
// How does returning `this` from a method enable method chaining?

// ---- BEKKHA (Bangla) ----
// Prottek method sesh-e `return this;` likhle method-ta nijer object ferot dey,
// tai sathe sathe arekta method dot diye lagano jay. Eta-i jQuery ba query
// builder-er chaining-er rohossho. Kono ekta method-e return this bhule gele
// chain-er porer step-e undefined error hobe.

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
console.log("banano query ->", finalQuery);

// ---- OUTPUT ----
// banano query -> SELECT userName FROM users WHERE age > 18

// ---- UTTOR (short answer) ----
// Method sesh-e `return this` dile ek-i object ferot ashe, tai chaining kaaj kore.
