/* =============================================================
   09-Objects / 04-destructuring-and-spread / Q18
   ============================================================= */

// ---- QUESTION ----
// How is the ternary version of a conditional spread different from the && version?

// ---- EXPLANATION ----
// "...(condition ? { key: value } : {})" always spreads an object, so the intent
// is explicit and there is no risk of a non-object landing in the spread.
// It also lets you choose BETWEEN two different shapes, which && cannot do.
// Real-world use: building a query object where each filter is optional.
// Common trap: "condition ? { key: value } : null" also works but reads worse;
// prefer the empty object so every branch has the same type.

// ---- CODE ----
const currentUser = { userName: "kabir", isAdmin: false, department: "sales" };

const requestPayload = {
  requester: currentUser.userName,
  ...(currentUser.isAdmin
    ? { permissionList: ["read", "write", "delete"] }
    : { permissionList: ["read"] }),
};
console.log("requestPayload:", requestPayload);

// Building an optional filter set.
function buildQuery({ department, minAge, city }) {
  return {
    ...(department ? { department } : {}),
    ...(minAge !== undefined ? { minAge } : {}),
    ...(city ? { city } : {}),
  };
}

console.log("query 1:", buildQuery({ department: "sales" }));
console.log("query 2:", buildQuery({ department: "sales", minAge: 0, city: "Jaipur" }));
console.log("query 3:", buildQuery({}));

// ---- OUTPUT ----
// requestPayload: { requester: 'kabir', permissionList: [ 'read' ] }
// query 1: { department: 'sales' }
// query 2: { department: 'sales', minAge: 0, city: 'Jaipur' }
// query 3: {}

// ---- ANSWER ----
// The ternary always spreads a real object and can pick between two shapes,
// while && can only include or skip a single block.
